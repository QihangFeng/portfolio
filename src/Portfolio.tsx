import { StrictMode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { portfolioTheme } from "./theme/portfolio";
import LanguageProvider from "./content/LanguageProvider";
import type { PanelId } from "./types/navigation";
import App from "./App";

export default function Portfolio({ panel }: { panel: PanelId }) {
  return (
    <StrictMode>
      <ThemeProvider theme={portfolioTheme}>
        <LanguageProvider>
          <App initialPanel={panel} />
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>
  );
}
