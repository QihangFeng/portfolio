import { useEffect, useState } from "react";
import type { SetStateAction } from "react";
import { Box, useMediaQuery } from "@mui/material";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import type { PanelId } from "./types/navigation";
import { useContent } from "./content/useContent";
import { usePortraitLayout } from "./hooks/usePortraitLayout";
import PortraitNavigation from "./components/PortraitNavigation";
import { currentPanel, pathFor } from "./pages";
import PageMetadata from "./components/PageMetadata";

function App({ initialPanel }: { initialPanel: PanelId }) {
  const { language } = useContent();
  const [activePanel, setActivePanel] = useState(initialPanel);
  const { isPortrait, layoutVersion } = usePortraitLayout();
  // A touch-capable widescreen laptop can still have a mouse as its primary input.
  const touchLayout = useMediaQuery(
    "(hover: none), (pointer: coarse), (any-pointer: coarse) and (max-width: 1366px) and (max-aspect-ratio: 3/2)",
  );
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const instant = isPortrait || touchLayout || reduceMotion;

  function navigateToPanel(update: SetStateAction<PanelId>) {
    const panel = typeof update === "function" ? update(activePanel) : update;
    if (panel !== activePanel) window.history.pushState(null, "", pathFor(panel));
    if (isPortrait && panel !== activePanel) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    setActivePanel(panel);
  }

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const restorePanel = () => setActivePanel(currentPanel());
    window.addEventListener("popstate", restorePanel);
    return () => window.removeEventListener("popstate", restorePanel);
  }, []);

  return (
    <Box
      lang={language}
      data-portrait-layout={isPortrait ? "true" : undefined}
      data-instant={instant ? "true" : undefined}
      sx={{
        minHeight: isPortrait ? "100svh" : "100vh",
        color: "text.primary",
        bgcolor: "background.default",
        display: "flex",
        flexDirection: "column",
        // The projected card can extend past the page mid-flip and trigger a scrollbar.
        ...(!instant && { overflow: "clip" }),
        ...(isPortrait && {
          boxSizing: "border-box",
          "--nav-height": "68px",
          "@media (max-height: 500px)": { "--nav-height": "56px" },
          pb: "calc(var(--nav-height) + env(safe-area-inset-bottom, 0px))",
        }),
      }}
    >
      <PageMetadata panel={activePanel} />
      <Header
        activePanel={activePanel}
        setActivePanel={navigateToPanel}
        isPortrait={isPortrait}
        instant={instant}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...(isPortrait && { alignItems: "flex-start", width: "100%" }),
        }}
      >
        <HeroSection
          activePanel={activePanel}
          setActivePanel={navigateToPanel}
          instant={instant}
          layoutVersion={layoutVersion}
        />
      </Box>

      <Footer />
      {isPortrait && (
        <PortraitNavigation activePanel={activePanel} setActivePanel={navigateToPanel} />
      )}
    </Box>
  );
}

export default App;
