import type { MouseEvent } from "react";
import type { NavigationProps, PanelId } from "./types/navigation";
import { contentByLanguage } from "./content";

export const site = "https://qfeng.beaverexp.com";
export const panels = contentByLanguage.en.uiText.navigation.map(item => item.value);

export function pathFor(panel: PanelId) {
  return panel === "home" ? "/" : `/${panel}/`;
}

export function currentPanel(): PanelId {
  const path = window.location.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
  return panels.find(panel => pathFor(panel) === path) ?? "home";
}

export function panelLink(panel: PanelId, navigate: NavigationProps["setActivePanel"]) {
  return {
    href: pathFor(panel),
    onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(panel);
    },
  };
}
