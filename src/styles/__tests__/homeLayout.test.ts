import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeCss = readFileSync(new URL("../home.css", import.meta.url), "utf8");
const surfaceCss = readFileSync(new URL("../surface.css", import.meta.url), "utf8");
const homeSource = readFileSync(new URL("../../pages/Home.tsx", import.meta.url), "utf8");
const controlsSource = readFileSync(
  new URL("../../components/shell/FloatingControls.tsx", import.meta.url),
  "utf8",
);
const miniSource = readFileSync(
  new URL("../../components/node/MiniNodeCard.tsx", import.meta.url),
  "utf8",
);
const nodeGridSource = readFileSync(
  new URL("../../components/node/NodeGrid.tsx", import.meta.url),
  "utf8",
);
const appShellSource = readFileSync(
  new URL("../../components/shell/AppShell.tsx", import.meta.url),
  "utf8",
);
const compactCardSource = readFileSync(
  new URL("../../components/node/CompactNodeCard.tsx", import.meta.url),
  "utf8",
);
const compactCardCss = readFileSync(new URL("../compact-node-card.css", import.meta.url), "utf8");
const nodeCardCss = readFileSync(new URL("../node-card.css", import.meta.url), "utf8");
const routerSource = readFileSync(new URL("../../router.tsx", import.meta.url), "utf8");

describe("home responsive layout contracts", () => {
  it("uses an explicit expanded state through tablet widths without :has()", () => {
    expect(homeCss).not.toContain(":has(");
    expect(homeCss).toMatch(/@media \(max-width: 1023px\)[\s\S]*\.home-dashboard\.is-controls-expanded \.home-brand/);
    expect(homeSource).toContain("onExpandedChange={setControlsExpanded}");
  });

  it("reclaims the reserved header space after timed hiding", () => {
    expect(homeSource).toContain('is-home-header-hidden');
    expect(homeCss).toMatch(
      /\.home-dashboard\.is-home-header-hidden\s*\{[^}]*padding-top:\s*0/,
    );
  });

  it("keeps both horizontal edges inside viewport safe areas", () => {
    expect(surfaceCss).toContain("env(safe-area-inset-left, 0px)");
    expect(surfaceCss).toContain("env(safe-area-inset-right, 0px)");
    expect(surfaceCss).toMatch(/padding-left:\s*max\(var\(--app-gutter\)/);
    expect(surfaceCss).toMatch(/padding-right:\s*max\(var\(--app-gutter\)/);
  });

  it("enforces the mini card width floor before adding another fixed column", () => {
    expect(homeCss).toContain("minmax(var(--mini-card-min-width, 220px), 1fr)");
    for (const breakpoint of [1440, 1150, 980, 860, 580]) {
      expect(homeCss).toContain(`@media (max-width: ${breakpoint}px)`);
    }
  });

  it("gives the billing tile more room than the speed and traffic tiles", () => {
    expect(compactCardCss).toContain("--compact-info-template");
    expect(compactCardSource).toContain("1.05,");
    expect(compactCardSource).toContain("...(showTrafficTotal ? [0.9] : [])");
    expect(compactCardSource).toContain("...(showBilling ? [1.1] : [])");
  });

  it("places connections beside the traffic bar at the same height", () => {
    expect(compactCardCss).toContain("compact-node-traffic-row");
    expect(compactCardSource).toContain("compact-node-connections");
    expect(compactCardSource).not.toContain('<CompactInfoTile label="连接数"');
    expect(compactCardSource.indexOf("<CompactTrafficBar")).toBeLessThan(
      compactCardSource.indexOf("<CompactNodeConnections"),
    );
  });

  it("keeps the traffic head on one line by tightening spacing instead of wrapping", () => {
    expect(nodeCardCss).not.toMatch(/\.traffic-quota-summary\s*\{[^}]*flex-wrap:\s*wrap/);
    expect(compactCardCss).toMatch(/\.compact-node-traffic-head\s*\{[^}]*gap:\s*4px/);
    expect(compactCardCss).toMatch(/\.compact-node-traffic\s+\.traffic-quota-summary\s*\{[^}]*gap:\s*2px/);
    expect(compactCardCss).toMatch(
      /\.compact-node-traffic\s+\.traffic-quota-summary\s+svg\s*\{[^}]*display:\s*none/,
    );
    expect(compactCardCss).toContain("letter-spacing: -0.03em");
  });

  it("keeps five card densities with the new small tier between medium and mini", () => {
    expect(nodeGridSource).toContain(
      'medium: { className: "grid gap-3 xl:gap-4", minColumnWidth: 340 }',
    );
    expect(nodeGridSource).toContain(
      'small: { className: "grid gap-3 xl:gap-4", minColumnWidth: 280 }',
    );
    expect(nodeGridSource).toContain(
      'mini: { className: "grid gap-3 xl:gap-3.5", minColumnWidth: 220 }',
    );
  });

  it("resets child panels on collapse and keeps home-only routing out of controls", () => {
    expect(controlsSource).toContain("if (nextCollapsed) setColorsOpen(false)");
    expect(controlsSource).not.toContain("useLocation");
    expect(controlsSource).not.toContain("useSearchParams");
    expect(controlsSource).not.toContain("usePublicConfig");
  });

  it("keeps mini cards observer-free and URL-encodes their detail route", () => {
    expect(miniSource).not.toMatch(
      /from\s+["']\.\/(?:MetricBar|LatencyBars|QualityBars|CanvasStrip)["']/,
    );
    expect(miniSource).not.toContain("<canvas");
    expect(miniSource).toContain("encodeURIComponent(node.uuid)");
  });

  it("does not render zero-value overview cards before the node store is hydrated", () => {
    expect(nodeGridSource).toContain("hydrated: storeHydrated");
    expect(nodeGridSource).toContain("!themeSettings.isReady || !storeHydrated");
    expect(nodeGridSource.indexOf("!themeSettings.isReady || !storeHydrated")).toBeLessThan(
      nodeGridSource.indexOf("const homeHeader"),
    );
    const loadingBranch = nodeGridSource.slice(
      nodeGridSource.indexOf("!themeSettings.isReady || !storeHydrated"),
      nodeGridSource.indexOf("const homeHeader"),
    );
    expect(loadingBranch).not.toContain("<HomeBrand");
    expect(loadingBranch).not.toContain("<Spinner");
    expect(homeSource).toContain("const homeReady = themeSettings.isReady && storeHydrated");
    expect(homeSource).toContain("{homeReady && <FloatingControls");
  });

  it("keeps access and initial home hydration behind one shell-owned spinner", () => {
    expect(appShellSource).toContain("useNodeStoreStatus(canHydrateHome)");
    expect(appShellSource).toContain("isCheckingAccess || isCheckingHomeData");
    expect(appShellSource).toContain("isCheckingShell ?");
    expect(routerSource).toContain('import { Home } from "@/pages/Home"');
    expect(routerSource).not.toMatch(/const Home\s*=\s*lazy/);
    expect(routerSource).toContain("element: <Home />");
  });
});
