import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { createRoot, hydrateRoot } from 'react-dom/client'
import Portfolio from "./Portfolio";
import { currentPanel } from "./pages";
import "./index.css";

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('The portfolio root element is missing.');
}

const portfolio = <Portfolio panel={currentPanel()} />;
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, portfolio);
} else {
  createRoot(rootElement).render(portfolio);
}
