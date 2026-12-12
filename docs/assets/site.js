"use strict";

const root = document.documentElement;
const appearance = document.querySelector(".theme");
const modes = ["system", "light", "dark"];
let mode = Math.max(0, modes.indexOf(root.dataset.theme));

if (appearance) {
  appearance.hidden = false;
  appearance.addEventListener("click", () => {
    mode = (mode + 1) % modes.length;
    const name = modes[mode];
    if (name === "system") {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = name;
    }
    const label = `Appearance: ${name}. Change appearance.`;
    appearance.setAttribute("aria-label", label);
    appearance.title = label;
  });
}

const validRepo = /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?\/[a-z0-9_.-]+$/i;
const routes = { discussions: "discussions", issues: "issues/new/choose", security: "security/advisories/new" };
const repo = root.dataset.repo;
if (validRepo.test(repo ?? "")) {
  const base = `https://github.com/${repo}`;
  const activeRoutes = new Set((root.dataset.routes ?? "").split(" "));
  document.querySelectorAll("[data-route]").forEach((link) => {
    const route = link.dataset.route;
    if (!Object.hasOwn(routes, route) || !activeRoutes.has(route)) return;
    link.href = `${base}/${routes[route]}`;
    link.hidden = false;
  });
  if (activeRoutes.has("discussions") && activeRoutes.has("issues")) {
    document.querySelector("[data-support-pending]")?.setAttribute("hidden", "");
  }
  if (activeRoutes.has("security")) {
    document.querySelector("[data-security-pending]")?.setAttribute("hidden", "");
  }

  const version = "v[0-9]+\\.[0-9]+\\.[0-9]+";
  const tagRules = {
    stable: new RegExp(`^${version}$`),
    beta: new RegExp(`^${version}-beta\\.[1-9][0-9]*$`),
  };
  const tags = { stable: root.dataset.releaseStable, beta: root.dataset.releaseBeta };
  Object.entries(tags).forEach(([channel, tag]) => {
    if (!tag || !tagRules[channel].test(tag)) return;
    const link = document.querySelector(`[data-download="${channel}"]`);
    const pending = document.querySelector(`[data-channel="${channel}"]`);
    if (!link) return;
    link.href = channel === "beta"
      ? `${base}/releases/download/${tag}/Mountora-Beta-Installer.zip`
      : `${base}/releases/tag/${tag}`;
    link.hidden = false;
    if (pending) pending.hidden = true;
  });
}
