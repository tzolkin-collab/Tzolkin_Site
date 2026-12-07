/**
 * The script /api/store-preview adds to a store's page so the preview looks at the store the way a team would:
 * the page scrolls down by itself while four floating cursors pick out parts of it (a title, a photo, a button)
 * and frame each one with a selection box. It only draws on top of the page; it changes nothing in it.
 *
 * It runs inside someone else's page, so it is plain old JavaScript with no dependency and its own inline styles.
 * `zoom` undoes the preview's scale: the page is shown shrunk, and the cursors must still look their size.
 */
const TOUR = String.raw`
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var Z = __ZOOM__, NAMES = __NAMES__, COLORS = ["#8f9bff", "#7cc4ff", "#c4b5fd", "#7ee0c9"];
  var px = function (n) { return n * Z + "px"; };
  var agents = [], root;

  function el(css, parent) {
    var d = document.createElement("div");
    d.style.cssText = css;
    (parent || root).appendChild(d);
    return d;
  }

  function agent(color, i) {
    var box = el("position:absolute;left:0;top:0;box-sizing:border-box;border:" + px(1.5) + " solid " + color + ";background:" + color + "14;border-radius:" + px(2) + ";opacity:0;transition:opacity .22s ease");
    var corners = ["left:0;top:0", "left:100%;top:0", "left:0;top:100%", "left:100%;top:100%"];
    for (var c = 0; c < 4; c++) el("position:absolute;" + corners[c] + ";width:" + px(7) + ";height:" + px(7) + ";margin:" + px(-4.25) + ";box-sizing:border-box;background:#fff;border:" + px(1.5) + " solid " + color + ";border-radius:" + px(1.5), box);
    var tag = el("position:absolute;left:" + px(-1.5) + ";bottom:100%;margin-bottom:" + px(5) + ";padding:" + px(2) + " " + px(6) + ";background:" + color + ";color:#0b0c10;font:500 " + px(11) + "/1.3 ui-sans-serif,system-ui,sans-serif;border-radius:" + px(3) + ";white-space:nowrap", box);
    var cur = el("position:absolute;left:0;top:0;width:" + px(18) + ";height:" + px(18) + ";transition:scale .16s ease;filter:drop-shadow(0 " + px(1) + " " + px(2) + " rgba(0,0,0,.45))");
    cur.innerHTML = '<svg viewBox="0 0 18 18" width="100%" height="100%"><path d="M2 1.5l13 5.6-5.4 1.7-1.9 5.4z" fill="' + color + '" stroke="#0b0c10" stroke-width="1" stroke-linejoin="round"/></svg>';
    var a = { box: box, tag: tag, cur: cur, target: null, shown: false, x: innerWidth * (0.2 + 0.2 * i), y: innerHeight * (0.9 - 0.1 * i), since: 0 };
    agents.push(a);
    return a;
  }

  function candidates() {
    var list = document.querySelectorAll("img,picture,video,h1,h2,h3,button,a,p,li,section,article,figure");
    var out = [], W = innerWidth, H = innerHeight;
    for (var i = 0; i < list.length && out.length < 60; i++) {
      var n = list[i];
      if (root.contains(n)) continue;
      var r = n.getBoundingClientRect();
      if (r.width < 110 || r.height < 34 || r.width > W * 0.92 || r.height > H * 0.7) continue;
      if (r.top < H * 0.18 || r.bottom > H * 1.15 || r.left < 0 || r.right > W) continue;
      var taken = false;
      for (var k = 0; k < agents.length; k++) {
        var t = agents[k].target;
        if (t && (t === n || t.contains(n) || n.contains(t))) taken = true;
      }
      if (!taken) out.push(n);
    }
    return out;
  }

  function retarget(a) {
    var c = candidates();
    a.shown = false;
    a.box.style.opacity = "0";
    a.target = c.length ? c[Math.floor(Math.random() * c.length)] : null;
    if (a.target) a.tag.textContent = NAMES[a.target.tagName.toLowerCase()] || a.target.tagName.toLowerCase();
    a.since = performance.now();
  }

  var last = 0;
  function frame(now) {
    // Eased by time, not by frame, so the cursors travel at the same pace on a slow machine.
    var k = 1 - Math.exp(-Math.min(100, now - (last || now)) / 120);
    last = now;
    for (var i = 0; i < agents.length; i++) {
      var a = agents[i], t = a.target, r = t && t.getBoundingClientRect();
      // A part that scrolled away, or was held long enough, gives its cursor to the next part.
      if (!t) { if (now - a.since > 400) retarget(a); continue; }
      if (r.top < innerHeight * 0.07 || r.width === 0 || now - a.since > 3200 + i * 450) { retarget(a); continue; }
      var tx = r.left + r.width * 0.72, ty = r.top + Math.min(r.height * 0.6, r.height - 6);
      a.x += (tx - a.x) * k;
      a.y += (ty - a.y) * k;
      a.cur.style.transform = "translate(" + a.x + "px," + a.y + "px)";
      a.box.style.transform = "translate(" + r.left + "px," + r.top + "px)";
      a.box.style.width = r.width + "px";
      a.box.style.height = r.height + "px";
      if (!a.shown && (Math.abs(tx - a.x) + Math.abs(ty - a.y) < 14 * Z || now - a.since > 900)) {
        // Arrived: a short press, then the selection box.
        a.shown = true;
        a.box.style.opacity = "1";
        a.cur.style.scale = "0.82";
        (function (c) { setTimeout(function () { c.style.scale = "1"; }, 170); })(a.cur);
      }
    }
    requestAnimationFrame(frame);
  }

  function scroll() {
    var t0 = performance.now() + 1400, d = 9000;
    requestAnimationFrame(function f(t) {
      var end = Math.min(document.documentElement.scrollHeight - innerHeight, 2800);
      var p = Math.min(1, Math.max(0, (t - t0) / d));
      scrollTo(0, end * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2));
      if (p < 1) requestAnimationFrame(f);
    });
  }

  function start() {
    root = document.createElement("div");
    root.setAttribute("aria-hidden", "true");
    root.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483647;pointer-events:none;overflow:hidden";
    document.documentElement.appendChild(root);
    for (var i = 0; i < COLORS.length; i++) {
      (function (i) { setTimeout(function () { retarget(agent(COLORS[i], i)); }, 500 + i * 420); })(i);
    }
    requestAnimationFrame(frame);
    scroll();
  }

  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start);
  else start();
})();
`;

/** What each selection box says it picked, in the visitor's language. */
const KINDS = {
  en: { image: "image", title: "heading", button: "button", link: "link", text: "text", item: "item", section: "section", video: "video" },
  pt: { image: "imagem", title: "título", button: "botão", link: "link", text: "texto", item: "item", section: "seção", video: "vídeo" },
};

/** The tour as a script tag. `nonce` lets it run on pages whose own scripts are kept off. */
export function tourScript(zoom: number, lang: string | null, nonce: string): string {
  const z = Number.isFinite(zoom) ? Math.min(4, Math.max(1, zoom)) : 1;
  const k = KINDS[lang === "pt" ? "pt" : "en"];
  const names = { img: k.image, picture: k.image, figure: k.image, video: k.video, h1: k.title, h2: k.title, h3: k.title, button: k.button, a: k.link, p: k.text, li: k.item, section: k.section, article: k.section };
  return `<script nonce="${nonce}">${TOUR.replace("__ZOOM__", z.toFixed(2)).replace("__NAMES__", JSON.stringify(names))}</script>`;
}
