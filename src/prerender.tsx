import { renderToString } from "react-dom/server";
import Portfolio from "./Portfolio";
import { panels, pathFor, site } from "./pages";

export { site };

export function renderPages() {
  return panels.map(panel => {
    // React 19 puts document metadata before the outermost element.
    const html = renderToString(<div id="root"><Portfolio panel={panel} /></div>);
    const start = html.indexOf('<div id="root">');
    if (start < 0) throw new Error(`Missing root for ${panel}`);
    return { path: pathFor(panel), head: html.slice(0, start), body: html.slice(start) };
  });
}
