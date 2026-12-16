import { useLayoutEffect, useRef } from "react";
import { Box } from "@mui/material";
import type { BoxProps } from "@mui/material";
import { DISSOLVE_DURATION, FLOW_DURATION, REASSEMBLE_DURATION } from "../theme/motion";

interface Particle {
  x: number;
  y: number;
  color: string;
  alpha: number;
  radius: number;
}

interface FlowParticle extends Particle {
  delay: number;
  dx: number;
  dy: number;
  bendX: number;
  bendY: number;
}

interface ElementSnapshot {
  rect: DOMRect;
  image: HTMLCanvasElement;
  particles: Particle[];
  sourceElement: HTMLElement;
  scrollY: number;
}

interface FlowCanvas {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  bounds: DOMRect;
}

interface ParticleFlowGroupProps extends BoxProps {
  transitionKey: boolean;
  direction: -1 | 1;
  maxParticles?: number;
  contentVersion?: string;
  disabled?: boolean;
}

type ElementRenderer = typeof import("html2canvas")["default"];

const PARTICLE_DURATION =
  DISSOLVE_DURATION + FLOW_DURATION + REASSEMBLE_DURATION;
let rendererPromise: Promise<ElementRenderer> | undefined;

function loadElementRenderer() {
  rendererPromise ??= import("html2canvas").then(
    (rendererModule) => rendererModule.default,
  );
  return rendererPromise;
}

function seededValue(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

async function captureElementSnapshot(
  root: HTMLElement,
  rootRect: DOMRect,
  maxParticles: number,
): Promise<ElementSnapshot> {
  const marker = `particle-flow-${performance.now()}-${Math.random()}`;
  const scrollY = window.scrollY;
  const sourceElement = root.cloneNode(true) as HTMLElement;

  sourceElement.style.opacity = "1";
  sourceElement.style.visibility = "visible";
  sourceElement.style.transition = "none";
  root.dataset.particleFlowCapture = marker;

  try {
    const html2canvas = await loadElementRenderer();
    const renderedElement = await html2canvas(root, {
      backgroundColor: null,
      logging: false,
      scale: 1,
      useCORS: true,
      onclone: (clonedDocument) => {
        const clonedRoot = clonedDocument.querySelector<HTMLElement>(
          `[data-particle-flow-capture="${marker}"]`,
        );

        if (clonedRoot) {
          clonedRoot.style.opacity = "1";
          clonedRoot.style.visibility = "visible";
          clonedRoot.style.transition = "none";
        }
      },
    });
    const context = renderedElement.getContext("2d", {
      willReadFrequently: true,
    });
    if (!context) {
      throw new Error("Could not create the particle snapshot canvas context.");
    }
    const width = renderedElement.width;
    const height = renderedElement.height;
    const pixels = context.getImageData(0, 0, width, height).data;
    const scaleX = rootRect.width / Math.max(width, 1);
    const scaleY = rootRect.height / Math.max(height, 1);
    const sampleStep = rootRect.width >= 560 ? 3 : 2;
    const particles: Particle[] = [];

    for (let y = 0; y < height; y += sampleStep) {
      for (let x = 0; x < width; x += sampleStep) {
        const pixelIndex = (y * width + x) * 4;
        const alpha = pixels[pixelIndex + 3];

        if (alpha < 64) continue;

        const localX = x * scaleX;
        const localY = y * scaleY;
        const seed = x * 0.73 + y * 1.37;

        particles.push({
          x: localX,
          y: localY,
          color: `rgb(${pixels[pixelIndex]},${pixels[pixelIndex + 1]},${pixels[pixelIndex + 2]})`,
          alpha: alpha / 255,
          radius: 0.72 + seededValue(seed + 5.8) * 0.42,
        });
      }
    }

    const sampledParticles =
      particles.length <= maxParticles
        ? particles
        : Array.from(
            { length: maxParticles },
            (_, index) =>
              particles[Math.floor(index * (particles.length / maxParticles))],
          );

    return {
      rect: rootRect,
      scrollY,
      image: renderedElement,
      particles: sampledParticles,
      sourceElement,
    };
  } finally {
    if (root.dataset.particleFlowCapture === marker) {
      delete root.dataset.particleFlowCapture;
    }
  }
}

function createSourceOverlay(snapshot: ElementSnapshot): HTMLElement {
  const overlay = snapshot.sourceElement.cloneNode(true) as HTMLElement;

  overlay.inert = true;
  overlay.setAttribute("aria-hidden", "true");
  overlay.dataset.html2canvasIgnore = "true";
  Object.assign(overlay.style, {
    position: "fixed",
    left: `${snapshot.rect.left}px`,
    top: `${snapshot.rect.top}px`,
    width: `${snapshot.rect.width}px`,
    height: `${snapshot.rect.height}px`,
    margin: "0",
    maxWidth: "none",
    transform: "none",
    transition: "none",
    opacity: "1",
    zIndex: "1199",
    pointerEvents: "none",
  });
  document.body.appendChild(overlay);

  return overlay;
}

function createFlowCanvas(source: DOMRect, target: DOMRect): FlowCanvas {
  // Cover both silhouettes plus the maximum arc, not the whole display.
  const left = Math.floor(Math.min(source.left, target.left)) - 48;
  const top = Math.floor(Math.min(source.top, target.top)) - 48;
  const bounds = new DOMRect(
    left, top,
    Math.ceil(Math.max(source.right, target.right)) + 48 - left,
    Math.ceil(Math.max(source.bottom, target.bottom)) + 48 - top,
  );
  const canvas = document.createElement("canvas");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Could not create the particle flow canvas context.");
  }

  canvas.width = Math.ceil(bounds.width * pixelRatio);
  canvas.height = Math.ceil(bounds.height * pixelRatio);
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.html2canvasIgnore = "true";
  Object.assign(canvas.style, {
    position: "fixed",
    left: `${left}px`,
    top: `${top}px`,
    width: `${bounds.width}px`,
    height: `${bounds.height}px`,
    zIndex: "1200",
    pointerEvents: "none",
  });

  context.scale(pixelRatio, pixelRatio);
  context.translate(-left, -top);
  document.body.appendChild(canvas);

  return { canvas, context, bounds };
}

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress ** 3
    : 1 - (-2 * progress + 2) ** 3 / 2;
}

