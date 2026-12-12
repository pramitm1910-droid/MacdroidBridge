"use strict";

(() => {
  const journey = document.querySelector(".journey");
  const stage = journey.querySelector(".opening");
  const art = stage.querySelector(".hardware");
  const type = stage.querySelector(".hero-type");
  const caption = stage.querySelector(".cable-caption");
  const finder = stage.querySelector(".finder-desktop");
  const explore = stage.querySelector(".open-finder");
  const headerEntry = document.querySelector(".try-finder");
  const scrollCue = stage.querySelector(".scroll-cue");
  let entry = explore;
  const exit = finder.querySelector(".disconnect");
  const route = document.querySelector("#usb-route");
  const routeTrack = route.closest(".route-track");
  const destination = document.querySelector(".route-destination");
  const routeLength = route.getTotalLength();
  const routeMarker = document.querySelector(".route-marker");
  const routeArrow = routeMarker.querySelector(".route-arrow");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let lastTransferProgress;
  const staticView = matchMedia("(prefers-reduced-motion: reduce), (max-height:639px)");
  // Inner glass corners in the 1536 × 1024 studio image, clockwise from top left.
  const screen = [[401/1536,71/1024], [1217/1536,65/1024], [1238/1536,551/1024], [432/1536,605/1024]];
  // An inner rectangle that stays within the angled glass on every viewport.
  const glassWidth = (1217 - 432) / 1536;
  const glassHeight = (551 - 71) / 1024;
  const glassX = (1217 + 432) / (2 * 1536);
  const glassY = (551 + 71) / (2 * 1024);
  const clamp = n => Math.max(0, Math.min(1, n));
  const mix = (a, b, t) => a + (b - a) * t;
  function ramp(p, start, end) {
    const t = clamp((p - start) / (end - start));
    return t * t * (3 - 2 * t);
  }
  let frame = 0;
  let manual = false;
  let geometry;

  function measure() {
    // Read layout coordinates before applying the camera transform.
    geometry = {
      width:stage.clientWidth, height:stage.clientHeight,
      x:art.offsetLeft, y:art.offsetTop,
      w:art.offsetWidth, h:art.offsetHeight,
      fw:finder.offsetWidth, fh:finder.offsetHeight
    };
  }

  function paint(p) {
    const g = geometry;
    const dark = ramp(p, .05, .48);
    const copy = 1 - ramp(p, .045, .23);
    stage.style.setProperty("--graphite", dark);
    type.style.opacity = copy;
    type.inert = copy < .15;
    stage.style.setProperty("--trace", .06 - ramp(p,.14,.56) * 1.06);
    stage.style.setProperty("--glint", ramp(p,.13,.22) * (1-ramp(p,.53,.59)));
    caption.style.opacity = ramp(p,.38,.47) * (1-ramp(p,.55,.67));
    const along = ramp(p,.13,.48);
    const aim = ramp(p,.34,.69);
    const push = ramp(p,.46,.95);
    const cover = Math.max(g.width / (glassWidth*g.w), g.height / (glassHeight*g.h));
    const scale = mix(1 + .12*along, cover*1.12, push);
    const tx = mix(-.046*g.w*along, g.width*.5 - g.x - g.w*glassX*scale, aim);
    const ty = mix(-.05*g.h*along, g.height*.5 - g.y - g.h*glassY*scale, aim);
    art.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;

    // Give the window a margin inside the glass while the camera is still outside it.
    const spanX = Math.min(.86, g.fw / (glassWidth*g.w*scale));
    const spanY = Math.min(.85, g.fh / (glassHeight*g.h*scale));
    const settle = ramp(p,.76,.94);
    const left = (g.width-g.fw)/2;
    const top = (g.height-g.fh)/2;
    const final = [[left,top], [left+g.fw,top], [left+g.fw,top+g.fh], [left,top+g.fh]];
    const corners = screen.map((_,i) => {
      const u = (1 + (i === 1 || i === 2 ? spanX : -spanX)) / 2;
      const v = (1 + (i >= 2 ? spanY : -spanY)) / 2;
      const [x,y] = [0,1].map(axis => mix(mix(screen[0][axis],screen[1][axis],u),mix(screen[3][axis],screen[2][axis],u),v));
      return [mix(g.x+tx+x*g.w*scale,final[i][0],settle),mix(g.y+ty+y*g.h*scale,final[i][1],settle)];
    });
    finder.style.transform = projectScreen(corners, g.fw, g.fh);
    finder.style.opacity = ramp(p,.50,.60);
    finder.style.visibility = p <= .50 ? "hidden" : "visible";
    const interactive = p >= .95;
    if (!interactive && finder.contains(document.activeElement)) explore.focus({preventScroll:true});
    finder.inert = !interactive;
  }

  function projectScreen([[x0,y0],[x1,y1],[x2,y2],[x3,y3]], width, height) {
    const dx1=x1-x2, dx2=x3-x2, dx3=x0-x1+x2-x3;
    const dy1=y1-y2, dy2=y3-y2, dy3=y0-y1+y2-y3;
    const determinant=dx1*dy2-dx2*dy1;
    const u=(dx3*dy2-dx2*dy3)/determinant;
    const v=(dx1*dy3-dx3*dy1)/determinant;
    return `matrix3d(${(x1-x0+u*x1)/width},${(y1-y0+u*y1)/width},0,${u/width},${(x3-x0+v*x3)/height},${(y3-y0+v*y3)/height},0,${v/height},0,0,1,0,${x0},${y0},0,1)`;
  }

  function renderTransfer() {
    const box = route.ownerSVGElement.getBoundingClientRect();
    const center = box.top + box.height / 2;
    const progress = reducedMotion.matches ? 1 : clamp((innerHeight * .79 - center) / (innerHeight * .49));
    if (progress === lastTransferProgress) return;
    lastTransferProgress = progress;
    destination.classList.toggle("is-arrived", progress === 1);
    const distance = progress * routeLength;
    const point = route.getPointAtLength(distance);
    const before = route.getPointAtLength(Math.max(0, distance - 1));
    const after = route.getPointAtLength(Math.min(routeLength, distance + 1));
    const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
    const viewBox = route.ownerSVGElement.viewBox.baseVal;
    routeTrack.style.setProperty("--route-x", ((point.x - viewBox.x) / viewBox.width * 100) + "%");
    routeArrow.setAttribute("transform", `rotate(${angle})`);
    routeMarker.setAttribute("transform", `translate(${point.x} ${point.y})`);
  }

  function render() {
    frame = 0;
    renderTransfer();
    if (staticView.matches) return;
    const box = journey.getBoundingClientRect();
    paint(clamp(-box.top / Math.max(1,box.height-geometry.height)));
  }
  function schedule() { if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(render); }
  function showFinder(open) {
    if (staticView.matches) {
      manual = open;
      journey.classList.toggle("manual-open", open);
      finder.hidden = !open;
      type.inert = open;
    } else {
      const top = scrollY + journey.getBoundingClientRect().top;
      window.scrollTo({top:open ? top+(journey.offsetHeight-stage.offsetHeight)*.96 : top, behavior:"instant"});
      render();
    }
    if (staticView.matches && open) stage.scrollIntoView({block:"start",behavior:"instant"});
    if (open) {
      finder.querySelector(".finder-files button")?.focus({preventScroll:true});
    } else {
      entry.focus();
    }
  }
  for (const button of [explore, headerEntry]) {
    button.hidden = false;
    button.addEventListener("click", () => {
      entry = button;
      showFinder(true);
    });
  }
  exit.addEventListener("click", () => showFinder(false));
  function configure() {
    journey.classList.toggle("tracking", !staticView.matches);
    manual = manual && staticView.matches;
    journey.classList.toggle("manual-open", manual);
    for (const el of [art,type,stage,caption,finder]) el.removeAttribute("style");
    caption.hidden = staticView.matches;
    scrollCue.hidden = staticView.matches;
    finder.hidden = staticView.matches && !manual;
    finder.inert = false;
    type.inert = manual;
    if (!staticView.matches) measure();
    render();
  }
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",configure);
  staticView.addEventListener("change",configure);
  reducedMotion.addEventListener("change",renderTransfer);
  configure();
})();