function prepareFlow(
  source: ElementSnapshot,
  destination: DOMRect,
  targets: Particle[] | undefined,
  direction: -1 | 1,
): FlowParticle[] {
  return source.particles.map((particle, index) => {
    const x = particle.x + source.rect.left;
    const y = particle.y + source.rect.top;
    const target = targets?.[Math.floor(index * targets.length / source.particles.length)];
    const dx = destination.left + (target?.x ?? particle.x * destination.width / source.rect.width) - x;
    const dy = destination.top + (target?.y ?? particle.y * destination.height / source.rect.height) - y;
    const seed = x * 0.37 + y * 0.61 + index * 0.19;
    const curve = (seededValue(seed + 7.7) - 0.5) * 68 / Math.max(1, Math.hypot(dx, dy));
    return {
      ...particle, x, y, dx, dy,
      bendX: direction * 12 - dy * curve,
      bendY: dx * curve,
      delay: seededValue(seed + 3.1) * 95,
    };
  });
}

function ParticleFlowGroup({
  children,
  transitionKey,
  direction,
  maxParticles = 4600,
  contentVersion = "en",
  disabled = false,
  sx,
  ...boxProps
}: ParticleFlowGroupProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const snapshots = useRef(new Map<boolean, ElementSnapshot>());
  const previousKeyRef = useRef(transitionKey);
  const previousContentVersionRef = useRef(contentVersion);

  useLayoutEffect(() => {
    const cache = snapshots.current;
    const previousKey = previousKeyRef.current;
    previousKeyRef.current = transitionKey;
    const versionChanged = previousContentVersionRef.current !== contentVersion;
    if (disabled || versionChanged) {
      previousContentVersionRef.current = contentVersion;
      cache.clear();
    }
    if (disabled || !rootRef.current) return;
    const root = rootRef.current;

    let active = true;
    const destination = root.getBoundingClientRect();
    const limit = Math.min(maxParticles, Math.round(3.2 * window.innerWidth));
    const previous = cache.get(previousKey);
    const cached = cache.get(transitionKey);
    const sameSize = cached && cached.rect.width === destination.width &&
      cached.rect.height === destination.height;
    let target = sameSize ? { ...cached, rect: destination, scrollY: window.scrollY } : undefined;

    // Keep just the two silhouettes. Reuse local pixel positions even when
    // the group has moved, but never reuse a differently wrapped paragraph.
    const capture = async (rect = destination) => {
      try {
        const snapshot = await captureElementSnapshot(root, rect, limit);
        if (!active) return;
        target = snapshot;
        cache.set(transitionKey, snapshot);
      } catch {
        if (active) cache.delete(transitionKey);
      }
    };
    if (target) cache.set(transitionKey, target);
    if (previousKey === transitionKey || !previous?.particles.length) {
      const prepareSnapshot = () => {
        void document.fonts.ready.then(() => {
          if (active) return capture(root.getBoundingClientRect());
        });
      };
      // Avoid rasterizing every intermediate width while dragging the window.
      const timer = !target && versionChanged ? window.setTimeout(prepareSnapshot, 100) : undefined;
      if (!target && !versionChanged) prepareSnapshot();
      return () => {
        active = false;
        window.clearTimeout(timer);
      };
    }

    const source = {
      ...previous,
      rect: new DOMRect(
        previous.rect.left, previous.rect.top + previous.scrollY - window.scrollY,
        previous.rect.width, previous.rect.height,
      ),
    };
    const overlay = createSourceOverlay(source);
    const { canvas, context, bounds } = createFlowCanvas(source.rect, destination);
    root.style.opacity = "0";
    if (!target) void capture();

    const startTime = performance.now();
    let frame: number;
    let paths: FlowParticle[] | undefined;
    let pathTargets: Particle[] | undefined;
    function drawFrame(now: number) {
      const elapsed = Math.max(0, now - startTime);
      const dissolve = Math.min(1, elapsed / DISSOLVE_DURATION);
      const flowElapsed = Math.max(0, elapsed - DISSOLVE_DURATION);
      const rebuild = Math.min(1, Math.max(0, (flowElapsed - FLOW_DURATION) / REASSEMBLE_DURATION));
      const reveal = 1 - (1 - Math.max(0, (rebuild - 0.22) / 0.78)) ** 2;
      const live = target ? 1 - (1 - Math.max(0, (rebuild - 0.72) / 0.28)) ** 2 : reveal;
      const opacity = easeInOutCubic(Math.min(1, dissolve / 0.58)) * (1 - reveal);

      context.clearRect(bounds.x, bounds.y, bounds.width, bounds.height);
      const fade = Math.max(0, (dissolve - 0.58) / 0.42);
      overlay.style.opacity = String(1 - easeInOutCubic(fade));

      if (target && reveal > 0) {
        context.globalAlpha = reveal * (1 - live);
        context.drawImage(target.image, destination.x, destination.y, destination.width, destination.height);
      }

      // Never pause the slide for a cold html2canvas capture. Start with
      // proportional paths if needed, then refine them early in the flow.
      if (!paths || (target && !pathTargets && flowElapsed < 110)) {
        pathTargets = target?.particles;
        paths = prepareFlow(source, destination, pathTargets, direction);
      }
      for (const particle of paths) {
        const progress = easeInOutCubic(Math.min(1, Math.max(0,
          (flowElapsed - particle.delay) / (FLOW_DURATION - particle.delay),
        )));
        const bend = Math.sin(progress * Math.PI);
        context.globalAlpha = particle.alpha * opacity;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(
          particle.x + particle.dx * progress + particle.bendX * bend,
          particle.y + particle.dy * progress + particle.bendY * bend,
          particle.radius * (1 + bend * 0.22), 0, Math.PI * 2,
        );
        context.fill();
      }

      root.style.opacity = String(live);
      if (elapsed < PARTICLE_DURATION) {
        frame = requestAnimationFrame(drawFrame);
      } else {
        restore();
      }
    }

    function restore() {
      root.style.opacity = "";
      overlay.remove();
      canvas.remove();
    }
    frame = requestAnimationFrame(drawFrame);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      restore();
    };
  }, [contentVersion, direction, disabled, maxParticles, transitionKey]);

  return (
    <Box ref={rootRef} {...boxProps} sx={sx}>
      {children}
    </Box>
  );
}

export default ParticleFlowGroup;
