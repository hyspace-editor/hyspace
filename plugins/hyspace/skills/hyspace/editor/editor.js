// Hyspace 0.0.3, built from index.html (scripts/build.mjs)
document.getElementById("hyspace-app").outerHTML = "\u003cdiv class=\"app\">\n\n  \u003cdiv class=\"main\">\n\n    \u003caside class=\"layers layers-left\" id=\"layers\" aria-label=\"Layers\">\n      \u003cdiv class=\"side-head\">\n        \u003c!-- Hyspace mark: a pixel \"h\": a column of three squares, a bar across the middle, a square at bottom right -->\n        \u003cbutton type=\"button\" class=\"logo-btn\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"appmenu\" aria-label=\"Hyspace menu\" title=\"Hyspace\">\n          \u003csvg class=\"mark\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\">\u003crect x=\"0.03\" y=\"0\" width=\"6.94\" height=\"7\" rx=\"1.56\">\u003c/rect>\u003crect x=\"0.03\" y=\"8.72\" width=\"6.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003crect x=\"0.03\" y=\"17.16\" width=\"6.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003crect x=\"0.03\" y=\"8.72\" width=\"23.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003crect x=\"8.53\" y=\"8.72\" width=\"6.94\" height=\"6.84\" rx=\"0.63\">\u003c/rect>\u003crect x=\"17.03\" y=\"17.16\" width=\"6.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"bar-btn side-toggle\" id=\"layers-toggle\" aria-controls=\"layers\" aria-label=\"Hide sidebar (&#8984;\\)\" title=\"Hide sidebar (&#8984;\\)\">\n          \u003csvg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003crect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\">\u003c/rect>\u003cpath d=\"M9.5 4.5v15\">\u003c/path>\u003c/svg>\n        \u003c/button>\n      \u003c/div>\n      \u003cdiv class=\"side-tabs\" role=\"tablist\" aria-label=\"Sidebar\">\n        \u003cbutton type=\"button\" class=\"side-tab\" id=\"tab-file\" role=\"tab\" aria-selected=\"true\" aria-controls=\"file-panel\">File\u003c/button>\n        \u003cbutton type=\"button\" class=\"side-tab\" id=\"tab-comps\" role=\"tab\" aria-selected=\"false\" aria-controls=\"comps-list\">Components\u003c/button>\n        \u003cbutton type=\"button\" class=\"side-tab\" id=\"tab-tokens\" role=\"tab\" aria-selected=\"false\" aria-controls=\"tokens-list\">Tokens\u003c/button>\n      \u003c/div>\n      \u003cdiv class=\"file-panel\" id=\"file-panel\" role=\"tabpanel\" aria-labelledby=\"tab-file\">\n      \u003cdiv class=\"pages\" id=\"pages\">\n        \u003cdiv class=\"pages-head\">\n          \u003ch2 class=\"pages-title\">Pages\u003c/h2>\n          \u003cbutton type=\"button\" class=\"picon page-add\" id=\"page-add\" aria-label=\"Add page\" title=\"Add page\">\n            \u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\">\u003cpath d=\"M12 5v14M5 12h14\">\u003c/path>\u003c/svg>\n          \u003c/button>\n        \u003c/div>\n        \u003cdiv class=\"pages-list\" id=\"pages-list\" role=\"listbox\" aria-label=\"Pages\">\u003c/div>\n      \u003c/div>\n      \u003cdiv class=\"layers-list\" id=\"layers-list\" role=\"tree\" aria-label=\"Layers\">\u003c/div>\n      \u003c/div>\n      \u003cdiv class=\"comps-list\" id=\"comps-list\" role=\"tabpanel\" aria-labelledby=\"tab-comps\" hidden>\u003c/div>\n      \u003cdiv class=\"tokens-list\" id=\"tokens-list\" role=\"tabpanel\" aria-labelledby=\"tab-tokens\" hidden>\u003c/div>\n    \u003c/aside>\n\n    \u003csection class=\"surface\" id=\"surface\" aria-label=\"Drawing canvas\">\n      \u003cdiv class=\"boards can-copy\" id=\"boards\">\u003c/div>\n      \u003csvg id=\"art\" aria-hidden=\"true\">\u003cg id=\"world\">\u003c/g>\u003cg id=\"overlay\">\u003crect class=\"hov\" id=\"hov\" visibility=\"hidden\">\u003c/rect>\u003crect class=\"selp\" id=\"selp\" visibility=\"hidden\">\u003c/rect>\u003cg id=\"mboxes\">\u003c/g>\u003cg id=\"spc\">\u003c/g>\u003crect class=\"sel\" id=\"sel\" visibility=\"hidden\">\u003c/rect>\u003crect class=\"hdl\" data-h=\"nw\" visibility=\"hidden\">\u003c/rect>\u003crect class=\"hdl\" data-h=\"ne\" visibility=\"hidden\">\u003c/rect>\u003crect class=\"hdl\" data-h=\"sw\" visibility=\"hidden\">\u003c/rect>\u003crect class=\"hdl\" data-h=\"se\" visibility=\"hidden\">\u003c/rect>\u003crect class=\"marquee\" id=\"marquee\" visibility=\"hidden\">\u003c/rect>\u003c/g>\u003c/svg>\n      \u003cdiv class=\"size-tag\" id=\"size-tag\" hidden>\u003c/div>\n      \u003cdiv class=\"cursors\" id=\"cursors\" aria-hidden=\"true\">\u003c/div>\n      \u003cspan class=\"status\" id=\"status\" data-state=\"idle\" role=\"status\" aria-live=\"polite\">Connecting…\u003c/span>\n      \u003cspan class=\"here\" id=\"here\" hidden>\u003c/span>\n      \u003cdiv class=\"pagebar\" id=\"pagebar\" data-uncommentable hidden>\n        \u003cbutton type=\"button\" class=\"logo-btn\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"appmenu\" aria-label=\"Hyspace menu\" title=\"Hyspace\">\n          \u003csvg class=\"mark\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\">\u003crect x=\"0.03\" y=\"0\" width=\"6.94\" height=\"7\" rx=\"1.56\">\u003c/rect>\u003crect x=\"0.03\" y=\"8.72\" width=\"6.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003crect x=\"0.03\" y=\"17.16\" width=\"6.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003crect x=\"0.03\" y=\"8.72\" width=\"23.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003crect x=\"8.53\" y=\"8.72\" width=\"6.94\" height=\"6.84\" rx=\"0.63\">\u003c/rect>\u003crect x=\"17.03\" y=\"17.16\" width=\"6.94\" height=\"6.84\" rx=\"1.56\">\u003c/rect>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"pb-page\" id=\"pb-page\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"pagemenu\" title=\"Pages\">\n          \u003cspan class=\"pb-name\" id=\"pb-name\">Page 1\u003c/span>\n          \u003csvg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M6 9l6 6 6-6\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"bar-btn\" id=\"pb-open\" aria-controls=\"layers\" aria-label=\"Show sidebar (&#8984;\\)\" title=\"Show sidebar (&#8984;\\)\">\n          \u003csvg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003crect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\">\u003c/rect>\u003cpath d=\"M9.5 4.5v15\">\u003c/path>\u003c/svg>\n        \u003c/button>\n      \u003c/div>\n      \u003cdiv class=\"pagemenu\" id=\"pagemenu\" role=\"menu\" aria-label=\"Pages\" data-uncommentable hidden>\u003c/div>\n      \u003cdiv class=\"empty\" id=\"empty\">\u003cp id=\"empty-text\">Loading saved drawings…\u003c/p>\u003c/div>\n      \u003cdiv class=\"picker\" id=\"picker\" role=\"dialog\" aria-label=\"Code layer templates\" hidden>\n        \u003cdiv class=\"picker-head\" id=\"picker-head\">Code layer\u003c/div>\n        \u003cinput class=\"picker-search\" id=\"picker-search\" type=\"search\" placeholder=\"Search templates\" aria-label=\"Search code layer templates\" spellcheck=\"false\" hidden>\n        \u003cdiv class=\"picker-list\" id=\"picker-list\" role=\"radiogroup\" aria-label=\"Code layer template\">\u003c/div>\n      \u003c/div>\n      \u003cnav class=\"rail\" aria-label=\"Tools\">\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"select\" aria-pressed=\"true\" aria-label=\"Select and move (V)\" title=\"Select and move (V)\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M6.48 5.18L18.21 10.47Q21.55 11.96 18.09 13L14.64 14.04Q13.26 14.38 13.04 15.64L12 19.09Q10.96 22.55 9.47 19.21L4.18 7.48Q2.69 3.69 6.48 5.18Z\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"hand\" aria-pressed=\"false\" aria-label=\"Hand: pan the canvas (H, or hold Space)\" title=\"Hand (H, or hold Space)\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M8 13V5.5a1.5 1.5 0 0 1 3 0V10.5\">\u003c/path>\u003cpath d=\"M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5\">\u003c/path>\u003cpath d=\"M14 10.5V5.5a1.5 1.5 0 0 1 3 0V12\">\u003c/path>\u003cpath d=\"M17 8a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.9-2.5L4.4 14a1.6 1.6 0 0 1 2.5-2l1.1 1.3\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cspan class=\"sep\" aria-hidden=\"true\">\u003c/span>\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"text\" aria-pressed=\"false\" aria-label=\"Text: click to type (T)\" title=\"Text (T)\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\">\u003cpath d=\"M5 6.5V5h14v1.5\">\u003c/path>\u003cpath d=\"M12 5v14\">\u003c/path>\u003cpath d=\"M9.5 19h5\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"container\" aria-pressed=\"false\" aria-label=\"Frame: drag to draw a frame (F)\" title=\"Frame (F)\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\">\u003cpath d=\"M7 3v18M17 3v18M3 7h18M3 17h18\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"pencil\" aria-pressed=\"false\" aria-label=\"Pencil (Shift+P)\" title=\"Pencil (Shift+P)\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z\">\u003c/path>\u003cpath d=\"M14.5 6.5l3 3\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"pen\" aria-pressed=\"false\" aria-label=\"Pen (P)\" title=\"Pen (P)\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"-3 -3 30 30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M12 19l7-7 3 3-7 7-3-3z\">\u003c/path>\u003cpath d=\"M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z\">\u003c/path>\u003cpath d=\"M2 2l7.6 7.6\">\u003c/path>\u003ccircle cx=\"11\" cy=\"11\" r=\"2\">\u003c/circle>\u003c/svg>\n        \u003c/button>\n        \u003cbutton type=\"button\" class=\"tool\" data-tool=\"shape\" id=\"shape-tool\" aria-pressed=\"false\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"shape-pop\" aria-label=\"Shapes: rectangle (R)\" title=\"Shapes\">\n          \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003crect x=\"4\" y=\"6\" width=\"16\" height=\"12\" rx=\"1.5\">\u003c/rect>\u003c/svg>\n        \u003c/button>\n        \u003cdiv class=\"shape-pop\" id=\"shape-pop\" role=\"menu\" aria-label=\"Shapes\" hidden>\n          \u003cbutton type=\"button\" class=\"shape-pick\" role=\"menuitemradio\" aria-checked=\"false\" data-pick=\"rect\" aria-label=\"Rectangle (R)\" title=\"Rectangle (R)\">\u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003crect x=\"4\" y=\"6\" width=\"16\" height=\"12\" rx=\"1.5\">\u003c/rect>\u003c/svg>\u003c/button>\n          \u003cbutton type=\"button\" class=\"shape-pick\" role=\"menuitemradio\" aria-checked=\"false\" data-pick=\"ellipse\" aria-label=\"Ellipse (O)\" title=\"Ellipse (O)\">\u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\">\u003cellipse cx=\"12\" cy=\"12\" rx=\"8\" ry=\"6.5\">\u003c/ellipse>\u003c/svg>\u003c/button>\n          \u003cspan class=\"sep\" aria-hidden=\"true\">\u003c/span>\n          \u003cbutton type=\"button\" class=\"shape-pick\" role=\"menuitemradio\" aria-checked=\"false\" data-pick=\"arrow\" aria-label=\"Arrow (Shift+L)\" title=\"Arrow (Shift+L)\">\u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M5 19L19 5M10 5h9v9\">\u003c/path>\u003c/svg>\u003c/button>\n          \u003cbutton type=\"button\" class=\"shape-pick\" role=\"menuitemradio\" aria-checked=\"false\" data-pick=\"line\" aria-label=\"Line (L)\" title=\"Line (L)\">\u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\">\u003cpath d=\"M5 19L19 5\">\u003c/path>\u003c/svg>\u003c/button>\n        \u003c/div>\n      \u003c/nav>\n    \u003c/section>\n\n    \u003caside class=\"layers props-pane\" id=\"props-pane\" aria-label=\"Properties\">\n      \u003cdiv class=\"props-top\">\n        \u003ca class=\"feedback-link\" href=\"https://hyspace.com/feedback\" target=\"_blank\" rel=\"noopener noreferrer\">Feedback\u003c/a>\n        \u003cbutton type=\"button\" class=\"zoom-btn\" id=\"zoom-btn\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"zoommenu\" title=\"Zoom\">\n          \u003cspan id=\"zoom-pct\">100%\u003c/span>\n          \u003csvg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\u003cpath d=\"M6 9l6 6 6-6\">\u003c/path>\u003c/svg>\n        \u003c/button>\n        \u003cdiv class=\"zoommenu\" id=\"zoommenu\" role=\"menu\" aria-label=\"Zoom\" hidden>\n          \u003cbutton type=\"button\" class=\"pm-item\" role=\"menuitem\" id=\"zoom-in\">\u003cspan>Zoom in\u003c/span>\u003ckbd>+\u003c/kbd>\u003c/button>\n          \u003cbutton type=\"button\" class=\"pm-item\" role=\"menuitem\" id=\"zoom-out\">\u003cspan>Zoom out\u003c/span>\u003ckbd>&minus;\u003c/kbd>\u003c/button>\n          \u003cbutton type=\"button\" class=\"pm-item\" role=\"menuitem\" id=\"zoom-reset\">\u003cspan>Zoom to 100%\u003c/span>\u003ckbd>0\u003c/kbd>\u003c/button>\n          \u003cbutton type=\"button\" class=\"pm-item\" role=\"menuitem\" id=\"zoom-fit\">\u003cspan>Zoom to fit\u003c/span>\u003ckbd>1\u003c/kbd>\u003c/button>\n        \u003c/div>\n      \u003c/div>\n      \u003csection class=\"props\" id=\"props\" aria-label=\"Properties\">\n        \u003cdiv class=\"props-head\" id=\"props-head\" hidden>Design\u003c/div>\n        \u003cdiv class=\"props-body\" id=\"props-body\">\u003c/div>\n      \u003c/section>\n    \u003c/aside>\n  \u003c/div>\n\u003c/div>\n\n\u003cdiv class=\"ctxmenu\" id=\"ctxmenu\" role=\"menu\" aria-label=\"Actions\" data-uncommentable hidden>\u003c/div>\n\u003cdiv class=\"ctxmenu appmenu\" id=\"appmenu\" role=\"menu\" aria-label=\"Hyspace\" data-uncommentable hidden>\u003c/div>";
(function () {
  var SVG = "http://www.w3.org/2000/svg";
  var WINDOW = 1000;              // the most one live query returns
  var MAX_SHAPES = WINDOW * 2;    // oldest-first and newest-first windows, merged
  var GRID_ZOOM = 4;              // show the canvas grid from 400% zoom
  var MAX_PATH_CHARS = 200000;    // stays well under the per-document size cap
  var MIN_ZOOM = 0.1, MAX_ZOOM = 8;
  var CAMERA_KEY = "sketchpad.camera";
  // Pages: every object belongs to one. Records without a "page" are on the first page, "p1".
  var DEFAULT_PAGE = "p1", PAGE_KEY = "hyspace.page";
  var currentPage = DEFAULT_PAGE;
  try { currentPage = localStorage.getItem(PAGE_KEY) || DEFAULT_PAGE; } catch (e) {}
  function camKey(page) { return page === DEFAULT_PAGE ? CAMERA_KEY : CAMERA_KEY + "@" + page; }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var surface = document.getElementById("surface");
  var world = document.getElementById("world");
  var boardsLayer = document.getElementById("boards");
  // Tool hints and the object count aren't shown in the top bar; detached stand-ins keep the code simple
  var hintEl = document.createElement("div");
  var countEl = document.createElement("span");
  var statusEl = document.getElementById("status");
  var emptyEl = document.getElementById("empty");
  var emptyText = document.getElementById("empty-text");
  var zoomPct = document.getElementById("zoom-pct");
  var tools = Array.prototype.slice.call(document.querySelectorAll(".tool"));
  var commentBtn = { hidden: true };   // no comment tool in the toolbar: the claude.ai comment mode covers it
  var WRITE_TOOLS = ["select", "container", "rect", "ellipse", "line", "arrow", "pencil", "pen", "text", "board", "shape"];
  var SHAPE_TOOLS = ["rect", "ellipse", "arrow", "line"];
  var SHAPE_NAMES = { rect: "rectangle (R)", ellipse: "ellipse (O)", arrow: "arrow (Shift+L)", line: "line (L)" };
  var lastShape = "rect";
  var HINTS = {
    select: "Select: click to select, drag to move. Double-click a copied frame to edit what's inside",
    rect: "Rectangle: drag to draw a box",
    container: "Frame: drag to draw a frame. Things you drop inside it move and clip with it",
    ellipse: "Ellipse: drag to draw. Hold Shift for a circle",
    line: "Line: drag to draw. Hold Shift to snap to 45\u00b0",
    arrow: "Arrow: drag to draw. Hold Shift to snap to 45\u00b0",
    pencil: "Pencil: drag to sketch",
    pen: "Pen: click to add points, drag to curve (Alt: one handle). Click the first point to close; Enter or Esc to finish; Cmd+Z takes back a point",
    text: "Text: click to type. Esc or click away to finish",
    board: "Code layer: pick a template, then click or drag to add it. Double-click one to use it",
    hand: "Hand: drag to move around. Scroll to pan, pinch or Ctrl+scroll to zoom",
    comment: "Comment: click a spot to pin a comment"
  };

  var tool = "select";
  var overlay = document.getElementById("overlay");
  var selEl = document.getElementById("sel");
  var selParentEl = document.getElementById("selp");
  var hovEl = document.getElementById("hov");
  var mboxesEl = document.getElementById("mboxes");
  var marqueeEl = document.getElementById("marquee");
  var handleEls = Array.prototype.slice.call(document.querySelectorAll(".hdl"));
  var sizeTag = document.getElementById("size-tag");
  var selBox = null;       // the selected box in canvas coordinates, for the handles
  var resizing = null;     // { id, el, node, dir, b0, sx, sy, ... }
  var hoverEl = null;      // board/frame element showing its hover state
  var selectedNode = null;   // index of the selected element inside a frame, or null
  var art = document.getElementById("art");
  var selectedId = null;
  var multi = [];          // ids when two or more objects are selected (then selectedId is null)
  var marquee = null;      // sweep select: { x0, y0, base, moved }
  var moving = null;       // { id, el, start: world point, orig, moved }
  var canWrite = true;
  var draft = null;        // shape being drawn: { kind, el, x0, y0, x1, y1, points }
  var els = new Map();     // shape id -> svg element
  var shapes = null;       // db collection, or null when saving is unavailable
  var loaded = false;
  var localSeq = 0;
  var assets = null;       // image upload namespace, or null when this viewer can't upload
  var uploadingIds = new Set();   // images shown locally but not yet saved

  // ---------- camera: screen = world * s + (x, y), relative to the surface ----------
  var cam = { x: 0, y: 0, s: 1 };
  function loadCamera(page) {
    try {
      var savedCam = JSON.parse(localStorage.getItem(camKey(page)) || "null");
      if (savedCam && isFinite(savedCam.x) && isFinite(savedCam.y) && savedCam.s >= MIN_ZOOM && savedCam.s <= MAX_ZOOM) {
        // Saved with the sidebar open or shut: keep the drawing where it was on screen
        var dl = isFinite(savedCam.l) ? savedCam.l - surface.getBoundingClientRect().left : 0;
        return { x: savedCam.x + dl, y: savedCam.y, s: savedCam.s, legacy: !isFinite(savedCam.l) };
      }
    } catch (e) {}
    return null;
  }
  var startCam = loadCamera(currentPage);
  cam = startCam || cam;

  var saveCamTimer = 0;
  function applyCamera() {
    world.setAttribute("transform", "translate(" + cam.x + " " + cam.y + ") scale(" + cam.s + ")");
    overlay.setAttribute("transform", "translate(" + cam.x + " " + cam.y + ") scale(" + cam.s + ")");
    updateSelection();
    boardsLayer.style.transform = "translate(" + cam.x + "px, " + cam.y + "px) scale(" + cam.s + ")";
    boardsLayer.style.setProperty("--inv", String(1 / cam.s));
    var step = 24 * cam.s;
    surface.classList.toggle("grid", cam.s >= GRID_ZOOM);
    surface.style.backgroundSize = step + "px " + step + "px";
    surface.style.backgroundPosition = cam.x + "px " + cam.y + "px";
    zoomPct.textContent = Math.round(cam.s * 100) + "%";
    schedulePlaced();
    schedulePeers();
    if (typeof scheduleBoardTools === "function") scheduleBoardTools();
    clearTimeout(saveCamTimer);
    var camPage = currentPage;
    saveCamTimer = setTimeout(function () {
      try { localStorage.setItem(camKey(camPage), JSON.stringify({ x: cam.x, y: cam.y, s: cam.s, l: surfaceRect().left })); } catch (e) {}
    }, 300);
  }
  function surfaceRect() { return surface.getBoundingClientRect(); }
  function toWorld(clientX, clientY) {
    var r = surfaceRect();
    return { x: (clientX - r.left - cam.x) / cam.s, y: (clientY - r.top - cam.y) / cam.s };
  }
  function worldToDoc(w) {
    var r = surfaceRect();
    return { x: r.left + w.x * cam.s + cam.x + window.scrollX, y: r.top + w.y * cam.s + cam.y + window.scrollY };
  }
  function docToWorld(d) { return toWorld(d.x - window.scrollX, d.y - window.scrollY); }
  function insideSurface(d) {
    var r = surfaceRect(), cx = d.x - window.scrollX, cy = d.y - window.scrollY;
    return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
  }
  function zoomAt(factor, sx, sy) {
    var ns = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, cam.s * factor));
    var wx = (sx - cam.x) / cam.s, wy = (sy - cam.y) / cam.s;
    cam = { x: sx - wx * ns, y: sy - wy * ns, s: ns };
    applyCamera();
  }
  function zoomCenter(factor) { var r = surfaceRect(); zoomAt(factor, r.width / 2, r.height / 2); }
  function animateTo(target) {
    if (reduceMotion) { cam = target; applyCamera(); return; }
    var from = { x: cam.x, y: cam.y, s: cam.s }, t0 = performance.now(), dur = 260;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      cam = { x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, s: from.s + (target.s - from.s) * e };
      applyCamera();
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function centerOn(w, s) {
    var r = surfaceRect(); s = s || cam.s;
    animateTo({ x: r.width / 2 - w.x * s, y: r.height / 2 - w.y * s, s: s });
  }
  // A page hosting the editor (the hyspace.com playground) may set these before it loads:
  //   self.HYSPACE_EDITION        a name for the badge beside the logo ("Playground")
  //   self.HYSPACE_CANVAS_TOP     pixels it floats over the top of the canvas (BOTTOM: the bottom); zooming to fit keeps clear
  //   self.HYSPACE_START_VIEW     "width": open fitted to the canvas's width, at its top, instead of to the whole canvas
  var HOST_TOP = Math.max(0, Number(self.HYSPACE_CANVAS_TOP) || 0), HOST_BOTTOM = Math.max(0, Number(self.HYSPACE_CANVAS_BOTTOM) || 0);
  // The page's objects fitted to the canvas's width (at most 100%), their top just below any strip the
  // hosting page reserves, with room for frame names: a tall page opens readable, from its top
  function fitWidthAtTop() {
    var minX = Infinity, minY = Infinity, maxX = -Infinity;
    els.forEach(function (el) {
      try {
        var b = el._box || el.getBBox();
        minX = Math.min(minX, b.x); minY = Math.min(minY, b.y - (el._box ? 24 : 0)); maxX = Math.max(maxX, b.x + (b.width || b.w));
      } catch (e) {}
    });
    if (!isFinite(minX) || !(maxX > minX)) return false;
    var r = surfaceRect(), pad = 48, s = Math.min(1, (r.width - pad * 2) / (maxX - minX));
    animateTo({ x: (r.width - (maxX - minX) * s) / 2 - minX * s, y: HOST_TOP + 24 - minY * s, s: s });
    return true;
  }
  function fitAll() {
    if (els.size === 0) { animateTo({ x: 0, y: 0, s: 1 }); return; }
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    els.forEach(function (el) {
      try {
        var b = el._box || el.getBBox();
        minX = Math.min(minX, b.x); minY = Math.min(minY, b.y - (el._box ? 24 : 0));
        maxX = Math.max(maxX, b.x + (b.width || b.w)); maxY = Math.max(maxY, b.y + (b.height || b.h));
      } catch (e) {}
    });
    if (!isFinite(minX)) return;
    var r = surfaceRect(), pad = 48;
    // signed-out snapshot: keep clear of the notice at the top and the toolbar and sign-in box at the bottom
    var top = snapshotMode ? 72 : pad, bottom = snapshotMode ? 150 : pad;
    // and of any strip the hosting page reserves over the canvas (self.HYSPACE_CANVAS_TOP / _BOTTOM)
    top = Math.max(top, HOST_TOP ? HOST_TOP + 24 : 0); bottom = Math.max(bottom, HOST_BOTTOM ? HOST_BOTTOM + 24 : 0);
    var s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min((r.width - pad * 2) / Math.max(1, maxX - minX), (r.height - top - bottom) / Math.max(1, maxY - minY))));
    animateTo({ x: (r.width - (maxX - minX) * s) / 2 - minX * s, y: top + (r.height - top - bottom - (maxY - minY) * s) / 2 - minY * s, s: s });
  }
  document.getElementById("zoom-in").addEventListener("click", function () { zoomCenter(1.25); });
  document.getElementById("zoom-out").addEventListener("click", function () { zoomCenter(0.8); });
  document.getElementById("zoom-reset").addEventListener("click", function () {
    var r = surfaceRect(); var c = { x: (r.width / 2 - cam.x) / cam.s, y: (r.height / 2 - cam.y) / cam.s }; centerOn(c, 1);
  });
  document.getElementById("zoom-fit").addEventListener("click", fitAll);
  // Zoom menu at the top of the properties sidebar
  var zoomBtn = document.getElementById("zoom-btn"), zoomMenu = document.getElementById("zoommenu");
  function setZoomMenu(open, focusFirst) {
    zoomMenu.hidden = !open;
    zoomBtn.setAttribute("aria-expanded", String(open));
    if (open && focusFirst) zoomMenu.querySelector(".pm-item").focus();
  }
  zoomBtn.addEventListener("click", function () { setZoomMenu(zoomMenu.hidden, true); });
  zoomMenu.addEventListener("click", function (e) { if (e.target.closest(".pm-item")) { setZoomMenu(false); zoomBtn.focus(); } });
  zoomMenu.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(zoomMenu.querySelectorAll(".pm-item")), i = items.indexOf(document.activeElement);
    e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); setZoomMenu(false); zoomBtn.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
    else if (e.key === "Tab") setZoomMenu(false);
  });
  document.addEventListener("pointerdown", function (e) {
    if (!zoomMenu.hidden && !zoomMenu.contains(e.target) && !zoomBtn.contains(e.target)) setZoomMenu(false);
  }, true);
  window.addEventListener("resize", schedulePlaced);

  // ---------- artboard templates ----------
  // boards/index.json lists pages published with Hyspace; ds/index.json lists the design
  // systems copied into this artifact (a snapshot plus where and when it came from).
  var templates = [{ src: null, title: "Sample app", w: 480, h: 360 }];
  var template = templates[0];
  var designSystems = [];
  var pickerEl = document.getElementById("picker");
  function fetchJSON(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function dimension(v, lo, hi, d) { return typeof v === "number" && isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : d; }
  function renderPicker() {
    var head = document.getElementById("picker-head");
    head.textContent = "";
    var ds = designSystems[0];
    if (ds) {
      var b = document.createElement("b"); b.textContent = ds.title;
      head.appendChild(b);
      var when = Date.parse(ds.copiedAt);
      head.appendChild(document.createTextNode(" design system \u00b7 " + ds.version +
        (isFinite(when) ? " \u00b7 copied " + new Date(when).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "")));
    } else head.textContent = "Code layer template";
    var list = document.getElementById("picker-list");
    list.textContent = "";
    var q = pickerQuery.trim().toLowerCase(), lastGroup = null;
    templates.forEach(function (t) {
      if (q && t.title.toLowerCase().indexOf(q) < 0 && (t.group || "").toLowerCase().indexOf(q) < 0 && t !== template) return;
      if ((t.group || "") !== lastGroup) {
        lastGroup = t.group || "";
        if (lastGroup) { var gh = document.createElement("div"); gh.className = "picker-group"; gh.textContent = lastGroup; list.appendChild(gh); }
      }
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "picker-item";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(t === template));
      btn.textContent = t.title;
      var size = document.createElement("span"); size.textContent = t.w + "\u00d7" + t.h;
      btn.appendChild(size);
      btn.addEventListener("click", function () { template = t; renderPicker(); });
      list.appendChild(btn);
    });
  }
  var pickerQuery = "";
  var pickerSearch = document.getElementById("picker-search");
  pickerSearch.addEventListener("input", function () { pickerQuery = pickerSearch.value; renderPicker(); });
  pickerSearch.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Escape") { pickerSearch.value = ""; pickerQuery = ""; renderPicker(); pickerSearch.blur(); } });
  function showPicker(on) {
    pickerEl.hidden = !on || templates.length < 2;
    pickerSearch.hidden = templates.length < 12;
  }
  Promise.all([fetchJSON("boards/index.json"), fetchJSON("ds/index.json")]).then(function (res) {
    if (Array.isArray(res[0])) res[0].slice(0, 400).forEach(function (t) {
      if (!t || typeof t.src !== "string" || !BOARD_PAGE.test(t.src) || typeof t.title !== "string") return;
      templates.push({ src: t.src, title: t.title.slice(0, 60), w: dimension(t.w, 160, 4000, 720), h: dimension(t.h, 120, 4000, 600),
        group: typeof t.group === "string" ? t.group.slice(0, 40) : "" });
    });
    if (Array.isArray(res[1])) designSystems = res[1].filter(function (d) {
      return d && typeof d.title === "string" && typeof d.version === "string";
    }).map(function (d) {
      return { title: d.title.slice(0, 40), version: d.version.slice(0, 16), copiedAt: String(d.copiedAt || ""),
        tokens: typeof d.tokens === "string" && /^ds\/[a-z0-9-]+\/tokens\.json$/.test(d.tokens) ? d.tokens : null };
    });
    if (designSystems[0] && designSystems[0].tokens) loadTokens(designSystems[0]);
    renderPicker();
    showPicker(tool === "board");
  });

  // ---------- tools and UI ----------
  var spaceHeld = false;
  function setTool(t) {
    if (t === "comment" && !comments) return;
    if (pen && t !== "pen") penFinish();
    if (vedit) vectorEditEnd();
    if (WRITE_TOOLS.indexOf(t) >= 0 && !canWrite) t = "hand";
    if (t !== "select") select(null);
    if (tool === "comment" && t !== "comment" && commentMode && comments) comments.exitMode();
    tool = t;
    sharePresence({ tool: t });
    if (SHAPE_TOOLS.indexOf(t) >= 0) lastShape = t;
    tools.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.tool === t || (b.dataset.tool === "shape" && SHAPE_TOOLS.indexOf(t) >= 0))); });
    syncShapeTool(t);
    showPicker(t === "board");
    hintEl.textContent = !canWrite && t === "hand" ? "View only: drag to move around, scroll or pinch to zoom" : HINTS[t];
    updateCursor();
  }
  tools.forEach(function (b) { if (b.dataset.tool !== "shape") b.addEventListener("click", function () { setTool(b.dataset.tool); }); });
  // One toolbar button for the shapes; it shows the last one used and opens a flyout with all four
  var shapeBtn = document.getElementById("shape-tool"), shapePop = document.getElementById("shape-pop");
  function syncShapeTool(t) {
    if (!shapeBtn) return;
    var pick = shapePop.querySelector('[data-pick="' + lastShape + '"] svg');
    var cur = shapeBtn.querySelector("svg");
    if (pick && cur && cur.innerHTML !== pick.innerHTML) cur.replaceWith(pick.cloneNode(true));
    shapeBtn.setAttribute("aria-label", "Shapes: " + SHAPE_NAMES[lastShape]);
    Array.prototype.forEach.call(shapePop.querySelectorAll(".shape-pick"), function (b) { b.setAttribute("aria-checked", String(b.dataset.pick === t)); });
    if (SHAPE_TOOLS.indexOf(t) < 0) setShapePop(false);
  }
  function setShapePop(open) {
    if (!shapePop || shapePop.hidden === !open) return;
    if (open) shapePop.style.left = (shapeBtn.offsetLeft + shapeBtn.offsetWidth / 2) + "px";
    shapePop.hidden = !open;
    shapeBtn.setAttribute("aria-expanded", String(open));
  }
  shapeBtn.addEventListener("click", function () {
    if (shapeBtn.disabled) return;
    if (!shapePop.hidden) { setShapePop(false); return; }
    if (SHAPE_TOOLS.indexOf(tool) < 0) setTool(lastShape);
    setShapePop(true);
  });
  shapePop.addEventListener("click", function (e) {
    var b = e.target.closest(".shape-pick");
    if (!b) return;
    setTool(b.dataset.pick);
    setShapePop(false);
  });
  shapePop.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); setShapePop(false); shapeBtn.focus(); } });
  document.addEventListener("pointerdown", function (e) { if (!shapePop.hidden && !shapePop.contains(e.target) && !shapeBtn.contains(e.target)) setShapePop(false); }, true);

  // ---------- cursors: resize and rotate arrows (from the Cursors community file), drawn at any angle ----------
  var CUR_SHAPES = {
    ns: '<path d="M12 5.41L15.59 9H13V15H15.59L12 18.59L8.41 15H11V9H8.41L12 5.41ZM12 4L6 10H10V14H6L12 20L18 14H14V10H18L12 4Z" fill="white"/><path d="M13 11.5V8.98H15.59L12 5.41L8.41 8.98H11V11.5V15H8.41L12 18.59L15.59 15H13V11.5Z" fill="black"/>',
    nwse: '<path d="M9.24 12.07L13.31 16.14L10.49 18.97L18.96 18.95L18.97 10.48L16.13 13.32L12.06 9.26L10.64 7.84L13.49 5H5V13.48L7.83 10.66L9.24 12.07Z" fill="white"/><path d="M10.3 11.72L14.73 16.14L12.9 17.97L17.96 17.95L17.97 12.9L16.13 14.74L11.7 10.32L9.23 7.84L11.07 6H6V11.07L7.83 9.24L10.3 11.72Z" fill="black"/>',
    rotate: '<path d="M6 13C6 12.0807 6.18106 11.1705 6.53284 10.3212C6.88463 9.47194 7.40024 8.70026 8.05025 8.05025C8.70026 7.40024 9.47194 6.88463 10.3212 6.53284C11.1705 6.18106 12.0807 6 13 6L16 6L16 2L22 8L16 14L16 10L13 10C12.606 10 12.2159 10.0776 11.8519 10.2284C11.488 10.3791 11.1573 10.6001 10.8787 10.8787C10.6001 11.1573 10.3791 11.488 10.2284 11.8519C10.0776 12.2159 10 12.606 10 13L10 16L14 16L8 22L2 16L6 16L6 13Z" fill="white"/><path d="M9 13L9 17L11.5 17L8 20.5L4.5 17L7 17L7 13C7 12.2121 7.15519 11.4318 7.45672 10.7039C7.75825 9.97594 8.20021 9.31451 8.75736 8.75736C9.31451 8.2002 9.97594 7.75825 10.7039 7.45672C11.4319 7.15519 12.2121 6.99999 13 6.99999L17 6.99999L17 4.49999L20.5 7.99999L17 11.5L17 8.99999L13 8.99999C12.4747 8.99999 11.9546 9.10346 11.4693 9.30448C10.984 9.5055 10.543 9.80013 10.1716 10.1716C9.80014 10.543 9.5055 10.984 9.30448 11.4693C9.10346 11.9546 9 12.4747 9 13Z" fill="black"/>'
  };
  var curCache = {};
  // shape: "ns" | "nwse" | "rotate"; deg turns it clockwise about its centre (the hotspot)
  function svgCursor(shape, deg, fallback) {
    deg = Math.round((((deg || 0) % 360) + 360) % 360);
    var key = shape + deg;
    if (!curCache[key]) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><defs><filter id="d" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="1" stdDeviation="0.9" flood-opacity="0.65"/></filter></defs><g filter="url(#d)"><g transform="rotate(' + deg + ' 12 12)">' + CUR_SHAPES[shape] + '</g></g></svg>';
      curCache[key] = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 12 12, ' + fallback;
    }
    return curCache[key];
  }
  // a resize cursor pointing along an angle (0 = up/down, 90 = left/right)
  function resizeCursorCss(angle) {
    var a = ((angle % 180) + 180) % 180;
    var diag = Math.abs(a - 45) <= 22.5 || Math.abs(a - 135) <= 22.5;
    var fb = a < 22.5 || a >= 157.5 ? "ns-resize" : a < 67.5 ? "nesw-resize" : a < 112.5 ? "ew-resize" : "nwse-resize";
    return diag ? svgCursor("nwse", a - 135, fb) : svgCursor("ns", a, fb);
  }
  var HANDLE_ANGLE = { n: 0, ne: 45, e: 90, se: 135, s: 180, sw: 225, w: 270, nw: 315 };
  var CORNER_TURN = { nw: 0, ne: 90, se: 180, sw: 270 };
  // set the canvas cursor: a named one from the stylesheet, or a drawn resize/rotate arrow
  function setCanvasCursor(name, css) {
    surface.dataset.cursor = name;
    surface.style.cursor = css || "";
  }

  function updateCursor() {
    var c = "draw";
    if (panning) c = "grabbing";
    else if (moving && moving.moved) c = "move";
    else if (spaceHeld || tool === "hand") c = "grab";
    else if (tool === "comment" || commentMode) c = "comment";
    else if (tool === "select") c = "select";
    else if (tool === "text") c = "text";
    if (rotating || spacing) return;   // keeps its rotate (or resize) arrow while dragging
    if (resizing) return;   // and resizing keeps its resize arrow
    setCanvasCursor(c);
  }

  // ---------- pages: a "pages" collection names and orders them; objects say which page they're on ----------
  var pagesCol = null;          // db collection "pages", once connected
  var pagesReady = false;       // the pages are known (drawing waits for this)
  var pageDocs = new Map();     // page id -> { name, order, createdAt, deleted }
  var pageList = [];            // [{ id, name, order }] in order
  var lastSnap = null;          // latest shapes snapshot, redrawn on a page switch
  var fitOnRender = !startCam;  // a page opened with no saved view: fit it once drawn (a first visit too)
  var renamingPage = null, confirmingPage = null;
  var pagesEl = document.getElementById("pages");
  var pagesListEl = document.getElementById("pages-list");
  var pageAddBtn = document.getElementById("page-add");
  var pagebar = document.getElementById("pagebar");
  var pbPage = document.getElementById("pb-page");
  var pbName = document.getElementById("pb-name");
  var pbOpen = document.getElementById("pb-open");
  var pagemenu = document.getElementById("pagemenu");
  var CHECK_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
  var TRASH_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"></path></svg>';

  function rebuildPageList() {
    var list = [];
    var first = pageDocs.get(DEFAULT_PAGE);
    if (!first || !first.deleted) list.push({ id: DEFAULT_PAGE, name: pageName(first, "Page 1"), order: first && isFinite(first.order) ? first.order : 0, createdAt: (first && first.createdAt) || 0, color: pageColorOf(first) });
    pageDocs.forEach(function (d, id) {
      if (id === DEFAULT_PAGE || !d || d.deleted) return;
      list.push({ id: id, name: pageName(d, "Untitled page"), order: isFinite(d.order) ? d.order : 0, createdAt: d.createdAt || 0, color: pageColorOf(d) });
    });
    list.sort(function (a, b) { return a.order - b.order || a.createdAt - b.createdAt || (a.id < b.id ? -1 : 1); });
    if (!list.length) list.push({ id: DEFAULT_PAGE, name: "Page 1", order: 0, createdAt: 0 });
    pageList = list;
  }
  function pageColorOf(d) { return d && typeof d.color === "string" && /^#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?$/.test(d.color) ? d.color : null; }
  function pageDoc(p) { var doc = { name: p.name, order: p.order, createdAt: p.createdAt || 0 }; if (p.color) doc.color = p.color; return doc; }
  // The canvas background of the page you're on (null = the theme's)
  function applyPageColor() {
    var p = pageById(currentPage);
    surface.style.backgroundColor = p && p.color ? p.color : "";
  }
  function setPageColor(id, color) {
    var p = pageById(id);
    if (!canWrite || !p) return;
    var doc = pageDoc(p);
    if (pageColorOf({ color: color })) doc.color = color; else delete doc.color;
    pageDocs.set(id, doc);
    rebuildPageList();
    applyPageColor();
    if (pagesCol) writePage(id, doc);
  }
  function pageName(d, fallback) { return d && typeof d.name === "string" && d.name.trim() ? d.name.trim().slice(0, 80) : fallback; }
  function pageById(id) { for (var i = 0; i < pageList.length; i++) if (pageList[i].id === id) return pageList[i]; return null; }
  // A page that no longer exists (or never did) shows its objects on the first page, so nothing goes missing
  function pageResolve(id) { return typeof id === "string" && pageById(id) ? id : pageList[0].id; }
  function pageOfData(data) { return pageResolve(data && typeof data.page === "string" && data.page ? data.page : DEFAULT_PAGE); }
  function stampPage(data) {
    if (!data || typeof data !== "object") return;
    if (currentPage === DEFAULT_PAGE) delete data.page; else data.page = currentPage;
  }
  function pageObjectIds(id) {
    var ids = [];
    if (lastSnap) lastSnap.docs.forEach(function (d) {
      var data = d.exists && d.data();
      if (data && KINDS.indexOf(data.kind) !== -1 && !gone.has(d.id) && pageOfData(data) === id) ids.push(d.id);
    });
    if (id === currentPage) els.forEach(function (el, oid) { if (ids.indexOf(oid) === -1) ids.push(oid); });
    return ids;
  }

  function switchPage(id) {
    closePageMenu();
    if (crop) finishCrop(true);
    if (!pageById(id) || id === currentPage) return;
    if (editingText) finishText();
    if (draft) cancelDraft();
    if (liveBoard) setLive(null);
    select(null);
    clearTimeout(saveCamTimer);
    try { localStorage.setItem(camKey(currentPage), JSON.stringify({ x: cam.x, y: cam.y, s: cam.s, l: surfaceRect().left })); } catch (e) {}
    currentPage = id;
    try { localStorage.setItem(PAGE_KEY, id); } catch (e) {}
    undoStack = []; redoStack = []; openStep = null;   // undo stays on the page it was made on
    els.forEach(function (el) { nodeOf(el).remove(); });
    els.clear();
    var saved = loadCamera(id);
    cam = saved || { x: 0, y: 0, s: 1 };
    fitOnRender = !saved;
    applyCamera();
    confirmingPage = null;
    if (lastSnap) render(lastSnap); else { scheduleLayers(); updateCount(); }
    renderPages();
    scheduleProps();
    sharePresence({ page: id, cursor: null });
    schedulePeers();
    schedulePlaced();
  }
  function addPage() {
    if (!canWrite) return;
    var n = pageList.length;
    pageList.forEach(function (p) { var m = /^Page (\d+)$/.exec(p.name); if (m) n = Math.max(n, Number(m[1])); });
    var order = 0;
    pageList.forEach(function (p) { order = Math.max(order, p.order + 1); });
    var id = pagesCol ? pagesCol.doc().id : "page-" + (++localSeq);
    var doc = { name: "Page " + (n + 1), order: order, createdAt: Date.now() };
    pageDocs.set(id, doc);
    rebuildPageList();
    if (pagesCol) writePage(id, doc);
    switchPage(id);
  }
  function writePage(id, doc) {
    setStatus("saving", "Saving…");
    pagesCol.doc(id).set(doc).then(function () { if (statusEl.dataset.state === "saving") setStatus("saved", "Saved"); })
      .catch(function (err) { setStatus("error", describe(err)); });
  }
  function renamePage(id, name) {
    var p = pageById(id);
    name = String(name || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (!canWrite || !p || !name || name === p.name) return;
    var doc = pageDoc(p); doc.name = name;
    pageDocs.set(id, doc);
    rebuildPageList();
    if (pagesCol) writePage(id, doc);
  }
  function deletePage(id) {
    if (!canWrite || pageList.length < 2 || !pageById(id)) return;
    var ids = pageObjectIds(id);
    if (id === currentPage) {
      var i = pageList.findIndex(function (p) { return p.id === id; });
      switchPage(pageList[i + 1 < pageList.length ? i + 1 : i - 1].id);
    }
    ids.forEach(function (oid) {
      gone.add(oid);
      committed.delete(oid);
      if (shapes && String(oid).indexOf("local-") !== 0) shapes.doc(oid).delete().catch(function (err) { setStatus("error", describe(err)); });
    });
    // The first page has no record until renamed: keep a marker so it stays deleted
    if (id === DEFAULT_PAGE) pageDocs.set(id, { deleted: true, updatedAt: Date.now() }); else pageDocs.delete(id);
    if (pagesCol) {
      setStatus("saving", "Saving…");
      (id === DEFAULT_PAGE ? pagesCol.doc(id).set({ deleted: true, updatedAt: Date.now() }) : pagesCol.doc(id).delete())
        .catch(function (err) { setStatus("error", describe(err)); });
    }
    confirmingPage = null;
    rebuildPageList();
    renderPages();
  }

  function renderPages() {
    applyPageColor();
    var cur = pageById(currentPage) || pageList[0];
    pbName.textContent = cur ? cur.name : "";
    pbPage.setAttribute("aria-label", "Page: " + (cur ? cur.name : "") + ", " + pageList.length + (pageList.length === 1 ? " page" : " pages"));
    var focused = document.activeElement && pagesListEl.contains(document.activeElement) ? document.activeElement.dataset.page || null : null;
    pagesListEl.textContent = "";
    pageList.forEach(function (p) {
      var row = document.createElement("div");
      row.className = "prow-page";
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(p.id === currentPage));
      row.tabIndex = p.id === currentPage ? 0 : -1;
      row.dataset.page = p.id;
      if (renamingPage === p.id) {
        var inp = document.createElement("input");
        inp.className = "pg-input";
        inp.value = p.name;
        inp.maxLength = 80;
        inp.setAttribute("aria-label", "Page name");
        inp.spellcheck = false;
        var done = false;
        var finish = function (ok) {
          if (done) return;
          done = true;
          renamingPage = null;
          if (ok) renamePage(p.id, inp.value);
          renderPages();
          var r = pagesListEl.querySelector('[data-page="' + p.id + '"]');
          if (r) r.focus();
        };
        inp.addEventListener("keydown", function (e) {
          e.stopPropagation();
          if (e.key === "Enter") { e.preventDefault(); finish(true); }
          else if (e.key === "Escape") { e.preventDefault(); finish(false); }
        });
        inp.addEventListener("blur", function () { finish(true); });
        inp.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
        row.appendChild(inp);
        pagesListEl.appendChild(row);
        requestAnimationFrame(function () { inp.focus(); inp.select(); });
        return;
      }
      var nm = document.createElement("span");
      nm.className = "pg-name";
      row.appendChild(nm);
      if (confirmingPage === p.id) {
        var n = pageObjectIds(p.id).length;
        row.classList.add("confirm");
        nm.textContent = "Delete " + p.name + "?";
        var sub = document.createElement("small");
        sub.textContent = n ? "With its " + n + (n === 1 ? " object" : " objects") : "It's empty";
        nm.appendChild(sub);
        nm.title = n ? "Delete " + p.name + " and its " + n + (n === 1 ? " object" : " objects") : "Delete " + p.name;
        var yes = document.createElement("button");
        yes.type = "button"; yes.className = "pg-yes"; yes.textContent = "Delete";
        yes.addEventListener("click", function (e) { e.stopPropagation(); deletePage(p.id); });
        var no = document.createElement("button");
        no.type = "button"; no.className = "pg-no"; no.textContent = "Cancel";
        no.addEventListener("click", function (e) { e.stopPropagation(); confirmingPage = null; renderPages(); });
        row.appendChild(yes);
        row.appendChild(no);
        pagesListEl.appendChild(row);
        requestAnimationFrame(function () { no.focus(); });
        return;
      }
      nm.textContent = p.name;
      row.title = canWrite ? p.name + " — double-click to rename" : p.name;
      row.insertAdjacentHTML("beforeend", CHECK_ICON.replace("<svg ", '<svg class="pg-check" '));
      if (canWrite && pageList.length > 1) {
        var del = document.createElement("button");
        del.type = "button"; del.className = "pg-del"; del.tabIndex = -1;
        del.setAttribute("aria-label", "Delete " + p.name);
        del.title = "Delete page";
        del.innerHTML = TRASH_ICON;
        del.addEventListener("click", function (e) { e.stopPropagation(); confirmingPage = p.id; renderPages(); });
        row.appendChild(del);
      }
      row.addEventListener("click", function () { switchPage(p.id); });
      row.addEventListener("dblclick", function () { if (canWrite) { renamingPage = p.id; renderPages(); } });
      row.addEventListener("keydown", function (e) {
        var rows = Array.prototype.slice.call(pagesListEl.querySelectorAll(".prow-page"));
        var i = rows.indexOf(row);
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault(); e.stopPropagation();
          var nx = rows[i + (e.key === "ArrowDown" ? 1 : -1)];
          if (nx) nx.focus();
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(); e.stopPropagation();
          if (p.id !== currentPage) { switchPage(p.id); var r = pagesListEl.querySelector('[data-page="' + p.id + '"]'); if (r) r.focus(); }
          else if (canWrite && e.key === "Enter") { renamingPage = p.id; renderPages(); }
        } else if (e.key === "F2" && canWrite) {
          e.preventDefault(); e.stopPropagation(); renamingPage = p.id; renderPages();
        } else if ((e.key === "Delete" || e.key === "Backspace") && canWrite && pageList.length > 1) {
          e.preventDefault(); e.stopPropagation(); confirmingPage = p.id; renderPages();
        }
      });
      pagesListEl.appendChild(row);
    });
    if (focused && !renamingPage && !confirmingPage) {
      var back = pagesListEl.querySelector('[data-page="' + focused + '"]');
      if (back) back.focus();
    }
    if (!pagemenu.hidden) fillPageMenu();
  }

  // Page picker in the floating bar
  function fillPageMenu() {
    pagemenu.textContent = "";
    pageList.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "pm-item";
      b.setAttribute("role", "menuitemradio");
      b.setAttribute("aria-checked", String(p.id === currentPage));
      var t = document.createElement("span"); t.textContent = p.name; b.appendChild(t);
      b.insertAdjacentHTML("beforeend", CHECK_ICON.replace("<svg ", '<svg class="pm-check" '));
      b.addEventListener("click", function () { switchPage(p.id); pbPage.focus(); });
      pagemenu.appendChild(b);
    });
    if (canWrite) {
      var sep = document.createElement("div"); sep.className = "pm-sep"; sep.setAttribute("role", "separator");
      pagemenu.appendChild(sep);
      var add = document.createElement("button");
      add.type = "button"; add.className = "pm-item"; add.setAttribute("role", "menuitem");
      add.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg><span>New page</span>';
      add.addEventListener("click", function () { addPage(); pbPage.focus(); });
      pagemenu.appendChild(add);
    }
  }
  function openPageMenu() {
    fillPageMenu();
    pagemenu.hidden = false;
    pbPage.setAttribute("aria-expanded", "true");
    var on = pagemenu.querySelector('[aria-checked="true"]') || pagemenu.querySelector(".pm-item");
    if (on) on.focus();
  }
  function closePageMenu() {
    if (pagemenu.hidden) return;
    pagemenu.hidden = true;
    pbPage.setAttribute("aria-expanded", "false");
  }
  pbPage.addEventListener("click", function () { if (pagemenu.hidden) openPageMenu(); else closePageMenu(); });
  pagemenu.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(pagemenu.querySelectorAll(".pm-item"));
    var i = items.indexOf(document.activeElement);
    e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); closePageMenu(); pbPage.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
    else if (e.key === "Tab") closePageMenu();
  });
  document.addEventListener("pointerdown", function (e) {
    if (!pagemenu.hidden && !pagemenu.contains(e.target) && !pbPage.contains(e.target)) closePageMenu();
  }, true);
  pageAddBtn.addEventListener("click", addPage);

  function watchPages(db) {
    pagesCol = db.collection("pages");
    pagesCol.limit(200).onSnapshot(function (snap) {
      var next = new Map();
      snap.docs.forEach(function (d) { var v = d.exists && d.data(); if (v && typeof v === "object") next.set(d.id, v); });
      pageDocs = next;
      rebuildPageList();
      var first = !pagesReady;
      pagesReady = true;
      if (!pageById(currentPage)) {
        var to = pageList[0].id;
        if (first) { currentPage = to; try { localStorage.setItem(PAGE_KEY, to); } catch (e) {} var c = loadCamera(to); if (c) { cam = c; applyCamera(); } else fitOnRender = true; }
        else switchPage(to);   // someone deleted the page you're on
      }
      if (first && lastSnap) render(lastSnap);
      renderPages();
      schedulePlaced();
    }, function () {
      pagesReady = true;
      if (lastSnap) render(lastSnap);
    });
  }
  rebuildPageList();

  function setViewOnly() {
    canWrite = false;
    pageAddBtn.hidden = true;
    renderPages();
    boardsLayer.classList.remove("can-copy");
    tools.forEach(function (b) { if (WRITE_TOOLS.indexOf(b.dataset.tool) >= 0) b.disabled = true; });
    setTool("hand");
    updateCount();
  }

  function setStatus(state, text) { statusEl.dataset.state = state; statusEl.textContent = text; }
  function updateCount() {
    var n = els.size;
    countEl.textContent = n === 1 ? "1 object" : n + " objects";
    emptyText.textContent = !loaded ? "Loading saved drawings…"
      : !canWrite ? "No drawings yet"
      : assets ? "Pick a tool and drag on the canvas, or drop images here"
      : "Pick a tool, then drag on the canvas";
    emptyEl.hidden = n > 0 || draft !== null;
  }

  // ---------- geometry ----------
  function r1(v) { return Math.round(v * 10) / 10; }
  function pathD(pts) {
    if (pts.length === 1) return "M" + pts[0].x + " " + pts[0].y + " l0.01 0";
    return pts.map(function (p, i) { return (i ? "L" : "M") + p.x + " " + p.y; }).join(" ");
  }
  function thinned(pts) {
    var d = pathD(pts);
    while (d.length > MAX_PATH_CHARS && pts.length > 2) {
      pts = pts.filter(function (_, i) { return i % 2 === 0 || i === pts.length - 1; });
      d = pathD(pts);
    }
    return d;
  }
  function rectBox(x0, y0, x1, y1) {
    return { x: r1(Math.min(x0, x1)), y: r1(Math.min(y0, y1)), w: r1(Math.abs(x1 - x0)), h: r1(Math.abs(y1 - y0)) };
  }

  // ---------- drawing a stored shape ----------
  function num(v) { return typeof v === "number" && isFinite(v) ? v : 0; }
  var ASSET_ID = /^[A-Za-z0-9_-]{32}$/;

  // Runs INSIDE each artboard (its source is injected into the iframe). On request it
  // measures what is visible right now and replies with a flat list of positioned nodes.
  function snapshotAgent() {
    var BOX = ["background-color", "background-image", "background-size", "background-position", "background-repeat",
      "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
      "border-top-style", "border-right-style", "border-bottom-style", "border-left-style",
      "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
      "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
      "box-shadow"];
    var TEXT = ["color", "font-family", "font-size", "font-weight", "font-style", "font-stretch",
      "font-variant-numeric", "font-feature-settings", "letter-spacing", "word-spacing", "text-transform",
      "text-decoration-line", "text-decoration-color", "text-decoration-style", "text-decoration-thickness",
      "text-shadow", "-webkit-font-smoothing", "text-underline-offset"];
    var FIELD = ["padding-top", "padding-right", "padding-bottom", "padding-left", "text-align"];
    var IMG = ["object-fit", "object-position"];
    var SVG_PAINT = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity",
      "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "opacity", "color"];
    var MAX = 2500, MAX_SVG = 40000;
    // An inline <svg> as standalone markup: computed paints baked in (so currentColor and CSS
    // fills survive), <use> references inlined, anything active stripped.
    function svgMarkup(svg, r) {
      var clone = svg.cloneNode(true);
      var src = [svg].concat(Array.prototype.slice.call(svg.querySelectorAll("*")));
      var dst = [clone].concat(Array.prototype.slice.call(clone.querySelectorAll("*")));
      for (var i = 0; i < src.length && i < dst.length; i++) {
        var cs = getComputedStyle(src[i]);
        SVG_PAINT.forEach(function (p) {
          var v = cs.getPropertyValue(p);
          if (v && v !== "normal") dst[i].setAttribute(p, v.trim());
        });
      }
      Array.prototype.slice.call(clone.querySelectorAll("use")).forEach(function (u) {
        var ref = u.getAttribute("href") || u.getAttribute("xlink:href") || "";
        var target = ref.charAt(0) === "#" ? document.getElementById(ref.slice(1)) : null;
        if (!target) { u.remove(); return; }
        var g = document.createElementNS("http://www.w3.org/2000/svg", target.tagName.toLowerCase() === "symbol" ? "svg" : "g");
        if (target.getAttribute("viewBox")) g.setAttribute("viewBox", target.getAttribute("viewBox"));
        ["x", "y", "width", "height", "fill", "stroke", "color"].forEach(function (a) { if (u.getAttribute(a)) g.setAttribute(a, u.getAttribute(a)); });
        Array.prototype.slice.call(target.childNodes).forEach(function (c) { g.appendChild(c.cloneNode(true)); });
        u.parentNode.replaceChild(g, u);
      });
      // Bring along definitions the markup points at (clip paths, gradients) that live elsewhere in the page
      var have = {};
      Array.prototype.slice.call(clone.querySelectorAll("[id]")).forEach(function (n) { have[n.id] = true; });
      var defs = null;
      for (var pass = 0; pass < 3; pass++) {
        var wanted = {};
        new XMLSerializer().serializeToString(clone).replace(/(?:url\(\s*["']?#|href=["']#)([\w:.-]+)/g, function (_, id) { wanted[id] = true; return ""; });
        var added = false;
        Object.keys(wanted).forEach(function (id) {
          if (have[id]) return;
          var t = document.getElementById(id);
          if (!t) return;
          if (!defs) { defs = document.createElementNS("http://www.w3.org/2000/svg", "defs"); clone.insertBefore(defs, clone.firstChild); }
          defs.appendChild(t.cloneNode(true));
          have[id] = added = true;
        });
        if (!added) break;
      }
      // Resolve CSS variables (e.g. fill="var(--avatar-color-fill)") from the icon's own styles
      var rootCS = getComputedStyle(svg);
      function resolveVars(v, depth) {
        if ((depth || 0) > 5) return v;
        return v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, function (_, name, fb) {
          var val = rootCS.getPropertyValue(name).trim();
          return val || (fb ? resolveVars(fb.trim(), (depth || 0) + 1) : "");
        });
      }
      [clone].concat(Array.prototype.slice.call(clone.querySelectorAll("*"))).forEach(function (n) {
        Array.prototype.slice.call(n.attributes).forEach(function (a) {
          if (a.value.indexOf("var(") !== -1) n.setAttribute(a.name, resolveVars(a.value));
        });
      });
      Array.prototype.slice.call(clone.querySelectorAll("script, foreignObject, style, a")).forEach(function (n) { n.remove(); });
      [clone].concat(Array.prototype.slice.call(clone.querySelectorAll("*"))).forEach(function (n) {
        Array.prototype.slice.call(n.attributes).forEach(function (a) { if (/^on/i.test(a.name) || /href$/i.test(a.name) && !/^#/.test(a.value)) n.removeAttribute(a.name); });
      });
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", String(r2(r.width)));
      clone.setAttribute("height", String(r2(r.height)));
      clone.removeAttribute("class"); clone.removeAttribute("style");
      var text = new XMLSerializer().serializeToString(clone);
      return text.length <= MAX_SVG ? text : null;
    }
    // @font-face rules for the families the copied text uses, with absolute font URLs
    function usedFonts(nodes) {
      var families = {};
      nodes.forEach(function (n) {
        var f = n.s && n.s["font-family"];
        if (f) f.split(",").forEach(function (x) { families[x.trim().replace(/^["']|["']$/g, "").toLowerCase()] = true; });
      });
      var out = [];
      Array.prototype.slice.call(document.styleSheets).forEach(function (sheet) {
        var rules;
        try { rules = sheet.cssRules; } catch (e) { return; }
        Array.prototype.slice.call(rules || []).forEach(function (rule) {
          if (rule.type !== 5) return;   // CSSFontFaceRule
          var fam = (rule.style.getPropertyValue("font-family") || "").trim().replace(/^["']|["']$/g, "");
          if (!fam || !families[fam.toLowerCase()]) return;
          var base = sheet.href || location.href, srcs = [];
          (rule.style.getPropertyValue("src") || "").replace(/url\(\s*["']?([^"')]+)["']?\s*\)\s*(?:format\(\s*["']?([\w-]+)["']?\s*\))?/g, function (_, u, fmt) {
            try { srcs.push({ url: new URL(u, base).href, format: fmt || "" }); } catch (e) {}
            return "";
          });
          if (srcs.length) out.push({
            family: fam, src: srcs,
            weight: rule.style.getPropertyValue("font-weight") || "normal",
            style: rule.style.getPropertyValue("font-style") || "normal"
          });
        });
      });
      Array.prototype.slice.call(document.querySelectorAll('link[rel~="stylesheet"][href]')).forEach(function (l) {
        if (/^https:\/\/fonts\.googleapis\.com\/css2?\?/.test(l.href)) out.push({ css: l.href });
      });
      return out.slice(0, 40);
    }
    function pick(cs, list, out) {
      out = out || {};
      list.forEach(function (p) { var v = cs.getPropertyValue(p); if (v) out[p] = v.trim(); });
      return out;
    }
    function r2(v) { return Math.round(v * 100) / 100; }
    function hasBox(cs) {
      return cs.backgroundImage !== "none" || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(cs.backgroundColor) ||
        cs.boxShadow !== "none" || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderRightWidth) > 0 ||
        parseFloat(cs.borderBottomWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
    }
    function inter(a, b) { return { l: Math.max(a.l, b.l), t: Math.max(a.t, b.t), r: Math.min(a.r, b.r), b: Math.min(a.b, b.b) }; }
    // In-flow ::before/::after (dividers, bullets, badges) aren't in the DOM, so for the copy each
    // visible one becomes a real <span> with the same computed style, and the pseudo is hidden.
    // (Absolutely positioned ones are handled by pseudoRect below.) Returns the undo.
    function materializePseudos() {
      var made = [], hide = document.createElement("style");
      hide.textContent = "[data-hs-pb]::before{content:none!important}[data-hs-pa]::after{content:none!important}";
      function literal(c) {
        var m = /^"((?:[^"\\]|\\.)*)"$/.exec(c || "");
        return m ? m[1].replace(/\\([0-9a-fA-F]{1,6})\s?/g, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); }).replace(/\\(.)/g, "$1") : "";
      }
      var all = document.body ? document.body.querySelectorAll("*") : [];
      for (var i = 0; i < all.length && made.length < 400; i++) {
        var el = all[i];
        if (el instanceof SVGElement || /^(SCRIPT|STYLE|INPUT|SELECT|TEXTAREA|IMG|BR|IFRAME|CANVAS|VIDEO)$/.test(el.tagName)) continue;
        ["::before", "::after"].forEach(function (which) {
          var pcs = getComputedStyle(el, which);
          if (!pcs || pcs.content === "none" || pcs.content === "normal" || pcs.display === "none") return;
          if (pcs.position === "absolute" || pcs.position === "fixed") return;
          var text = literal(pcs.content);
          if (!hasBox(pcs) && !text.trim()) return;
          var sp = document.createElement("span");
          for (var k = 0; k < pcs.length; k++) { var prop = pcs[k]; if (prop !== "content") sp.style.setProperty(prop, pcs.getPropertyValue(prop)); }
          if (text) sp.textContent = text;
          if (which === "::before") { el.setAttribute("data-hs-pb", ""); el.insertBefore(sp, el.firstChild); }
          else { el.setAttribute("data-hs-pa", ""); el.appendChild(sp); }
          made.push(sp);
        });
      }
      if (made.length) document.head.appendChild(hide);
      void document.body.offsetHeight;
      return function () {
        made.forEach(function (sp) { sp.remove(); });
        Array.prototype.forEach.call(document.querySelectorAll("[data-hs-pb],[data-hs-pa]"), function (el) { el.removeAttribute("data-hs-pb"); el.removeAttribute("data-hs-pa"); });
        hide.remove();
      };
    }
    // Where an absolutely positioned ::before/::after box sits, from its insets against the element
    function pseudoRect(cs, pcs, r) {
      if (pcs.position !== "absolute" && pcs.position !== "fixed") return null;
      if (pcs.position === "absolute" && cs.position === "static") return null;   // positioned against an ancestor: skip
      function px(v) { return v === "auto" || v === "" ? null : parseFloat(v); }
      var bl = px(cs.borderLeftWidth) || 0, bt = px(cs.borderTopWidth) || 0;
      var br = px(cs.borderRightWidth) || 0, bb = px(cs.borderBottomWidth) || 0;
      var x0 = r.left + bl, y0 = r.top + bt, pw = r.width - bl - br, ph = r.height - bt - bb;
      var L = px(pcs.left), R = px(pcs.right), T = px(pcs.top), B = px(pcs.bottom);
      var extraW = pcs.boxSizing === "border-box" ? 0 : (px(pcs.paddingLeft) || 0) + (px(pcs.paddingRight) || 0) + (px(pcs.borderLeftWidth) || 0) + (px(pcs.borderRightWidth) || 0);
      var extraH = pcs.boxSizing === "border-box" ? 0 : (px(pcs.paddingTop) || 0) + (px(pcs.paddingBottom) || 0) + (px(pcs.borderTopWidth) || 0) + (px(pcs.borderBottomWidth) || 0);
      // computed width/height are the used size, so an explicit size wins over left+right / top+bottom, as in the browser
      var cw = px(pcs.width), ch = px(pcs.height);
      var w = cw > 0 ? cw + extraW : L !== null && R !== null ? pw - L - R : 0;
      var h = ch > 0 ? ch + extraH : T !== null && B !== null ? ph - T - B : 0;
      if (!(w > 0 && h > 0)) return null;
      var x = L !== null ? x0 + L : R !== null ? x0 + pw - R - w : x0;   // left wins over right, top over bottom
      var y = T !== null ? y0 + T : B !== null ? y0 + ph - B - h : y0;
      var m = /^matrix\(([^)]+)\)$/.exec(pcs.transform || "");
      if (m) {
        var mv = m[1].split(",").map(parseFloat);
        if (mv.length === 6 && mv[0] === 1 && mv[1] === 0 && mv[2] === 0 && mv[3] === 1) { x += mv[4]; y += mv[5]; }   // a plain move (e.g. a switch knob)
      }
      return { left: x, top: y, right: x + w, bottom: y + h };
    }
    function snap() {
      var vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight, nodes = [];
      // Each node gets an id (i) and its parent's id (p, -1 at the top), so the copy keeps the structure
      function push(n, r, clip, op) {
        if (nodes.length >= MAX) return -1;
        if (r.right <= clip.l || r.left >= clip.r || r.bottom <= clip.t || r.top >= clip.b) return -1;
        if (r.right - r.left <= 0 || r.bottom - r.top <= 0) return -1;   // zero-size: nothing to see
        n.x = r2(r.left); n.y = r2(r.top); n.w = r2(r.right - r.left); n.h = r2(r.bottom - r.top);
        var c = [clip.t - r.top, r.right - clip.r, r.bottom - clip.b, clip.l - r.left].map(function (v) { return Math.max(0, r2(v)); });
        if (c.some(function (v) { return v > 0; })) n.c = c;
        if (op < 1) n.o = r2(op);
        n.i = nodes.length;
        nodes.push(n);
        return n.i;
      }
      var view = { l: 0, t: 0, r: vw, b: vh };
      [document.documentElement, document.body].forEach(function (el) {
        var cs = getComputedStyle(el);
        if (hasBox(cs)) push({ t: "box", bg: 1, p: -1, s: pick(cs, ["background-color", "background-image", "background-size", "background-position", "background-repeat"]) },
          { left: 0, top: 0, right: vw, bottom: vh }, view, 1);
      });
      function textNode(node, clip, op, pid) {
        var txt = node.nodeValue;
        if (!txt || !/\S/.test(txt)) return;
        var cs = getComputedStyle(node.parentElement);
        if (cs.visibility === "hidden") return;
        var s = pick(cs, TEXT), range = document.createRange(), lines = [], line = null;
        // Underlines are drawn by an enclosing element (a link, say), not inherited: find it
        if (!s["text-decoration-line"] || s["text-decoration-line"] === "none") {
          for (var a = node.parentElement.parentElement, k = 0; a && a !== document.body && k < 6; a = a.parentElement, k++) {
            var acs = getComputedStyle(a);
            if (acs.textDecorationLine && acs.textDecorationLine !== "none") {
              s["text-decoration-line"] = acs.textDecorationLine;
              s["text-decoration-color"] = acs.textDecorationColor;
              s["text-decoration-style"] = acs.textDecorationStyle;
              s["text-decoration-thickness"] = acs.textDecorationThickness;
              s["text-underline-offset"] = acs.textUnderlineOffset;
              break;
            }
          }
        }
        for (var i = 0; i < txt.length; i++) {
          range.setStart(node, i); range.setEnd(node, i + 1);
          var rects = range.getClientRects();
          if (!rects.length) continue;
          var b = rects[0], ch = txt[i];
          if (/\s/.test(ch) && b.width === 0) continue;   // collapsed whitespace
          if (b.width === 0 && b.height === 0) continue;   // hidden (e.g. scaled to zero)
          if (/\s/.test(ch)) { if (line && Math.abs(b.top - line.top) <= 1) line.text += " "; continue; }   // spaces never set a line's edges
          if (!line || Math.abs(b.top - line.top) > 1) {
            line = { top: b.top, bottom: b.bottom, left: b.left, right: b.right, text: "" };
            lines.push(line);
          }
          line.text += ch;
          line.left = Math.min(line.left, b.left); line.right = Math.max(line.right, b.right);
          line.bottom = Math.max(line.bottom, b.bottom);
        }
        lines.forEach(function (L) {
          var t = L.text.replace(/ +/g, " ").replace(/^ | $/g, "");
          if (!t) return;
          push({ t: "text", v: t.slice(0, 2000), s: s, p: pid }, { left: L.left, top: L.top, right: L.right, bottom: L.bottom }, clip, op);
        });
      }
      function walk(el, clip, op, pid) {
        for (var ch = el.firstChild; ch; ch = ch.nextSibling) {
          if (nodes.length >= MAX) return;
          if (ch.nodeType === 3) { textNode(ch, clip, op, pid); continue; }
          if (ch.nodeType !== 1) continue;
          var tag = ch.tagName.toLowerCase();
          if (tag === "script" || tag === "style" || tag === "template" || tag === "head") continue;
          var cs = getComputedStyle(ch);
          if (cs.display === "none") continue;
          var o = op * parseFloat(cs.opacity || "1");
          if (o <= 0) continue;
          if (/^matrix\(0, 0, 0, 0,/.test(cs.transform)) continue;   // scaled to nothing
          var r = ch.getBoundingClientRect();
          var shown = cs.visibility !== "hidden";
          if (tag === "input") {
            if (!shown) continue;
            var type = (ch.type || "text").toLowerCase();
            if ((type === "checkbox" || type === "radio") && /none/.test(cs.appearance || cs.webkitAppearance || "")) {
              // styled with appearance:none: it draws only its own box (custom visuals sit beside it)
              push({ t: "box", s: pick(cs, BOX), p: pid }, r, clip, o);
            } else if (type === "checkbox" || type === "radio") {
              push({ t: "check", k: type, on: !!ch.checked, s: { "accent-color": cs.accentColor }, p: pid }, r, clip, o);
            } else {
              var fs = pick(cs, BOX); pick(cs, TEXT, fs); pick(cs, FIELD, fs);
              var pc = "";
              try {
                var pcs = getComputedStyle(ch, "::placeholder"), po = parseFloat(pcs.opacity);
                pc = pcs.color;
                var pm = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/.exec(pc);
                if (pm && isFinite(po) && po < 1) pc = "rgba(" + pm[1] + ", " + pm[2] + ", " + pm[3] + ", " + (Math.round((pm[4] === undefined ? 1 : +pm[4]) * po * 1000) / 1000) + ")";
              } catch (e) {}
              push({ t: "field", v: String(ch.value || "").slice(0, 500), ph: String(ch.placeholder || "").slice(0, 200), pc: pc, s: fs, p: pid }, r, clip, o);
            }
            continue;
          }
          if (tag === "select") {
            if (!shown) continue;
            var sk = hasBox(cs) ? push({ t: "box", s: pick(cs, BOX), p: pid }, r, clip, o) : -1;
            var opt = ch.options && ch.options[ch.selectedIndex];
            var label = opt ? String(opt.text || "").trim() : "";
            if (label) {
              var ts = pick(cs, TEXT), fsz = parseFloat(cs.fontSize) || 16;
              var padL = (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.paddingLeft) || 0);
              var padR = (parseFloat(cs.borderRightWidth) || 0) + (parseFloat(cs.paddingRight) || 0);
              var tw = label.length * fsz * 0.6;
              try { var cx = document.createElement("canvas").getContext("2d"); cx.font = cs.font; tw = cx.measureText(label).width; } catch (e) {}
              var lh = Math.round(fsz * 1.4), tx = r.left + padL;
              var tr = { left: tx, top: r.top + (r.height - lh) / 2, right: Math.min(tx + tw + 1, r.right - padR), bottom: r.top + (r.height + lh) / 2 };
              if (tr.right > tr.left) push({ t: "text", v: label.slice(0, 500), s: ts, p: sk >= 0 ? sk : pid }, tr, clip, o);
            }
            continue;
          }
          if (tag === "img") {
            if (shown && (ch.currentSrc || ch.src)) {
              var is = pick(cs, BOX); pick(cs, IMG, is);
              push({ t: "img", src: ch.currentSrc || ch.src, s: is, p: pid }, r, clip, o);
            }
            continue;
          }
          if (tag === "svg") {
            if (shown && r.width > 0 && r.height > 0) {
              var mk = null;
              try { mk = svgMarkup(ch, r); } catch (e) { mk = null; }
              if (mk) push({ t: "svg", v: mk, p: pid }, r, clip, o);
            }
            continue;
          }
          if (tag === "canvas" || tag === "iframe" || tag === "video") continue;
          var my = pid;
          // ov: it hides overflow, so its (rounded) shape clips what's inside it
          // a design-system component (tagged by boardTagger) keeps its own node, so the copy can make it an instance
          var hc = ch.getAttribute("data-hs-component");
          if (shown && (hasBox(cs) || hc)) {
            var bx = { t: "box", s: hasBox(cs) ? pick(cs, BOX) : {}, p: pid, ov: cs.overflowX !== "visible" || cs.overflowY !== "visible" ? 1 : undefined };
            if (hc) { bx.hc = hc; bx.hp = ch.getAttribute("data-hs-props") || ""; }
            var k = push(bx, r, clip, o); if (k >= 0) my = k;
          }
          var inner = clip;
          if (cs.overflowX !== "visible" || cs.overflowY !== "visible") {
            inner = inter(clip, {
              l: r.left + parseFloat(cs.borderLeftWidth), t: r.top + parseFloat(cs.borderTopWidth),
              r: r.right - parseFloat(cs.borderRightWidth), b: r.bottom - parseFloat(cs.borderBottomWidth)
            });
          }
          // ::before paints under the children, ::after over them (e.g. a tag's outline ring)
          var pseudo = function (which) {
            if (!shown) return;
            var pcs = getComputedStyle(ch, which);
            if (!pcs || pcs.content === "none" || pcs.content === "normal" || pcs.display === "none" || !hasBox(pcs)) return;
            var pr = pseudoRect(cs, pcs, r);
            var po = o * parseFloat(pcs.opacity || "1");
            if (pr && po > 0) push({ t: "box", s: pick(pcs, BOX), p: my }, pr, inner, po);
          };
          pseudo("::before");
          if (inner.r > inner.l && inner.b > inner.t) walk(ch, inner, o, my);
          pseudo("::after");
        }
      }
      walk(document.body, view, 1, -1);
      var fonts = [];
      try { fonts = usedFonts(nodes); } catch (e) { fonts = []; }
      return { w: vw, h: vh, nodes: nodes, fonts: fonts };
    }
    window.addEventListener("message", function (e) {
      // "snapshot2": the current protocol. Boards that carry an older copy of this script only answer
      // "snapshot", so the canvas's own (newer) copy, which it injects into every board, answers.
      if (e.source !== parent || !e.data || e.data.sketchpad !== "snapshot2") return;
      var data = null;
      // Jump any running CSS transitions to their end state so the copy shows final values
      var freeze = document.createElement("style");
      freeze.textContent = "*, *::before, *::after { transition: none !important; }";
      document.head.appendChild(freeze);
      void document.body.offsetHeight;
      var unpseudo = null;
      try { unpseudo = materializePseudos(); } catch (err) { unpseudo = null; }
      try { data = snap(); } catch (err) { data = null; }
      if (unpseudo) unpseudo();
      freeze.remove();
      parent.postMessage({ sketchpad: "snapshot-result", req: e.data.req, data: data }, "*");
    });
  }

  // An artboard: a sandboxed iframe running its own React 18 and its own CSS.
  function boardDoc(title) {
    var safeTitle = JSON.stringify(String(title || "Code layer")).replace(/</g, "\\u003c");
    return [
      '<!doctype html><html lang="en"><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<style>',
      '  * { box-sizing: border-box; }',
      '  html, body { margin: 0; height: 100%; }',
      '  body { font: 14px/1.45 ui-rounded, "SF Pro Rounded", system-ui, -apple-system, "Segoe UI", sans-serif; color: #17223B; background: linear-gradient(160deg, #F4F7FF 0%, #EAF4F1 100%); }',
      '  .app { height: 100%; display: flex; flex-direction: column; gap: 14px; padding: 20px; overflow: auto; }',
      '  .top { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }',
      '  h1 { margin: 0; font-size: 20px; letter-spacing: -0.01em; }',
      '  .tag { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #3657C9; background: #DFE6FF; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }',
      '  .card { background: #FFFFFF; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 2px rgba(23,34,59,.06), 0 6px 18px rgba(23,34,59,.06); }',
      '  .meter { height: 8px; border-radius: 99px; background: #E6EBF5; overflow: hidden; margin-top: 8px; }',
      '  .meter span { display: block; height: 100%; background: #3657C9; transition: width .25s ease; }',
      '  .muted { color: #5B6680; font-size: 13px; }',
      '  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }',
      '  li label { display: flex; align-items: center; gap: 10px; padding: 6px 4px; border-radius: 8px; cursor: pointer; }',
      '  li label:hover { background: #F2F5FC; }',
      '  li.done span { color: #8A93A8; text-decoration: line-through; }',
      '  input[type=checkbox] { width: 16px; height: 16px; accent-color: #3657C9; }',
      '  form { display: flex; gap: 8px; margin-top: 10px; }',
      '  input[type=text] { flex: 1; min-width: 0; font: inherit; padding: 8px 10px; border: 1px solid #D5DCEA; border-radius: 9px; background: #FBFCFF; }',
      '  button { font: inherit; font-weight: 600; padding: 8px 14px; border: 0; border-radius: 9px; background: #3657C9; color: #FFFFFF; cursor: pointer; }',
      '  button.ghost { background: #E6EBF5; color: #17223B; }',
      '  .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }',
      '  .big { font-size: 28px; font-weight: 700; font-variant-numeric: tabular-nums; }',
      '</style></head><body><div id="root"></div>',
      '<script>',
      '(function () {',
      '  var TITLE = ' + safeTitle + ';',
      '  var items = [{ text: "Sketch the layout", done: true }, { text: "Pick a color palette", done: false }, { text: "Share for feedback", done: false }], n = 0;',
      '  function el(tag, attrs, kids) { var e = document.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { if (k === "on") Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); }); else if (k === "text") e.textContent = attrs.text; else e.setAttribute(k, attrs[k]); }); (kids || []).forEach(function (c) { if (c) e.appendChild(c); }); return e; }',
      '  function render() {',
      '    var done = items.filter(function (i) { return i.done; }).length, input;',
      '    var root = document.getElementById("root"); root.textContent = "";',
      '    root.appendChild(el("div", { class: "app" }, [',
      '      el("div", { class: "top" }, [el("h1", { text: TITLE }), el("span", { class: "tag", text: "Sample" })]),',
      '      el("div", { class: "card row" }, [',
      '        el("div", {}, [el("div", { class: "muted", text: "Counter" }), el("div", { class: "big", text: String(n) })]),',
      '        el("div", { class: "row", style: "gap: 8px" }, [',
      '          el("button", { type: "button", class: "ghost", "aria-label": "Decrease", text: "\\u2212", on: { click: function () { n--; render(); } } }),',
      '          el("button", { type: "button", "aria-label": "Increase", text: "+", on: { click: function () { n++; render(); } } })])]),',
      '      el("div", { class: "card" }, [',
      '        el("div", { class: "row" }, [el("strong", { text: "Checklist" }), el("span", { class: "muted", text: done + " of " + items.length + " done" })]),',
      '        el("div", { class: "meter", "aria-hidden": "true" }, [el("span", { style: "width: " + (items.length ? done / items.length * 100 : 0) + "%" })]),',
      '        el("ul", { style: "margin-top: 10px" }, items.map(function (i) {',
      '          return el("li", { class: i.done ? "done" : "" }, [el("label", {}, [el("input", { type: "checkbox", on: { change: function () { i.done = !i.done; render(); } } }), el("span", { text: i.text })])]);',
      '        })),',
      '        el("form", { on: { submit: function (e) { e.preventDefault(); var t = input.value.trim(); if (!t) return; items.push({ text: t, done: false }); render(); } } }, [',
      '          input = el("input", { type: "text", placeholder: "Add a task", "aria-label": "New task" }),',
      '          el("button", { type: "submit", text: "Add" })])])]));',
      '    root.querySelectorAll("li input").forEach(function (c, k) { c.checked = items[k].done; });',
      '  }',
      '  document.addEventListener("keydown", function (e) { if (e.key === "Escape") parent.postMessage({ sketchpad: "escape" }, "*"); });',
      '  (' + snapshotAgent.toString() + ')();',
      '  (' + boardFreezer.toString() + ')();',
      '  render();',
      '})();',
      '<\/script></body></html>'
    ].join("\n");
  }
  var COPY_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"></rect><path d="M10.5 3.5v-.5a1 1 0 0 0-1-1H3.5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5"></path></svg>';
  var BOARD_PAGE = /^boards\/[a-z0-9-]+\.html$/;
  // Board pages don't need to carry Hyspace's snapshot script (used by "Copy into an editable
  // frame") or the Escape relay: the canvas adds its current copy to every same-origin board.
  // Runs inside a board page: holds its motion (CSS and web animations, requestAnimationFrame
  // loops, timers, media) until the board is played, and again after it stops. The canvas adds it
  // as the page's document starts, so timers the page sets up are caught too.
  function boardFreezer() {
    if (window.__hyspacePlay) return;
    var paused = false, queue = [], held = [], timer = null, heldTimeouts = [];
    var sT = window.setTimeout.bind(window), sI = window.setInterval.bind(window), cI = window.clearInterval.bind(window);
    // a timeout that comes due while held runs on play; an interval just skips its ticks
    window.setTimeout = function (fn, ms) {
      if (typeof fn !== "function") return sT.apply(null, arguments);
      var args = Array.prototype.slice.call(arguments, 2);
      return sT(function () { if (paused) heldTimeouts.push(function () { fn.apply(window, args); }); else fn.apply(window, args); }, ms);
    };
    window.setInterval = function (fn, ms) {
      if (typeof fn !== "function") return sI.apply(null, arguments);
      var args = Array.prototype.slice.call(arguments, 2);
      return sI(function () { if (!paused) fn.apply(window, args); }, ms);
    };
    // the canvas adds this again to the next page this frame loads (moving a frame reloads it)
    var host = null;
    try { host = window.frameElement; } catch (e) {}
    window.addEventListener("pagehide", function () { try { if (host && host.__rearm) host.__rearm(); } catch (e) {} });
    // One-off animations (fade-ins, slide-ins) jump to their end so nothing is left half-shown;
    // looping ones pause where they are. Checked again while frozen, for things that mount later.
    function settle() {
      try {
        document.getAnimations().forEach(function (a) {
          if (a.playState !== "running") return;
          var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
          if (t && isFinite(t.endTime)) { try { a.finish(); return; } catch (e) {} }
          a.pause(); held.push(a);
        });
      } catch (e) {}
    }
    var raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window);
    window.requestAnimationFrame = function (cb) { if (!paused) return raf(cb); queue.push(cb); return -queue.length; };
    window.cancelAnimationFrame = function (id) { if (id < 0) queue[-id - 1] = null; else caf(id); };
    function set(on) {
      if (paused === !on) return;
      paused = !on;
      if (paused) {
        held = [];
        settle();
        timer = sI(settle, 250);
        Array.prototype.forEach.call(document.querySelectorAll("video, audio"), function (m) { if (!m.paused) { m.pause(); m.__hyspaceHeld = true; } });
      } else {
        cI(timer); timer = null;
        held.forEach(function (a) { try { a.play(); } catch (e) {} }); held = [];
        Array.prototype.forEach.call(document.querySelectorAll("video, audio"), function (m) { if (m.__hyspaceHeld) { m.__hyspaceHeld = false; try { m.play(); } catch (e) {} } });
        var q = queue; queue = []; q.forEach(function (cb) { if (cb) raf(cb); });
        var t = heldTimeouts; heldTimeouts = []; t.forEach(function (f) { try { f(); } catch (e) { sT(function () { throw e; }); } });
      }
    }
    window.__hyspacePlay = set;
    window.addEventListener("message", function (e) { if (e.source === parent && e.data && e.data.sketchpad === "play") set(!!e.data.on); });
  }
  // Add the freezer to a board page as soon as its document exists, before the page's own scripts
  // run, so it holds the timers they start (added at load, it would be too late for those)
  // Runs inside a code layer at document start: wraps each component of the page's design system
  // (window.Workbench) so the element it draws carries its name and simple props
  // (data-hs-component, data-hs-props). A copy to editable layers turns those into instances.
  function boardTagger() {
    if (window.__hsTagger) return;
    window.__hsTagger = true;
    var FWD = Symbol.for("react.forward_ref"), MEMO = Symbol.for("react.memo");
    function simple(p) {
      var o = {}, n = 0;
      Object.keys(p || {}).forEach(function (k) {
        var v = p[k];
        if (k === "children" || n >= 24) return;
        if ((typeof v === "string" && v.length <= 120) || typeof v === "number" || typeof v === "boolean") { o[k] = v; n++; }
      });
      return o;
    }
    function tag(node, name, props) {
      if (!node || node.nodeType !== 1) return;
      node.setAttribute("data-hs-component", name);
      try { node.setAttribute("data-hs-props", JSON.stringify(simple(props))); } catch (e) {}
    }
    function wrapOne(R, name, C) {
      var canRef = C.$$typeof === FWD || (C.$$typeof === MEMO && C.type && C.type.$$typeof === FWD) || !!(C.prototype && C.prototype.isReactComponent);
      function Marker(props) {
        R.Component.call(this, props);
        var self = this;
        this.setRef = function (n) {
          self.node = n;
          var r = self.props.fref;
          if (typeof r === "function") r(n); else if (r && typeof r === "object") r.current = n;
        };
      }
      Marker.prototype = Object.create(R.Component.prototype);
      Marker.prototype.constructor = Marker;
      Marker.prototype.render = function () {
        var p = Object.assign({}, this.props.p);
        if (canRef) p.ref = this.setRef;
        return R.createElement(C, p);
      };
      Marker.prototype.componentDidMount = Marker.prototype.componentDidUpdate = function () {
        var n = this.node && this.node.nodeType === 1 ? this.node : null, D = window.ReactDOM;
        if (!n && D && D.findDOMNode) {
          var ce = console.error; console.error = function () {};
          try { n = D.findDOMNode(this); } catch (e) {}
          console.error = ce;
        }
        tag(n, name, this.props.p);
      };
      var W = R.forwardRef(function (props, ref) { return R.createElement(Marker, { p: props, fref: ref }); });
      W.displayName = name;
      Object.keys(C).forEach(function (k) { if (!(k in W)) try { W[k] = C[k]; } catch (e) {} });   // sub-components (Menu.Item ...)
      return W;
    }
    function wrapAll(ns) {
      var R = window.React;
      if (!ns || typeof ns !== "object" || !R || !R.Component || !R.forwardRef || ns.__hsWrapped) return ns;
      var out = {};
      Object.keys(ns).forEach(function (name) {
        var C = ns[name];
        var isComp = /^[A-Z]/.test(name) && C && (typeof C === "function" ? !!(C.prototype && C.prototype.isReactComponent) || !/^class\b/.test(Function.prototype.toString.call(C)) : C.$$typeof === FWD || C.$$typeof === MEMO);
        try { out[name] = isComp ? wrapOne(R, name, C) : C; } catch (e) { out[name] = C; }
      });
      Object.defineProperty(out, "__hsWrapped", { value: true });
      return out;
    }
    try {
      var real = window.Workbench;
      if (real) real = wrapAll(real);
      Object.defineProperty(window, "Workbench", { configurable: true, enumerable: true,
        get: function () { return real; }, set: function (v) { real = wrapAll(v); } });
    } catch (e) {}
  }
  function armFreezer(el, frame) {
    clearInterval(frame.__arm);
    var tries = 0;
    frame.__arm = setInterval(function () {
      if (++tries > 2500) { clearInterval(frame.__arm); return; }   // ~10 s
      try {
        var doc = frame.contentDocument, win = frame.contentWindow;
        if (!doc || !win || doc.URL === "about:blank" || !doc.documentElement || doc === frame.__armed) return;   // not the new page yet
        clearInterval(frame.__arm);
        frame.__armed = doc;
        if (win.__hyspacePlay) return;
        var sc = doc.createElement("script");
        sc.textContent = "(" + boardFreezer.toString() + ")();\n(" + boardTagger.toString() + ")();";
        doc.documentElement.appendChild(sc);
        if (win.__hyspacePlay) win.__hyspacePlay(liveBoard === el);
      } catch (e) { clearInterval(frame.__arm); }
    }, 4);
  }
  function playBoard(el, on) {
    var f = el && el.querySelector("iframe");
    if (!f) return;
    try {
      var doc = f.contentDocument, win = f.contentWindow;
      if (doc && win) {
        if (!win.__hyspacePlay) { var sc = doc.createElement("script"); sc.textContent = "(" + boardFreezer.toString() + ")();"; (doc.head || doc.documentElement).appendChild(sc); }
        if (win.__hyspacePlay) { win.__hyspacePlay(on); return; }
      }
    } catch (e) {}
    try { f.contentWindow.postMessage({ sketchpad: "play", on: on }, "*"); } catch (e) {}   // sandboxed sample boards
  }
  function injectBoardAgent(frame) {
    try {
      var doc = frame.contentDocument, win = frame.contentWindow;
      if (!doc || !win || win.__hyspaceAgent) return;
      win.__hyspaceAgent = true;
      var sc = doc.createElement("script");
      sc.textContent = "(" + snapshotAgent.toString() + ")();\n" +
        "document.addEventListener('keydown', function (e) { if (e.key === 'Escape') parent.postMessage({ sketchpad: 'escape' }, '*'); });";
      (doc.head || doc.documentElement).appendChild(sc);
    } catch (e) {}
  }   // artboard pages published with Hyspace
  function makeBoard(data) {
    var el = document.createElement("div");
    el.className = "board react";
    el._isBoard = true;
    var label = document.createElement("div");
    label.className = "board-label";
    el.appendChild(label);
    // Its tools: copy to editable layers, full-window preview, play/stop (the same as the double-click)
    var tools = document.createElement("div");
    tools.className = "board-tools";
    function toolBtn(cls, label, svg, run) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "board-btn " + cls; b.title = label; b.setAttribute("aria-label", label);
      b.innerHTML = svg;
      b.addEventListener("click", function (e) { e.stopPropagation(); run(b); });
      tools.appendChild(b);
      return b;
    }
    toolBtn("board-copy", "Copy to editable layers", COPY_ICON, function (b) { copyBoard(el, b); });
    toolBtn("board-expand", "Preview full window", '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"></path></svg>', function () { previewBoard(el); });
    var playBtn = toolBtn("board-play", "Play the prototype",
      '<svg class="ic-play" viewBox="0 0 16 16" aria-hidden="true"><path class="fill" d="M5 3.2v9.6a.5.5 0 0 0 .77.42l7.4-4.8a.5.5 0 0 0 0-.84l-7.4-4.8A.5.5 0 0 0 5 3.2z"></path></svg>' +
      '<svg class="ic-stop" viewBox="0 0 16 16" aria-hidden="true"><rect class="fill" x="4" y="4" width="8" height="8" rx="1.2"></rect></svg>',
      function () { setLive(liveBoard === el ? null : el); });
    el._playBtn = playBtn;
    el.appendChild(tools);
    var frame = document.createElement("iframe");
    frame.setAttribute("tabindex", "-1");
    frame.title = data.title || "Code layer";
    if (typeof data.src === "string" && BOARD_PAGE.test(data.src)) {
      // A page published alongside Hyspace (boards/*.html). Same-origin so it can
      // load its own fonts and assets; only pages under boards/ are allowed.
      frame.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin");
      frame.addEventListener("load", function () { injectBoardAgent(frame); });
      frame.__rearm = function () { armFreezer(el, frame); };
      frame.src = data.src;
      armFreezer(el, frame);
    } else {
      frame.setAttribute("sandbox", "allow-scripts allow-forms");
      frame.srcdoc = boardDoc(data.title);
    }
    frame.addEventListener("load", function () { playBoard(el, liveBoard === el); });
    el.appendChild(frame);
    applyData(el, data);
    return el;
  }

  // ---------- copied frames: static HTML, every element absolutely positioned ----------
  var FRAME_PROPS = {};
  ["background-color", "background-image", "background-size", "background-position", "background-repeat",
   "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
   "border-top-style", "border-right-style", "border-bottom-style", "border-left-style",
   "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
   "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
   "box-shadow", "color", "font-family", "font-size", "font-weight", "font-style", "font-stretch",
   "font-variant-numeric", "font-feature-settings", "letter-spacing", "word-spacing", "text-transform",
   "text-decoration-line", "text-decoration-color", "text-decoration-style", "text-decoration-thickness",
   "text-shadow", "-webkit-font-smoothing", "text-underline-offset", "padding-top", "padding-right", "padding-bottom", "padding-left",
   "text-align", "accent-color", "object-fit", "object-position"].forEach(function (p) { FRAME_PROPS[p] = true; });
  // Saved frames are shared data: only known properties, no urls or rule-breaking characters
  function safeValue(v) { return typeof v === "string" && v.length < 600 && !/url\(|expression|javascript:|@import|[<>{};\\]/i.test(v); }
  // Rectangles, ellipses and frames can carry exact CSS for their look (data.style), so a copied
  // element keeps its gradients, per-side borders, per-corner radii and layered shadows.
  var SIDES = ["top", "right", "bottom", "left"], CORNERS = ["top-left", "top-right", "bottom-right", "bottom-left"];
  var BORDER_KEYS = [], RADIUS_KEYS = CORNERS.map(function (c) { return "border-" + c + "-radius"; });
  SIDES.forEach(function (sd) { ["width", "style", "color"].forEach(function (p) { BORDER_KEYS.push("border-" + sd + "-" + p); }); });
  var BG_KEYS = ["background-color", "background-image", "background-size", "background-position", "background-repeat"];
  var BOX_STYLE = {};
  BG_KEYS.concat(BORDER_KEYS, RADIUS_KEYS, ["box-shadow"]).forEach(function (k) { BOX_STYLE[k] = true; });
  function boxStyleOf(data) {
    var src = data && data.style, out = {};
    if (!src || typeof src !== "object") return out;
    Object.keys(src).forEach(function (k) { if (BOX_STYLE[k] && safeValue(src[k])) out[k] = src[k]; });
    if (typeof src["clip-path"] === "string" && /^inset\((\s*\d+(\.\d+)?px){4}\s*\)$/.test(src["clip-path"])) out["clip-path"] = src["clip-path"];
    return out;
  }
  // The style without some keys: what an edit to a plain control leaves (null when nothing is left)
  function styleWithout(data, keys) {
    var st = boxStyleOf(data);
    keys.forEach(function (k) { delete st[k]; });
    return Object.keys(st).length ? st : null;
  }
  function stylePx(st, k) { var v = parseFloat(st[k]); return isFinite(v) ? v : 0; }
  // One value shared by every key, or undefined when they differ (shown as Mixed)
  function sameOf(st, keys, read) {
    var first = read(st, keys[0]);
    for (var i = 1; i < keys.length; i++) if (read(st, keys[i]) !== first) return undefined;
    return first;
  }
  function hasBorders(st) { return SIDES.some(function (sd) { return stylePx(st, "border-" + sd + "-width") > 0 && st["border-" + sd + "-style"] && st["border-" + sd + "-style"] !== "none"; }); }

  // Images and fonts in copies may only point at this artifact's own files under lib/, boards/ or ds/ (or be image data)
  var SAFE_ASSET = /^(?:(?:lib|boards|ds)\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*\.(?:svg|png|jpe?g|gif|webp|avif|woff2?|ttf|otf)|\/_blob\/[A-Za-z0-9_-]{32})$/;
  var SAFE_IMG_DATA = /^data:image\/(?:png|jpe?g|gif|webp|svg\+xml)[;,]/i;
  function safeAsset(u) { return typeof u === "string" && (SAFE_ASSET.test(u) || (SAFE_IMG_DATA.test(u) && u.length <= 150000)); }
  // Turn an absolute URL from an artboard into a path inside this artifact, or null
  function localPath(u) {
    if (typeof u !== "string") return null;
    if (SAFE_IMG_DATA.test(u)) return u.length <= 150000 ? u : null;
    try {
      var url = new URL(u, location.href);
      if (url.origin !== location.origin) return null;
      var p = url.pathname, base = new URL(".", location.href).pathname;
      if (p.indexOf(base) === 0 && SAFE_ASSET.test(p.slice(base.length))) return p.slice(base.length);
      if (SAFE_ASSET.test(p)) return p;
    } catch (e) {}
    return null;
  }
  var URL_RE = /url\(\s*["']?([^"')]+)["']?\s*\)/g;
  function rewriteBg(v) {
    var ok = true;
    var out = v.replace(URL_RE, function (_, u) { var p = localPath(u); if (!p) ok = false; return 'url("' + p + '")'; });
    return ok ? out : null;
  }
  function safeStyle(k, v) {
    if (k !== "background-image") return safeValue(v);
    if (typeof v !== "string" || v.length > 160000 || /[<>{};\\]|expression|javascript:|@import/i.test(v)) return false;
    var ok = true;
    v.replace(URL_RE, function (_, u) { if (!safeAsset(u)) ok = false; return ""; });
    return ok;
  }
  // Fonts a copy uses (e.g. GCentra), loaded into Hyspace once each
  var loadedFonts = {};
  // Google Fonts stylesheets (Roboto, Material Symbols…) are allowed by exact host and a plain query
  var GFONTS_CSS = /^https:\/\/fonts\.googleapis\.com\/css2?\?[A-Za-z0-9_&=:;,.@+%-]{1,1500}$/;
  function registerFonts(list) {
    if (!Array.isArray(list) || typeof FontFace !== "function") return;
    list.slice(0, 40).forEach(function (f) {
      if (f && typeof f.css === "string") {
        if (!GFONTS_CSS.test(f.css) || loadedFonts[f.css]) return;
        loadedFonts[f.css] = true;
        var link = document.createElement("link");
        link.rel = "stylesheet"; link.href = f.css;
        document.head.appendChild(link);
        return;
      }
      if (!f || typeof f.family !== "string" || !/^[A-Za-z0-9 _-]{1,60}$/.test(f.family)) return;
      var srcs = (Array.isArray(f.src) ? f.src : []).filter(function (s) { return s && SAFE_ASSET.test(s.url || ""); });
      if (!srcs.length) return;
      var weight = typeof f.weight === "string" && /^[\w ]{1,20}$/.test(f.weight) ? f.weight : "normal";
      var style = /^(normal|italic|oblique)$/.test(f.style) ? f.style : "normal";
      var key = f.family + "|" + weight + "|" + style + "|" + srcs[0].url;
      if (loadedFonts[key]) return;
      loadedFonts[key] = true;
      var src = srcs.map(function (s) {
        return 'url("' + s.url + '")' + (/^[\w-]{1,20}$/.test(s.format || "") ? ' format("' + s.format + '")' : "");
      }).join(", ");
      try {
        var face = new FontFace(f.family, src, { weight: weight, style: style, display: "swap" });
        document.fonts.add(face);
        face.load().catch(function () {});
      } catch (e) {}
    });
  }
  // Clean a fresh snapshot before it's saved: images and fonts become artifact paths
  function cleanSnapshot(snap) {
    var nodes = snap.nodes.slice(0, 2500).map(function (n) {
      if (!n || typeof n !== "object") return null;
      if (n.t === "img") { var p = localPath(n.src); if (!p) return null; n.src = p; }
      if (n.s && typeof n.s["background-image"] === "string" && n.s["background-image"] !== "none") {
        var bg = rewriteBg(n.s["background-image"]);
        if (bg) n.s["background-image"] = bg; else delete n.s["background-image"];
      }
      return n;
    }).filter(Boolean);
    var fonts = (Array.isArray(snap.fonts) ? snap.fonts : []).map(function (f) {
      if (f && typeof f.css === "string") return GFONTS_CSS.test(f.css) ? { css: f.css } : null;
      var src = (Array.isArray(f.src) ? f.src : []).map(function (s) { return { url: localPath(s.url), format: s.format || "" }; })
        .filter(function (s) { return s.url && !/^data:/.test(s.url); });
      return src.length ? { family: f.family, weight: f.weight, style: f.style, src: src } : null;
    }).filter(Boolean);
    return { nodes: nodes, fonts: fonts };
  }
  // ---------- text: typed in place; stored as a loose frame holding one text element ----------
  var editingText = null;   // { frame, nid, isNew, before }
  var TEXT_FONT = '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif';
  // Google Fonts: every family, most popular first (from fonts.google.com's catalog, 2026-11). Text
  // set in one loads it from Google Fonts when it's drawn, all of the family's weights and italics.
  var GOOGLE_FONTS = "Roboto|Open Sans|Google Sans|Inter|Montserrat|Poppins|Noto Sans JP|Lato|Arimo|Roboto Condensed|Roboto Mono|Oswald|DM Sans|Noto Sans|Playfair Display|Nunito Sans|Raleway|Nunito|Kanit|Manrope|Roboto Slab|Outfit|Rubik|Plus Jakarta Sans|Figtree|Lora|Archivo|Archivo Black|Noto Sans KR|Ubuntu|Merriweather|Work Sans|Bebas Neue|JetBrains Mono|Jost|Noto Sans TC|Barlow|Prompt|Mulish|Saira|Black Ops One|IBM Plex Sans|Cormorant Garamond|Quicksand|PT Sans|Bricolage Grotesque|Share Tech|Source Sans 3|Smooch Sans|Space Grotesk|Instrument Serif|Karla|Barlow Condensed|Anton|Fira Sans|Titillium Web|Noto Serif|Heebo|Libre Baskerville|PT Serif|Fraunces|Inter Tight|IBM Plex Mono|EB Garamond|Noto Sans SC|Changa One|Libre Franklin|Noto Color Emoji|Assistant|Cairo|Public Sans|Google Sans Flex|Noto Serif JP|Josefin Sans|Dancing Script|Inconsolata|Geist|Hind Siliguri|Sora|Fjalla One|Source Code Pro|Schibsted Grotesk|Caveat|Lobster Two|Newsreader|Instrument Sans|Urbanist|Cabin|DM Serif Display|Lexend|Bitter|Alfa Slab One|Fredoka|Dosis|Roboto Flex|Source Serif 4|M PLUS Rounded 1c|Mukta|Red Hat Display|Noto Sans Khmer|Cinzel|Nanum Gothic|Bodoni Moda|Zeyada|Exo 2|Rajdhani|Noto Sans Telugu|Geist Mono|Onest|Ramabhadra|Hind|Tajawal|Anek Telugu|M PLUS 1p|Barlow Semi Condensed|Pacifico|Orbitron|Hanken Grotesk|Epilogue|Merriweather Sans|Slabo 27px|Oxygen|Crimson Text|Noto Sans Arabic|Overpass|Arvo|Lobster|Zen Kaku Gothic New|Chakra Petch|DM Mono|Teko|Be Vietnam Pro|Noto Sans Thai|Bungee|Cormorant|Space Mono|Baloo 2|Saira Condensed|Roboto Serif|Comfortaa|PT Sans Narrow|League Spartan|Maven Pro|Archivo Narrow|Albert Sans|Abel|Questrial|IBM Plex Sans Arabic|Unbounded|Marcellus|Domine|Almarai|Asap|Lilita One|Shadows Into Light|Faustina|Great Vibes|Spectral|Zilla Slab|Play|Frank Ruhl Libre|Quantico|Abril Fatface|Lexend Deca|Geologica|Sofia Sans|Noto Serif SC|ABeeZee|Exo|Nanum Gothic Coding|Noto Serif TC|Varela Round|Syne|Zen Maru Gothic|Permanent Marker|Noto Serif KR|IBM Plex Serif|Amiri|Gravitas One|Nanum Myeongjo|Vollkorn|Noto Sans Tamil|Baskervville|Patrick Hand|News Cycle|Satisfy|Playfair|Noto Naskh Arabic|M PLUS 1|Kalam|LINE Seed JP|Hammersmith One|Red Hat Text|Noto Kufi Arabic|Sarabun|Shippori Mincho|Literata|Chivo|Indie Flower|Noto Sans Devanagari|Crimson Pro|Righteous|Crete Round|Alegreya Sans|Hind Madurai|DM Serif Text|Press Start 2P|Luckiest Guy|Atkinson Hyperlegible|Montserrat Alternates|Courier Prime|Fira Sans Condensed|Tenor Sans|Rethink Sans|Readex Pro|Comic Neue|Lexend Giga|Cardo|Gothic A1|Noto Sans Display|Patua One|Prata|League Gothic|Asap Condensed|Libre Caslon Text|Google Sans Code|Russo One|Special Elite|Noto Nastaliq Urdu|Bangers|Catamaran|Alata|Alexandria|Encode Sans|Amatic SC|Alegreya|Tinos|Antonio|Viga|Bree Serif|Acme|Aleo|Londrina Solid|Yellowtail|Rowdies|Sanchez|Golos Text|Saira Extra Condensed|Yanone Kaffeesatz|Signika|BIZ UDPGothic|Changa|Cantarell|Sawarabi Mincho|Noto Sans Bengali|Pinyon Script|Old Standard TT|Dela Gothic One|Khand|Zen Old Mincho|Oleo Script|Allura|Kumbh Sans|Noto Sans Mono|Share Tech Mono|Commissioner|Fira Code|Libre Barcode 39|Gruppo|IBM Plex Sans Condensed|Sawarabi Gothic|Kaushan Script|Passion One|Vazirmatn|VT323|Courgette|Francois One|Titan One|Noticia Text|Sacramento|Advent Pro|Rubik Mono One|STIX Two Text|Sen|Paytone One|Yantramanav|Josefin Slab|Gilda Display|Oxanium|Gabarito|Unna|Noto Sans Hebrew|Fugaz One|Averia Serif Libre|Sofia Sans Condensed|Quattrocento|Rokkitt|Philosopher|Antic Slab|Encode Sans Condensed|Playfair Display SC|Host Grotesk|IBM Plex Sans Thai|Martel|PT Sans Caption|Rammetto One|Chelsea Market|Kosugi Maru|Forum|Biryani|Delius|Cinzel Decorative|Bai Jamjuree|Quattrocento Sans|Neuton|Playball|Tangerine|Gloria Hallelujah|Nanum Pen Script|Black Han Sans|Noto Sans HK|El Messiri|Cormorant Infant|Amaranth|Actor|Krub|Ubuntu Condensed|Radio Canada|Didact Gothic|GFS Didot|Audiowide|Creepster|Fragment Mono|Andada Pro|Arsenal|Alex Brush|Gelasio|Architects Daughter|Signika Negative|Petrona|Concert One|Shippori Mincho B1|Tektur|Jua|Funnel Sans|Noto Serif Display|Poiret One|Michroma|Istok Web|Reenie Beanie|Yeseva One|Mona Sans|Staatliches|Libre Bodoni|Lalezar|Angkor|Homemade Apple|Volkhov|Abhaya Libre|M PLUS U|PT Mono|Fira Sans Extra Condensed|Radio Canada Big|Cookie|Unica One|Vidaloka|Sorts Mill Goudy|Racing Sans One|Monda|Lusitana|Goldman|Mitr|Besley|Pathway Gothic One|Fira Mono|Parisienne|Noto Sans Malayalam|Arapey|Mate|Afacad|Amita|Merienda|Balsamiq Sans|Anonymous Pro|Italiana|Pixelify Sans|Belleza|Anek Bangla|Atkinson Hyperlegible Next|Ubuntu Mono|Mrs Saint Delafield|Tiro Devanagari Hindi|Caveat Brush|Alumni Sans|Rock Salt|Julius Sans One|Gloock|Do Hyeon|Bowlby One SC|Noto Serif Bengali|Blinker|Calistoga|Anek Latin|Sofia Sans Extra Condensed|Caprasimo|Suez One|Georama|Science Gothic|Carlito|Nothing You Could Do|Fahkwang|Silkscreen|Kaisei Decol|Reem Kufi|Khula|Annie Use Your Telescope|Zen Kaku Gothic Antique|Alice|Libre Caslon Display|Monoton|Mr Dafoe|Noto Sans Georgian|Gantari|Italianno|IBM Plex Sans JP|IBM Plex Sans KR|Berkshire Swash|Saira Semi Condensed|Secular One|Reddit Sans|Palanquin|Eczar|Chango|Familjen Grotesk|Geo|Varela|Stardos Stencil|Chewy|Sriracha|Wix Madefor Display|Jura|Ultra|Noto Sans Symbols|Funnel Display|Cutive Mono|Handlee|Syncopate|Bowlby One|Oooh Baby|Doto|Azeret Mono|Shantell Sans|Gowun Batang|Carter One|Baloo Bhai 2|Mukta Malar|Cousine|Cuprum|Gochi Hand|Bad Script|Bevan|Marck Script|Eater|Ropa Sans|Dongle|Knewave|Ovo|Wix Madefor Text|Rye|Anuphan|Squada One|Murecho|Belanosima|Aboreto|Damion|Pirata One|Grandstander|Mada|Basic|Young Serif|Zalando Sans Expanded|Big Shoulders|Darker Grotesque|Leckerli One|Aclonica|Rampart One|Pragati Narrow|Taviraj|Baloo Da 2|Noto Sans Sinhala|Lemonada|M PLUS 2|Proza Libre|Charm|Sofia|Gudea|Andika|Fustat|Kosugi|Coda|Hachi Maru Pop|Tomorrow|Graduate|Potta One|Sofia Sans Semi Condensed|Ms Madi|Kiwi Maru|Ruda|Rufina|Itim|Pangolin|Alegreya Sans SC|Hind Vadodara|Overpass Mono|Ma Shan Zheng|Economica|Jersey 25|Krona One|DotGothic16|Marcellus SC|Sansita|Trirong|Niramit|Akshar|Rozha One|Kreon|Six Caps|Spline Sans Mono|Adamina|BIZ UDGothic|Baloo Bhaijaan 2|Spline Sans|Chivo Mono|Anaheim|Parkinsans|BenchNine|Pridi|Noto Sans Gujarati|Tiro Bangla|Klee One|Yatra One|Lexend Zetta|Shrikhand|Martel Sans|MuseoModerno|Hind Guntur|IM Fell English|Limelight|Lateef|Special Gothic Expanded One|Vina Sans|Castoro|Playpen Sans|Cedarville Cursive|Poller One|Red Hat Mono|Days One|Yuji Mai|Martian Mono|Noto Sans Myanmar|Cabin Condensed|Cormorant SC|Noto Sans Kannada|Pontano Sans|Ubuntu Sans|IM Fell English SC|UnifrakturMaguntia|Mochiy Pop One|Afacad Flux|Petit Formal Script|Bellefair|Inria Serif|Covered By Your Grace|Zalando Sans|Pathway Extreme|Shadows Into Light Two|Aldrich|Hepta Slab|Palanquin Dark|Just Another Hand|Bentham|TikTok Sans|Boogaloo|Lexend Exa|K2D|Radley|Anton SC|Livvic|Averia Libre|Karma|Niconne|Sintony|Libre Barcode 128|Yrsa|Telex|Spinnaker|Barriecito|Neucha|Tilt Warp|Fredericka the Great|Noto Sans Gurmukhi|Cabin Sketch|Electrolize|La Belle Aurore|Antic Didone|Glory|ZCOOL XiaoWei|Cantata One|Mandali|Athiti|Seaweed Script|Gowun Dodum|Oranienbaum|Aref Ruqaa|Pattaya|Mountains of Christmas|Alef|Style Script|Noto Serif Devanagari|Sarala|Noto Sans Meetei Mayek|Cal Sans|Hina Mincho|Fondamento|Mozilla Headline|ZCOOL KuaiLe|Kameron|Bona Nova SC|Charis SIL|Bitcount Single|Glegoo|Arbutus Slab|Sniglet|Jersey 10|Halant|Anybody|Mali|Sedgwick Ave Display|Hahmlet|Anek Devanagari|Noto Emoji|Corinthia|ADLaM Display|Lustria|Caudex|Yusei Magic|Monsieur La Doulaise|Kantumruy Pro|Beth Ellen|Chonburi|Trocchi|STIX Two Math|Brygada 1918|Grand Hotel|Chiron GoRound TC|Flow Circular|Share|Vollkorn SC|Noto Sans Armenian|Noto Sans Oriya|Metrophobic|Armata|Corben|Faster One|Yuji Syuku|Cormorant Upright|Nanum Brush Script|Monomaniac One|Ysabeau Office|IBM Plex Sans Hebrew|DynaPuff|REM|Hedvig Letters Serif|Fjord One|Ibarra Real Nova|BIZ UDPMincho|Caladea|Herr Von Muellerhoff|Rosario|Grenze Gotisch|Comic Relief|Judson|Inria Sans|Marmelad|Alegreya SC|RocknRoll One|PT Serif Caption|Sunflower|Bayon|Ephesis|Average Sans|Kalnia|MedievalSharp|Allison|Allerta Stencil|Qwitcher Grypen|Gaegu|Cormorant Unicase|Goudy Bookletter 1911|Rubik Doodle Shadow|AR One Sans|Asul|Sometype Mono|Sigmar One|Candal|Lily Script One|Zalando Sans SemiExpanded|Metal Mania|Koulen|Tienne|Nobile|BioRhyme|Podkova|Lexend Peta|Mouse Memoirs|Enriqueta|Montagu Slab|Song Myung|Irish Grover|Oxygen Mono|Mr De Haviland|Kodchasan|Amiko|Zen Antique|Recursive|Scheherazade New|Turret Road|Arizonia|Zen Dots|Special Gothic Condensed One|Baloo Thambi 2|Noto Sans Ol Chiki|Hurricane|Kaisei Opti|Zain|Birthstone|Markazi Text|Love Ya Like A Sister|Train One|Bubblegum Sans|KoHo|Special Gothic|BBH Bogle|Aguafina Script|Piazzolla|Marvel|Alan Sans|Meow Script|Inclusive Sans|Freehand|Calligraffitti|Shippori Antique|Hi Melody|Noto Serif Thai|Quando|Manjari|Norican|Rouge Script|Bungee Inline|B612 Mono|Square Peg|Libre Barcode 39 Extended Text|Alatsi|Schoolbell|Cherry Bomb One|Allerta|Meddon|Rakkas|Delicious Handrawn|Noto Serif Georgian|Copse|LXGW WenKai TC|Overlock|Spectral SC|Rubik Spray Paint|Noto Sans Thai Looped|Scada|Akatab|Poetsen One|Mansalva|MonteCarlo|Libre Barcode 39 Text|Kadwa|Coming Soon|Kurale|Gotu|Yesteryear|Gurajada|Red Rose|ZCOOL QingKe HuangYou|Just Me Again Down Here|Fanwood Text|Syne Mono|Over the Rainbow|Boldonse|Rancho|Reddit Sans Condensed|Rochester|David Libre|Cambay|Wallpoet|Aoboshi One|Magra|Moon Dance|Capriola|Noto Sans Ethiopic|Skranji|Kristi|Sulphur Point|Nixie One|Platypi|Inknut Antiqua|Libertinus Serif|Alike|Teachers|Cutive|Noto Sans Symbols 2|Zen Kurenaido|Amarante|Xanh Mono|Croissant One|Metamorphous|Mukta Mahee|Rubik Dirt|Rasa|Gabriela|Baloo Tamma 2|TASA Orbiter|Phudu|Quintessential|Freeman|Coustard|Reggae One|Waiting for the Sunrise|Yomogi|Padauk|Lacquer|Sansita Swashed|Encode Sans Expanded|Koh Santepheap|Frijole|Contrail One|Carattere|Dawning of a New Day|Bungee Shade|B612|Battambang|Stick No Bills|Gayathri|Noto Sans Lao|Atma|Asta Sans|Libre Barcode 128 Text|Arima|Miriam Libre|Karantina|Momo Signature|Agbalumo|Voltaire|Hanuman|Numans|Bellota Text|Tilt Neon|Jockey One|Flamenco|Protest Revolution|Lekton|Anek Tamil|Megrim|Finger Paint|Baloo Chettan 2|Zen Antique Soft|Della Respira|Ruwudu|Trade Winds|Average|Balthazar|Caesar Dressing|Mogra|IM Fell DW Pica|UnifrakturCook|Montez|Chathura|Happy Monkey|Bona Nova|Fauna One|Coiny|Mukta Vaani|Gluten|Libertinus Math|Nova Square|Jaldi|Amiri Quran|Maitree|Major Mono Display|Prosto One|Carrois Gothic|Hedvig Letters Sans|Dangrek|Sarpanch|Fuzzy Bubbles|Tenali Ramakrishna|Laila|Ballet|Huninn|Orelega One|Sarina|Supermercado One|Encode Sans Semi Condensed|Grenze|Galada|Almendra|Anta|Gulzar|Buenard|Germania One|Bagel Fat One|Oregano|Noto Serif Khmer|Vibur|Nova Mono|Protest Strike|Uncial Antiqua|Kode Mono|Bodoni Moda SC|Atkinson Hyperlegible Mono|Vujahday Script|Imbue|Sour Gummy|IBM Plex Sans Thai Looped|Codystar|Mohave|Modak|Gentium Book Plus|Poly|New Rocker|Stick|Poltawski Nowy|Oleo Script Swash Caps|Fresca|Gasoek One|Atomic Age|Scope One|Pompiere|Inder|Euphoria Script|Patrick Hand SC|Qwigley|Rosarivo|Luxurious Script|Kelly Slab|Playwrite US Trad|Vast Shadow|Solway|Abyssinica SIL|Imprima|Mozilla Text|Vend Sans|Aladin|Kaisei Tokumin|Original Surfer|Vesper Libre|Stack Sans Text|Rambla|Darumadrop One|Suranna|Trispace|Encode Sans Semi Expanded|Lavishly Yours|Rubik Bubbles|Charmonman|Antic|Jomhuria|Farro|WindSong|Bakbak One|Mallanna|Imperial Script|Sue Ellen Francisco|Gamja Flower|Cairo Play|Kufam|Bellota|Arya|Walter Turncoat|M PLUS 1 Code|Madimi One|Sail|Stack Sans Headline|Puritan|Give You Glory|Elsie|Nokora|Protest Riot|Viaoda Libre|Comme|Whisper|Noto Serif HK|Qahiri|Dynalight|Elms Sans|Noto Sans Math|Expletus Sans|Duru Sans|Mochiy Pop P One|Finlandica Text|Bilbo Swash Caps|Sedgwick Ave|Slackey|Life Savers|Crafty Girls|Alike Angular|Birthstone Bounce|Waterfall|McLaren|Averia Sans Libre|Road Rage|Allan|Borel|Alkalami|Federo|Brawler|Salsa|Rubik Glitch|Noto Sans Coptic|Ledger|Fuggles|Prociono|Tiny5|Kranky|Beau Rivage|National Park|Notable|Cambo|Reddit Mono|Amethysta|Dokdo|Meie Script|Devonshire|Thasadith|Noto Serif Hebrew|Sancreek|Raleway Dots|Ancizar Serif|Edu TAS Beginner|Nata Sans|Long Cang|Chocolate Classical Sans|Convergence|Bokor|Ysabeau SC|Anek Gujarati|Libertinus Sans|Noto Serif Tibetan|East Sea Dokdo|Zhi Mang Xing|Molengo|League Script|Baloo Paaji 2|Ribeye|Anek Malayalam|BhuTuka Expanded One|BIZ UDMincho|Denk One|Alkatra|Noto Sans Warang Citi|Ruslan Display|Cactus Classical Serif|Noto Serif Khojki|Spicy Rice|Cherry Swash|Mirza|Sekuya|Short Stack|Kavoon|Nosifer|Iceberg|SUSE|Mina|Jolly Lodger|Jaro|Faculty Glyphic|Homenaje|Edu NSW ACT Cursive|Agdasima|IM Fell Double Pica|Anek Odia|Handjet|Julee|Cherry Cream Soda|Montaga|Sumana|Redressed|Doppio One|Climate Crisis|Mooli|Chau Philomene One|Eagle Lake|Slabo 13px|Fontdiner Swanky|Yuji Boku|Noto Serif Malayalam|Harmattan|Emilys Candy|Unkempt|Goblin One|Baskervville SC|Ranchers|Baloo Bhaina 2|Rubik Wet Paint|Asar|Liter|Noto Serif Telugu|Orienta|Rationale|Baloo Tammudu 2|Clicker Script|Kdam Thmor Pro|Bigshot One|NTR|Artifika|Carme|Medula One|IBM Plex Sans Devanagari|Single Day|Peralta|Kapakana|Fasthand|Habibi|Noto Music|Macondo|Chicle|Henny Penny|Estedad|Varta|Noto Sans Mongolian|Tiro Devanagari Sanskrit|Crushed|Kablammo|Mynerve|Noto Serif Tamil|Lemon|Shojumaru|Bonheur Royale|Kulim Park|Truculenta|Victor Mono|Grape Nuts|Honk|Wittgenstein|Baumans|Jomolhari|Tourney|Mea Culpa|Macondo Swash Caps|Wendy One|Delius Swash Caps|Geom|Story Script|Sono|Timmana|Metal|Bitcount Grid Double|Mako|Anek Kannada|Shanti|Iceland|Ysabeau|Momo Trust Sans|Holtwood One SC|Noto Serif Kannada|Zen Tokyo Zoo|Stack Sans Notch|Esteban|Jacquard 12|Bungee Spice|Licorice|Wire One|Marhey|Sevillana|Engagement|Overlock SC|Nova Slim|Montserrat Underline|Gugi|Headland One|Siemreap|BBH Hegarty|Khmer|Stoke|Genos|IM Fell French Canon|Sansation|Manuale|Miniver|Cute Font|Asimovian|Ruthie|Smooch|Stylish|Sunshiney|Englebert|Hubot Sans|Gafata|Badeen Display|IM Fell Great Primer|Suwannaphum|Gemunu Libre|Fenix|Freckle Face|Moderustic|Playwrite CU|Risque|Stalemate|Winky Sans|Nerko One|Noto Sans Samaritan|Loved by the King|Pavanam|Delius Unicase|The Girl Next Door|Lovers Quarrel|Voces|Erica One|Noto Sans Canadian Aboriginal|Momo Trust Display|Redacted|Unlock|Kavivanar|Poor Story|Gupter|Ceviche One|Moul|Castoro Titling|Akt|Dorsa|Noto Sans Mende Kikakui|Playwrite IN|Zilla Slab Highlight|Maiden Orange|Monofett|Belgrano|The Nautigal|Nabla|Akaya Telivigala|Tauri|Mystery Quest|Iansui|Nova Round|Content|Girassol|Liu Jian Mao Cao|Shippori Antique B1|Rum Raisin|Yeon Sung|Lexend Mega|Kotta One|Noto Serif Gujarati|Nova Flat|Londrina Outline|Modern Antiqua|Akaya Kanadaka|Solitreo|Akronim|Lexend Tera|Joan|Swanky and Moo Moo|Princess Sofia|Playwrite VN Guides|Noto Sans Tagalog|Sura|SN Pro|Firjar|Edu AU VIC WA NT Hand|Encode Sans SC|Stint Ultra Condensed|Srisakdi|Dhurjati|Gwendolyn|Braah One|Ramaraja|IM Fell DW Pica SC|Noto Serif Armenian|Margarine|BBH Bartle|Festive|Comforter|Playwrite AU NSW|Monomakh|Sirin Stencil|Passions Conflict|Reem Kufi Fun|Manufacturing Consent|Strait|Dekko|Beiruti|Asset|Jacques Francois Shadow|Chiron Hei HK|Paprika|Smokum|Kenia|Jacques Francois|Big Shoulders Stencil|Junge|Galindo|Sonsie One|Playwrite NO|Playpen Sans Arabic|Port Lligat Slab|Port Lligat Sans|Katibeh|Kaisei HarunoUmi|Fascinate|Sedan SC|Jacquarda Bastarda 9|Gentium Plus|Ojuju|Cagliostro|Bruno Ace SC|Chela One|Text Me One|Playwrite IS|Bilbo|Federant|Playwrite AU SA|Cantora One|Pliant|Water Brush|Griffy|Sigmar|Jersey 15|Marko One|Tiro Devanagari Marathi|Island Moments|Ysabeau Infant|Carrois Gothic SC|Sree Krushnadevaraya|Playwrite US Modern|Jacquard 24|Playwrite DE Grund|Nova Oval|Mate SC|Playwrite AU SA Guides|Send Flowers|Ruluko|Lugrasimo|Rubik Scribble|Spirax|Stint Ultra Expanded|Linden Hill|Joti One|Tillana|Barrio|Texturina|Bruno Ace|Libre Barcode EAN13 Text|Yarndings 20 Charted|Arbutus|New Amsterdam|Glass Antiqua|Luxurious Roman|Gorditas|Autour One|Yaldevi|Inika|Noto Sans Cypriot|IM Fell French Canon SC|Comforter Brush|Oi|Noto Sans Sora Sompeng|Alumni Sans Pinstripe|Cascadia Mono|Jersey 20|Romanesco|Miltonian|Libre Barcode 39 Extended|Neonderthaw|Playwrite PL|Cascadia Code|Simonetta|Sahitya|WDXL Lubrifont JP N|Milonga|Gideon Roman|Benne|Epunda Sans|Playwrite AU QLD|Underdog|New Tegomin|Noto Serif Gurmukhi|Tac One|Kite One|IM Fell Double Pica SC|Noto Sans Gothic|IM Fell Great Primer SC|SUSE Mono|Noto Sans Buhid|Fascinate Inline|Noto Sans Chakma|Emblema One|Orbit|Intel One Mono|Bigelow Rules|Noto Sans Thaana|Shalimar|Farsan|Noto Serif Ethiopic|Rubik Moonrocks|Ewert|Elsie Swash Caps|Seymour One|Ancizar Sans|Almendra SC|Nuosu SIL|Bubbler One|Fleur De Leah|Smythe|Dai Banna SIL|Chilanka|LXGW WenKai Mono TC|Chenla|Averia Gruesa Libre|Ravi Prakash|Almendra Display|Uchen|Chiron Sung HK|Tiro Telugu|Kings|Odibee Sans|Noto Sans Javanese|Offside|Trykker|Noto Sans Runic|Fruktur|Playpen Sans Hebrew|Sofadi One|Donegal One|Iosevka Charon|Londrina Shadow|Praise|Odor Mean Chey|Konkhmer Sleokchher|Isometra|Cossette Texte|Buda|Babylonica|Meera Inimai|Galdeano|Wellfleet|Butcherman|Noto Sans Lao Looped|Noto Serif Sinhala|Stalinist One|Geist Pixel|Gveret Levin|Sixtyfour Convergence|Felipa|Blaka|Hubballi|Tulpen One|Grey Qo|Bonbon|Astloch|Lakki Reddy|Gidugu|Rhodium Libre|Jim Nightshade|Bpmf Huninn|Rubik Storm|Noto Rashi Hebrew|Caramel|Updock|Miltonian Tattoo|Kumar One|Piedra|GFS Neohellenic|Gidole|Rubik Glitch Pop|Oldenburg|Preahvihear|Tilt Prism|Nova Cut|Rubik Burned|Keania One|TASA Explorer|Rubik Iso|Playwrite IE|Arsenal SC|Bacasime Antique|Alumni Sans Inline One|Condiment|Anek Gurmukhi|Edu NSW ACT Foundation|Sixtyfour|Are You Serious|Bungee Outline|Love Light|Noto Sans Tangsa|Tuffy|Diphylleia|Sedan|Noto Sans Osmanya|Nova Script|Playwrite CA|Vampiro One|WDXL Lubrifont SC|Diplomata SC|Shizuru|Idiqlat|Noto Sans Tai Viet|Ribeye Marrow|Twinkle Star|Rubik Distressed|Noto Sans Hanunoo|Snippet|Clarity City|Miss Fajardose|Valley Sans|Kirang Haerang|Ubuntu Sans Mono|Noto Sans Adlam|Purple Purse|Alumni Sans Collegiate One|Peddana|Miranda Sans|Reem Kufi Ink|Lancelot|Black And White Picture|Bahiana|My Soul|Grechen Fuemen|Noto Sans Linear A|Bitcount Prop Single|Micro 5|Foldit|Noto Sans Pahawh Hmong|Playwrite FR Moderne|Mr Bedfort|Londrina Sketch|Noto Sans Cherokee|Triodion|Noto Serif Balinese|Noto Sans Limbu|Plaster|Dr Sugiyama|Agrave Pro|Noto Sans Egyptian Hieroglyphs|Amarna|Winky Rough|Ranga|Iosevka Charon Mono|Molle|Inspiration|Noto Sans Nag Mundari|Bitcount Grid Single|Edu SA Beginner|Diplomata|Kolker Brush|Kedebideri|Bungee Hairline|Passero One|Mrs Sheppards|Tiro Kannada|Aref Ruqaa Ink|Cossette Titre|UoqMunThenKhung|Langar|BioRhyme Expanded|Flavors|Noto Sans Anatolian Hieroglyphs|Bungee Tint|Lunasima|Geostar Fill|Trochut|Labrada|Edu VIC WA NT Beginner|Noto Serif Lao|Aubrey|Slackside One|Noto Sans Syriac|Revalia|Libre Caslon Condensed|Noto Sans Shavian|Noto Sans Old Persian|Playwrite DK Uloopet|Tsukimi Rounded|Cause|Tai Heritage Pro|Playwrite HR|Alyamama|Noto Serif Hentaigana|Rubik Beastly|Ponomar|Noto Serif Myanmar|Rubik Gemstones|Redacted Script|Explora|Epunda Slab|LXGW Marker Gothic|Petemoss|Combo|Noto Sans Cypro Minoan|Butterfly Kids|Snowburst One|Suravaram|Zen Loop|Playwrite AT|Rubik Vinyl|Rubik Microbe|Noto Serif Tangut|Vibes|Menbere|Ruge Boogie|Workbench|Noto Sans Batak|Noto Serif Dives Akuru|Tiro Tamil|Playwrite NL|Playwrite HU|Moulpali|Edu AU VIC WA NT Dots|Datatype|Rubik Marker Hatch|Splash|Cherish|Noto Serif Oriya|Noto Sans Yi|Playwrite RO|WDXL Lubrifont TC|Lilex|Lumanosimo|Ole|Annapurna SIL|Mingzat|Tiro Gurmukhi|Grandiflora One|Noto Sans Carian|Tirra|Noto Sans Vithkuqi|Libertinus Mono|Protest Guerrilla|Rubik 80s Fade|Noto Serif Vithkuqi|Rubik Puddles|Playwrite NZ Basic|Matemasie|Geostar|Playwrite FR Trad|Playwrite GB S|Alumni Sans SC|Rock 3D|Noto Serif Ahom|Libertinus Serif Display|Hanalei Fill|Playwrite ZA|Playwrite AR|Estonia|Parastoo|Edu AU VIC WA NT Guides|Taprom|Noto Sans NKo|M PLUS Code Latin|Playwrite DK Loopet|Agu Display|Flow Block|Noto Sans Multani|Noto Sans Tifinagh|Savate|Namdhinggo|Noto Sans Marchen|Coral Pixels|Gajraj One|Phetsarath|Noto Sans Nandinagari|Playpen Sans Thai|Noto Serif Yezidi|Tapestry|Sassy Frass|Playwrite DE SAS|Noto Sans Sunuwar|Playwrite ES|Rubik Broken Fax|Noto Sans Duployan|Hibur Mono|Noto Sans Kaithi|Noto Sans Old Permic|Noto Sans Takri|Noto Serif Toto|Noto Sans Wancho|Kalnia Glaze|Noto Sans Old Italic|Noto Sans Elbasan|Ga Maamli|Noto Sans Glagolitic|Ingrid Darling|Linefont|Kumar One Outline|Noto Serif NP Hmong|Tagesschrift|Syne Tactile|Karla Tamil Upright|Noto Sans Mayan Numerals|Narnoor|Maname|Rubik Pixels|Noto Sans Cuneiform|Sankofa Display|Noto Sans Sundanese|Noto Sans Bhaiksuki|Noto Sans Adlam Unjoined|Noto Sans Balinese|Playwrite MX Guides|Noto Sans Old Hungarian|Noto Sans Osage|Bpmf Zihi Kai Std|Playwrite IT Moderna|Danfo|Playwrite GB J|Noto Sans New Tai Lue|Edu QLD Hand|Scoutie Sans|Noto Sans Old Turkic|Big Shoulders Inline|Geomini|Noto Sans Phoenician|Bahianita|Bitcount|Palette Mosaic|Sirivennela|Playwrite BE VLG|Jaini Purva|Moo Lah Lah|Edu SA Hand|Bpmf Iansui|Noto Serif Dogra|Noto Sans Syloti Nagri|Playwrite VN|Playwrite PT|Redaction|Noto Sans Lisu|Karla Tamil Inclined|Moirai One|Asap Sharp|Playpen Sans Deva|Puppies Play|Lisu Bosa|Exile|Edu QLD Beginner|Finlandica Headline|Rubik Doodle Triangles|Playwrite MX|Noto Sans Lydian|Tiny5 Duo|Noto Sans Tai Le|Bytesized|Noto Sans Indic Siyaq Numbers|Allkin|Chokokutai|Pochaevsk|Flow Rounded|Noto Sans Nabataean|Hind Mysuru|Playwrite HR Lijeva|Xmind|Rubik Maps|Playwrite BE WAL|Noto Sans Syriac Eastern|Shafarik|Ponnala|Noto Sans Medefaidrin|Noto Sans Vai|Playwrite AU TAS|Noto Sans Newa|Noto Sans Avestan|Saira Stencil|Rubik Maze|Yuji Hentaigana Akari|Noto Sans Meroitic|Noto Serif Grantha|Noto Sans Old North Arabian|Edu AU VIC WA NT Pre|Noto Sans Brahmi|Playwrite BR|Redaction 50|Montenegrin Gothic One|Redaction 20|Hanalei|Alien Block|Playwrite CZ|Jaini|Playwrite AU VIC|Redaction 70|Noto Sans Buginese|Noto Sans Inscriptional Pahlavi|Redaction 35|Noto Sans Bamum|Noto Traditional Nushu|Playwrite TZ|Yuyu Short|Noto Serif Todhri|Noto Sans Deseret|Playwrite NG Modern|Noto Sans Mahajani|Noto Sans Grantha|Noto Sans Imperial Aramaic|Noto Serif Makasar|Kripa|Redaction 10|Noto Serif Ottoman Siyaq|Noto Sans Cham|Kanchenjunga|Blaka Ink|Bitcount Prop Double|Noto Sans Inscriptional Parthian|Rubik Lines|Redaction 100|Playwrite SK|Bitcount Single Ink|Playwrite DE LA|Yuyu|BJCree|Playwrite NZ|Noto Sans Khojki|Edu AU VIC WA NT Arrows|Noto Sans Palmyrene|Bitcount Ink|Wavefont|Bitcount Grid Double Ink|Blaka Hollow|Noto Sans Tai Tham|Noto Sans Old South Arabian|Warnes|Strichpunkt Sans|Noto Sans Syriac Western|Noto Sans Sharada|Libertinus Keyboard|Playwrite US Trad Guides|Noto Serif Old Uyghur|Playwrite CO Guides|Noto Sans Kawi|Playwrite CL|Noto Sans NKo Unjoined|Matangi|Playwrite CO|Noto Znamenny Musical Notation|Yarndings 12|Noto Sans Siddham|Noto Sans Tagbanwa|Noto Serif Khitan Small Script|Jacquard 12 Charted|Padyakke Expanded One|Yuji Hentaigana Akebono|Noto Sans Saurashtra|Playwrite IT Trad|Caacupe One|Noto Sans Zanabazar Square|Noto Sans Ugaritic|Micro 5 Charted|Bitcount Grid Single Ink|Noto Sans Khudawadi|Noto Sans Miao|Jacquard 24 Charted|Kay Pho Du|Edu VIC WA NT Hand|Noto Sans Caucasian Albanian|Bitcount Prop Double Ink|Playwrite ES Deco|Playwrite PE|Edu NSW ACT Hand Pre|Noto Sans Sogdian|Noto Sans SignWriting|Playwrite AR Guides|Jersey 25 Charted|Noto Sans Tamil Supplement|Playwrite AU VIC Guides|Yarndings 12 Charted|Noto Sans Tirhuta|Jersey 10 Charted|Betania Patmos|Noto Sans Rejang|Playwrite BE WAL Guides|Noto Sans Hatran|Noto Sans Bassa Vah|Bitcount Prop Single Ink|Noto Sans Chorasmian|Noto Sans Kharoshthi|Noto Sans Modi|Noto Sans Linear B|Noto Sans Masaram Gondi|Noto Sans Nushu|Noto Sans Soyombo|Noto Sans Pau Cin Hau|Noto Sans Psalter Pahlavi|Noto Sans Lepcha|Noto Sans Manichaean|Noto Sans Mro|Noto Sans Mandaic|Playwrite CA Guides|Noto Sans Elymaic|Jersey 15 Charted|Edu VIC WA NT Hand Pre|Noto Sans PhagsPa|Noto Sans Lycian|Yarndings 20|Playwrite ID|Playwrite GB J Guides|Noto Sans Hanifi Rohingya|Jacquarda Bastarda 9 Charted|Noto Sans Ogham|Playwrite DE VA|Noto Sans Old Sogdian|Betania Patmos In|Jersey 20 Charted|Noto Sans Kayah Li|Betania Patmos In GDL|Betania Patmos GDL|Playwrite PT Guides|Noto Sans Gunjala Gondi|Playwrite TZ Guides|Playwrite NZ Guides|Playwrite PL Guides|Playwrite PE Guides|Playwrite RO Guides|Ramsina|Playwrite CU Guides|Playwrite DE Grund Guides|Playwrite NZ Basic Guides|Playwrite IN Guides|Playwrite FR Trad Guides|Playwrite IE Guides|Playwrite BR Guides|Playwrite DE VA Guides|Playwrite DK Uloopet Guides|Playwrite GB S Guides|Playwrite DE LA Guides|Playwrite FR Moderne Guides|Playwrite IT Moderna Guides|Playwrite IT Trad Guides|Playwrite US Modern Guides|Playwrite AT Guides|Playwrite ZA Guides|Playwrite AU QLD Guides|Playwrite ES Deco Guides|Playwrite DE SAS Guides|Playwrite HR Lijeva Guides|Playwrite HU Guides|Playwrite AU TAS Guides|Playwrite CL Guides|Playwrite IS Guides|Playwrite AU NSW Guides|Playwrite NG Modern Guides|Playwrite ID Guides|Playwrite NL Guides|Playwrite DK Loopet Guides|Playwrite BE VLG Guides|Playwrite ES Guides|Playwrite SK Guides|Playwrite HR Guides|Playwrite CZ Guides|Playwrite NO Guides".split("|");
  var GOOGLE_FONT_SET = null;
  function fontName(css) {   // the first family in a CSS font-family list, unquoted
    var m = /^\s*(?:"([^"]+)"|'([^']+)'|([^,]+))/.exec(String(css || ""));
    return m ? (m[1] || m[2] || m[3] || "").trim() : "";
  }
  function isGoogleFont(name) {
    if (!GOOGLE_FONT_SET) GOOGLE_FONT_SET = new Set(GOOGLE_FONTS);
    return GOOGLE_FONT_SET.has(name);
  }
  // Load a Google Font the first time something uses it; resolves once its stylesheet has arrived and
  // its regular face has loaded (or failed), so text can be measured in it
  var googleFontLoads = {};
  function useGoogleFont(css) {
    var name = fontName(css);
    if (!name || name === "IBM Plex Sans" || !isGoogleFont(name)) return Promise.resolve(false);
    if (googleFontLoads[name]) return googleFontLoads[name];
    return (googleFontLoads[name] = new Promise(function (resolve) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      // The original CSS API returns only the weights a family has, so ask for them all
      link.href = "https://fonts.googleapis.com/css?family=" + encodeURIComponent(name).replace(/%20/g, "+") +
        ":100,100i,200,200i,300,300i,400,400i,500,500i,600,600i,700,700i,800,800i,900,900i&display=swap";
      link.onload = function () {
        if (!document.fonts || !document.fonts.load) { resolve(true); return; }
        document.fonts.load('16px "' + name + '"').then(function () { resolve(true); }, function () { resolve(false); });
      };
      link.onerror = function () { resolve(false); };
      document.head.appendChild(link);
    }));
  }
  function syncLooseBox(frame, n) {
    if (!frame._loose || n.p !== -1 || num(n.x) !== 0 || num(n.y) !== 0) return;
    if (frame._box.w === n.w && frame._box.h === n.h) return;
    frame._box.w = n.w; frame._box.h = n.h;
    frame.style.width = n.w + "px"; frame.style.height = n.h + "px";
    if (frame._id && !String(frame._id).startsWith("draft-")) saveMove(frame._id, { w: n.w, h: n.h }, 0);
  }
  function textTitle(v) { var t = String(v || "").replace(/\s+/g, " ").trim(); return t ? t.slice(0, 40) : "Text"; }
  function startText(w) {
    var size = 24;
    var data = { kind: "frame", loose: true, title: "Text", createdAt: Date.now(), x: r1(w.x), y: r1(w.y - size * 0.65), w: 2, h: Math.round(size * 1.3),
      nodes: [{ t: "text", i: 0, p: -1, x: 0, y: 0, w: 2, h: Math.round(size * 1.3), lh: Math.round(size * 1.3), v: "",
        s: { "font-family": TEXT_FONT, "font-size": size + "px", "font-weight": "400" } }] };
    var el = makeFrame(data);
    el._id = "draft-text";
    boardsLayer.appendChild(el);
    editText(el, 0, true);
  }
  function editText(frame, nid, isNew) {
    if (editingText) finishText();
    var n = frame._byId && frame._byId[nid], c = n && childEl(frame, nid);
    if (!n || !c || n.t !== "text") return;
    if (!isNew) select(frame._id, frame._loose ? undefined : nid);
    editingText = { frame: frame, nid: nid, isNew: !!isNew, before: n.v || "" };
    if (!n.lh) n.lh = n.h;
    c.contentEditable = "plaintext-only";
    if (c.contentEditable !== "plaintext-only") c.contentEditable = "true";
    c.classList.add("editing");
    c.style.width = n.fw ? n.w + "px" : "auto"; c.style.minWidth = "2px"; c.style.height = "auto"; c.style.lineHeight = n.lh + "px";
    c.spellcheck = false;
    c.addEventListener("input", measureText);
    c.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Escape" || (e.key === "Enter" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); c.blur(); }
    });
    c.addEventListener("paste", function (e) {
      e.preventDefault();
      var t = (e.clipboardData && e.clipboardData.getData("text/plain")) || "";
      document.execCommand("insertText", false, t.slice(0, 5000));
    });
    c.addEventListener("blur", finishText, { once: true });
    hideSelection();
    c.focus();
    if (!isNew) { var rg = document.createRange(); rg.selectNodeContents(c); var sl = getSelection(); sl.removeAllRanges(); sl.addRange(rg); }
  }
  function measureText() {
    var ed = editingText;
    if (!ed) return;
    var n = ed.frame._byId[ed.nid], c = childEl(ed.frame, ed.nid);
    if (!n || !c) return;
    n.w = Math.max(2, Math.ceil(c.offsetWidth)); n.h = n.fh ? n.h : Math.max(n.lh || 1, Math.ceil(c.offsetHeight));
    if (ed.frame._loose && n.p === -1) {
      ed.frame._box.w = n.w; ed.frame._box.h = n.h;
      ed.frame.style.width = n.w + "px"; ed.frame.style.height = n.h + "px";
    }
  }
  function finishText() {
    var ed = editingText;
    if (!ed) return;
    editingText = null;
    var frame = ed.frame, n = frame._byId[ed.nid], c = childEl(frame, ed.nid);
    if (!n || !c) return;
    var text = (c.innerText || "").replace(/\r/g, "").replace(/\n$/, "").slice(0, 5000);
    n.w = Math.max(2, Math.ceil(c.offsetWidth)); n.h = n.fh ? n.h : Math.max(n.lh || 1, Math.ceil(c.offsetHeight));
    c.contentEditable = "false";
    if (!text.trim()) {
      if (ed.isNew) { frame.remove(); return; }
      if (frame._loose) { select(null); deleteObject(frame._id); return; }
      n.v = ed.before;
      buildFrameBody(frame);
      updateSelection();
      return;
    }
    n.v = text;
    buildFrameBody(frame);
    if (frame._loose && n.p === -1) {
      frame._box.w = n.w; frame._box.h = n.h;
      frame.style.width = n.w + "px"; frame.style.height = n.h + "px";
    }
    if (ed.isNew) {
      var data = { kind: "frame", loose: true, title: textTitle(text), createdAt: Date.now(),
        x: frame._box.x, y: frame._box.y, w: n.w, h: n.h, nodes: frame._nodes };
      var thost = containerAt(frame._box.x + n.w / 2, frame._box.y + n.h / 2);   // typed inside a frame: it belongs to it
      if (thost) data.parent = thost._id;
      frame._data = Object.assign({}, data);
      var nlab = frame.querySelector(".board-label"); if (nlab) nlab.textContent = data.title;
      var id = shapes ? shapes.doc().id : "local-" + (++localSeq);
      frame._nodesKey = JSON.stringify(frame._nodes);
      track(id, frame);
      reorderAll();
      updateCount();
      if (shapes) save(id, data, 0); else recordChange(id, JSON.parse(JSON.stringify(data)));
      setTool("select");
      select(id);
      return;
    }
    if (text === ed.before) { reorderAll(); updateSelection(); return; }
    saveFrameNodes(frame);
    if (frame._loose) {
      var title = textTitle(text);
      frame._data.title = title;
      var tlab = frame.querySelector(".board-label"); if (tlab) tlab.textContent = title;
      saveMove(frame._id, { w: n.w, h: n.h, title: title }, 0);
      scheduleLayers();
    }
    updateSelection();
  }
  function frameNode(n) {
    if (!n || typeof n !== "object") return null;
    var x = num(n.x), y = num(n.y), w = Math.max(0, num(n.w)), h = Math.max(0, num(n.h));
    var el;
    if (n.t === "check") {
      el = document.createElement("input");
      el.type = n.k === "radio" ? "radio" : "checkbox";
      el.checked = !!n.on;
      el.tabIndex = -1;
    } else if (n.t === "field") {
      el = document.createElement("input");
      el.type = "text";
      el.value = typeof n.v === "string" ? n.v : "";
      el.placeholder = typeof n.ph === "string" ? n.ph : "";
      el.readOnly = true;
      el.tabIndex = -1;
    } else if (n.t === "text") {
      el = document.createElement("div");
      el.textContent = typeof n.v === "string" ? n.v : "";
    } else if (n.t === "box") {
      el = document.createElement("div");
    } else if (n.t === "img") {
      if (!safeAsset(n.src)) return null;
      el = document.createElement("img");
      el.src = n.src;
      el.alt = "";
      el.draggable = false;
    } else if (n.t === "svg") {
      // shown as an image, so nothing inside it can run
      if (typeof n.v !== "string" || n.v.length > 40000 || n.v.indexOf("<svg") !== 0) return null;
      el = document.createElement("img");
      el.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(n.v);
      el.alt = "";
      el.draggable = false;
    } else {
      return null;
    }
    var st = el.style;
    st.position = "absolute"; st.margin = "0"; st.boxSizing = "border-box";
    st.left = x + "px"; st.top = y + "px"; st.height = h + "px";
    if (n.t === "text") {
      st.whiteSpace = n.fw ? "pre-wrap" : "pre"; st.padding = "0";
      if (n.fw) { st.width = w + "px"; st.overflowWrap = "break-word"; }
      st.lineHeight = (typeof n.lh === "number" && n.lh > 0 && n.lh < 2000 ? n.lh : h) + "px";
    } else {
      st.width = w + "px";
      if (n.t === "field") { st.outline = "none"; st.appearance = "none"; }
      if (n.t === "check") st.padding = "0";
    }
    var s = n.s && typeof n.s === "object" ? n.s : {};
    Object.keys(s).forEach(function (k) { if (FRAME_PROPS[k] && safeStyle(k, s[k])) st.setProperty(k, s[k]); });
    if (n.t === "field" && safeValue(n.pc) && n.pc) el.dataset.pc = n.pc;
    if (typeof n.o === "number" && n.o >= 0 && n.o < 1) st.opacity = String(n.o);
    if (Array.isArray(n.c) && n.c.length === 4 && n.c.every(function (v) { return typeof v === "number" && isFinite(v); })) {
      st.clipPath = "inset(" + n.c.map(function (v) { return Math.max(0, v) + "px"; }).join(" ") + ")";
    }
    return el;
  }
  function makeFrame(data) {
    var el = document.createElement("div");
    el.className = "board frame-copy" + (data.loose ? " loose" : "");
    el._isBoard = true;
    el._isFrame = true;
    el._loose = !!data.loose;
    var label = document.createElement("div");
    label.className = "board-label";
    el.appendChild(label);
    var body = document.createElement("div");
    body.className = "frame-body";
    el.appendChild(body);
    el._body = body;
    applyData(el, data);
    return el;
  }
  // ---------- frame contents: a tree of nodes (id i, parent p), drawn flat ----------
  function normalizeNodes(nodes, fw, fh) {
    var hasBg = nodes.some(function (n) { return n && n.bg; });
    nodes.forEach(function (n, k) {
      if (typeof n.i !== "number") n.i = k;
      if (typeof n.p !== "number") {
        if (typeof n.p === "string" && n.t === "field" && n.ph === undefined) n.ph = n.p;   // older copies
        n.p = -1;
      }
    });
    // older copies: a full-size first box is the frame's own background
    var f = nodes[0];
    if (!hasBg && f && f.t === "box" && num(f.x) === 0 && num(f.y) === 0 && num(f.w) >= fw - 1 && num(f.h) >= fh - 1) f.bg = 1;
    return nodes;
  }
  // (Re)build a frame's elements from its node list
  function buildFrameBody(el) {
    var body = el._body;
    body.textContent = "";
    el._byId = {};
    var placeholders = [];
    el._nodes.forEach(function (n) {
      el._byId[n.i] = n;
      if (n.s && n.s["font-family"]) useGoogleFont(n.s["font-family"]);
      var child = frameNode(n);
      if (!child) return;
      child._nid = n.i;
      if (child.dataset.pc) placeholders.push(child);
      body.appendChild(child);
    });
    // per-field placeholder colors, scoped to this frame
    if (placeholders.length) {
      var sheet = document.createElement("style");
      sheet.textContent = placeholders.map(function (inp, k) {
        inp.dataset.pcid = String(k);
        return 'input[data-pcid="' + k + '"]::placeholder{color:' + inp.dataset.pc + ';opacity:1}';
      }).join("\n");
      body.appendChild(sheet);
    }
    scheduleLayers();
  }
  function syncFrameNodes(el, data) {
    if (Array.isArray(data.fonts)) { el._fonts = data.fonts; registerFonts(data.fonts); }
    var nodes = Array.isArray(data.nodes) ? data.nodes.slice(0, 2500) : [];
    var key = JSON.stringify(nodes);
    if (key === el._nodesKey) return;
    el._nodesKey = key;
    el._nodes = normalizeNodes(JSON.parse(key), num(data.w), num(data.h));
    buildFrameBody(el);
    if (selectedId === el._id && selectedNode !== null && !el._byId[selectedNode]) selectedNode = null;
  }
  function childEl(frame, id) {
    var kids = frame._body.children;
    for (var k = 0; k < kids.length; k++) if (kids[k]._nid === id) return kids[k];
    return null;
  }
  function parentOf(frame, id) { var n = frame._byId[id]; return n ? n.p : -1; }
  function isInside(frame, id, ancestor) {
    var guard = 0;
    for (var cur = parentOf(frame, id); cur !== -1 && guard++ < 3000; cur = parentOf(frame, cur)) if (cur === ancestor) return true;
    return false;
  }
  // The ancestor of id (or id itself) whose parent is ctx; null if id isn't under ctx
  function ancestorUnder(frame, id, ctx) {
    var cur = id, guard = 0;
    while (cur !== -1 && guard++ < 3000) {
      var par = parentOf(frame, cur);
      if (par === ctx) return cur;
      cur = par;
    }
    return null;
  }
  function subtree(frame, id) {
    var ids = new Set([id]);
    frame._nodes.forEach(function (n) { if (isInside(frame, n.i, id)) ids.add(n.i); });
    return ids;
  }
  // Deepest element under a canvas point (later elements paint on top); the background doesn't count
  function hitDeepest(frame, w) {
    var lx = w.x - frame._box.x, ly = w.y - frame._box.y;
    var kids = Array.prototype.slice.call(frame._body.children).reverse();
    for (var k = 0; k < kids.length; k++) {
      var n = frame._byId[kids[k]._nid];
      if (n && !n.bg && lx >= n.x && lx <= n.x + n.w && ly >= n.y && ly <= n.y + n.h) return n.i;
    }
    return null;
  }
  // Figma-style picking: "click" stays at the current level; "drill" goes one level into the selection
  function pickNode(frame, w, mode) {
    var hit = hitDeepest(frame, w);
    if (hit === null) return null;
    var inThis = selectedId === frame._id && selectedNode !== null && frame._byId[selectedNode];
    if (mode === "drill" && inThis && isInside(frame, hit, selectedNode)) return ancestorUnder(frame, hit, selectedNode);
    if (inThis) {
      var t = ancestorUnder(frame, hit, parentOf(frame, selectedNode));
      if (t !== null) return t;
    }
    return ancestorUnder(frame, hit, -1);
  }
  function nodeLabel(n) {
    if (n.t === "text" && n.v) return n.v.slice(0, 40);
    return { box: "Box", check: "Checkbox", field: "Text field", img: "Image", svg: "Icon" }[n.t] || "Element";
  }
  function saveFrameNodes(frame) {
    frame._nodesKey = JSON.stringify(frame._nodes);
    if (frame._nodesKey.length > 240000) { setStatus("error", "Frame is too large to save"); return; }
    saveMove(frame._id, { nodes: frame._nodes }, 0);
  }
  // Move an element and everything inside it so it sits at (x, y)
  function moveNodeTree(frame, id, origs, dx, dy) {
    origs.forEach(function (o, nid) {
      var n = frame._byId[nid], c = childEl(frame, nid);
      if (!n) return;
      n.x = r1(o.x + dx); n.y = r1(o.y + dy);
      if (c) { c.style.left = n.x + "px"; c.style.top = n.y + "px"; }
    });
  }
  function treeOrigins(frame, id, unclip) {
    var origs = new Map();
    subtree(frame, id).forEach(function (nid) {
      var n = frame._byId[nid];
      if (!n) return;
      origs.set(nid, { x: n.x, y: n.y });
      if (unclip && n.c) {   // a moved element is no longer clipped by its old scroll container
        delete n.c;
        var c = childEl(frame, nid);
        if (c) c.style.clipPath = "";
      }
    });
    return origs;
  }
  // Pull an element (and everything inside it) out of its frame onto the canvas as its own object
  function detachNode(frame, id) {
    var root = frame._byId[id];
    if (!root) return;
    var ids = subtree(frame, id);
    var moved = frame._nodes.filter(function (n) { return ids.has(n.i); });
    frame._nodes = frame._nodes.filter(function (n) { return !ids.has(n.i); });
    buildFrameBody(frame);
    saveFrameNodes(frame);
    var copy = JSON.parse(JSON.stringify(moved));
    var ox = root.x, oy = root.y;
    copy.forEach(function (n) {
      n.x = r1(n.x - ox); n.y = r1(n.y - oy);
      if (n.i === id) n.p = -1;
    });
    var data = {
      kind: "frame", loose: true, title: nodeLabel(root), createdAt: Date.now(),
      x: r1(frame._box.x + ox), y: r1(frame._box.y + oy), w: Math.max(1, root.w), h: Math.max(1, root.h),
      nodes: copy
    };
    if (frame._fonts && frame._fonts.length) data.fonts = frame._fonts;
    var el = makeFrame(data);
    boardsLayer.appendChild(el);
    var nid = shapes ? shapes.doc().id : "local-" + (++localSeq);
    track(nid, el);
    updateCount();
    if (shapes) save(nid, data, 0); else recordChange(nid, JSON.parse(JSON.stringify(data)));
    select(nid);
  }
  var snapReqs = new Map();   // request id -> { source window, resolve }
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || d.sketchpad !== "snapshot-result") return;
    var req = snapReqs.get(d.req);
    if (!req || e.source !== req.win) return;
    snapReqs.delete(d.req);
    req.resolve(d.data);
  });
  function requestSnapshot(frameEl) {
    return new Promise(function (resolve) {
      var win = frameEl && frameEl.contentWindow;
      if (!win) return resolve(null);
      var req = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      snapReqs.set(req, { win: win, resolve: resolve });
      setTimeout(function () { if (snapReqs.delete(req)) resolve(null); }, 3000);
      win.postMessage({ sketchpad: "snapshot2", req: req }, "*");
    });
  }
  // ---------- copied frame -> real canvas objects (lossless) ----------
  // Boxes with children become frames, other boxes rectangles (both keep their exact CSS); text,
  // icons, images and form controls become single-element objects, which keep every style.
  function convertNodes(data, box) {
    var nodes = Array.isArray(data.nodes) ? data.nodes : [];
    var hasKids = {};
    nodes.forEach(function (n) { if (n.p !== -1) hasKids[n.p] = true; });
    var top = "conv-top", items = [], host = {};   // host[node id] = the object that holds its children
    items.push({ id: top, kind: "container", title: (data.title || "Frame").slice(0, 80), x: box.x, y: box.y, w: box.w, h: box.h,
      fill: "none", radius: typeof data.radius === "number" ? data.radius : undefined, clip: true });
    host[-1] = top;
    nodes.forEach(function (n) {
      var parent = host[n.p] || top;
      // exact positions (no rounding): a 0.05px shift is enough to change anti-aliasing
      var at = { x: box.x + num(n.x), y: box.y + num(n.y), w: Math.max(0.5, num(n.w)), h: Math.max(0.5, num(n.h)) };
      var css = {};
      Object.keys(n.s || {}).forEach(function (k) { if (BOX_STYLE[k]) css[k] = n.s[k]; });
      if (Array.isArray(n.c) && n.c.length === 4) css["clip-path"] = "inset(" + n.c.map(function (v) { return Math.max(0, r1(v)) + "px"; }).join(" ") + ")";
      var id = "conv-" + n.i;
      if (n.t === "box") {
        if (hasKids[n.i]) {
          items.push(Object.assign({ id: id, kind: "container", title: "Box", fill: "none", clip: !!n.ov, parent: parent, style: css }, at));
          host[n.i] = id;
        } else {
          var r = Object.assign({ id: id, kind: "rect", fill: "none", radius: 0, parent: parent, style: css }, at);
          // the page's own background stays its own layer (text renders the same over it),
          // locked so clicks on empty space pick the frame
          if (n.bg) { r.name = "Background"; r.locked = true; }
          if (typeof n.o === "number" && n.o < 1) r.opacity = n.o;
          items.push(r);
          host[n.i] = parent;
        }
        return;
      }
      var one = JSON.parse(JSON.stringify(n));
      one.i = 0; one.p = -1; one.x = 0; one.y = 0; delete one.bg;
      var lf = Object.assign({ id: id, kind: "frame", loose: true, title: nodeLabel(n), parent: parent, nodes: [one] }, at);
      if (Array.isArray(data.fonts) && data.fonts.length && (n.t === "text" || n.t === "field" || n.t === "check")) lf.fonts = data.fonts;
      items.push(lf);
      host[n.i] = parent;
    });
    return items;
  }
  // ---------- design-system components in a copy: a subtree its code layer tagged with a component's
  // name (boardTagger) becomes an instance of the canvas's main component (or set variant) of that
  // name, its text as overrides. Anything with no match keeps its layers, named for its component.
  function normName(s) { return String(s === undefined || s === null ? "" : s).toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function mainForTag(name, props) {
    var all = allRecords(), want = normName(name), cands = [];
    if (!want) return null;
    all.recs.forEach(function (d, id) {
      if (d.kind !== "container" || !(d.component || d.componentSet) || isInstanceData(d)) return;
      if (d.component && setOfMain(id)) return;   // a set's variants are picked through the set
      var t = String(d.title || ""), cut = t.indexOf(" / ");
      if (normName(cut >= 0 ? t.slice(0, cut) : t) === want) cands.push({ id: id, d: d, suffix: cut >= 0 ? t.slice(cut + 3) : "" });
    });
    if (!cands.length) return null;
    var vals = Object.keys(props).map(function (k) { return normName(props[k]); });
    var pick = cands.filter(function (c) { return c.suffix && vals.indexOf(normName(c.suffix)) >= 0; })[0] || cands.filter(function (c) { return !c.suffix; })[0];
    if (!pick) return null;
    if (!pick.d.componentSet) return pick.id;
    // a set: the variant whose values the props name; a value the set doesn't have means no match
    var want2 = [], ok = true;
    setProperties(pick.id).forEach(function (p) {
      var key = Object.keys(props).filter(function (k) { return normName(k) === normName(p.name); })[0];
      if (key === undefined) return;
      var v = p.values.filter(function (x) { return normName(x) === normName(props[key]); })[0];
      if (v === undefined) ok = false; else want2.push([p.name, v]);
    });
    if (!ok) return null;
    if (!want2.length) return defaultVariant(pick.id);
    var hit = variantsOf(pick.id).filter(function (v) { return want2.every(function (w) { return v.props.some(function (p) { return p[0] === w[0] && p[1] === w[1]; }); }); })[0];
    return hit ? hit.id : null;
  }
  function textOf(d) { var n = Array.isArray(d.nodes) && d.nodes.filter(function (x) { return x && x.t === "text"; })[0]; return n || null; }
  function readingOrder(a, b) { return Math.abs(num(a.y) - num(b.y)) > 4 ? num(a.y) - num(b.y) : num(a.x) - num(b.x); }
  function componentize(items, nodes) {
    var tags = {};
    nodes.forEach(function (n) {
      if (!n || !n.hc) return;
      var props = {};
      try { props = JSON.parse(n.hp || "{}") || {}; } catch (e) {}
      tags["conv-" + n.i] = { name: String(n.hc).slice(0, 60), props: props };
    });
    if (!Object.keys(tags).length) return { items: items, count: 0 };
    var byId = {}, kids = {};
    items.forEach(function (it) { byId[it.id] = it; if (it.parent) (kids[it.parent] = kids[it.parent] || []).push(it.id); });
    function below(id) { var out = [], q = (kids[id] || []).slice(); while (q.length) { var k = q.shift(); out.push(k); (kids[k] || []).forEach(function (c) { q.push(c); }); } return out; }
    var drop = new Set(), count = 0;
    items.forEach(function (it) {
      var tg = tags[it.id];
      if (!tg || drop.has(it.id) || it.kind !== "container") return;
      var mainId = mainForTag(tg.name, tg.props);
      var inner = below(it.id);
      // its visible text layers (not screen-reader text), and the main's, each placed relative to its top-left
      var copyTexts = inner.map(function (id) { return byId[id]; }).filter(function (d) { return d.kind === "frame" && textOf(d) && num(d.w) >= 3 && num(d.h) >= 3 && String(textOf(d).v || "").trim(); })
        .map(function (d) { return { d: d, x: num(d.x) - num(it.x), y: num(d.y) - num(it.y) }; });
      var mrec = mainId && allRecords().recs.get(mainId);
      var mainTexts = mainId ? subtreeRecords(mainId).filter(function (pr) { return pr[0] !== mainId && pr[1].kind === "frame" && textOf(pr[1]); })
        .map(function (pr) { return { id: pr[0], d: pr[1], x: num(pr[1].x) - num(mrec.x), y: num(pr[1].y) - num(mrec.y) }; }) : [];
      if (!mainId || copyTexts.length > mainTexts.length) { it.title = tg.name; return; }
      // pair each copied text with the main's nearest one in place and size
      function fsz(d) { return parseFloat((textOf(d).s || {})["font-size"]) || 14; }
      var pairs = [];
      copyTexts.forEach(function (c, ci) { mainTexts.forEach(function (m, mi) { pairs.push({ ci: ci, mi: mi, cost: Math.hypot(c.x - m.x, c.y - m.y) + 4 * Math.abs(fsz(c.d) - fsz(m.d)) }); }); });
      pairs.sort(function (a, b) { return a.cost - b.cost; });
      var cUsed = {}, mUsed = {}, ov = {};
      pairs.forEach(function (pr) {
        if (cUsed[pr.ci] || mUsed[pr.mi]) return;
        cUsed[pr.ci] = mUsed[pr.mi] = true;
        var m = mainTexts[pr.mi], cv = String(textOf(copyTexts[pr.ci].d).v || "");
        if (cv === String(textOf(m.d).v || "")) return;
        var nn = cloneJ(m.d.nodes);
        nn.forEach(function (x) { if (x && x.t === "text") x.v = cv; });
        ov[m.id] = { nodes: nn, title: cv.slice(0, 80) };
      });
      // text the copy doesn't have is hidden (a glyph like an icon's "i" stays)
      mainTexts.forEach(function (m, mi) { if (!mUsed[mi] && String(textOf(m.d).v || "").trim().length > 2) ov[m.id] = { hidden: true }; });
      inner.forEach(function (id) { drop.add(id); });
      Object.keys(it).forEach(function (k) { if (["id", "kind", "x", "y", "w", "h", "parent"].indexOf(k) < 0) delete it[k]; });
      it.instanceOf = mainId;
      it.overrides = ov;
      count++;
    });
    return { items: items.filter(function (it) { return !drop.has(it.id); }), count: count };
  }
  // Add converted items as new objects in one undo step; returns the new top frame's id
  function insertConverted(items) {
    var now = Date.now(), idMap = {}, topId = null;
    items.forEach(function (raw) { idMap[raw.id] = shapes ? shapes.doc().id : "local-" + (++localSeq); });
    items.forEach(function (raw, i) {
      var d = pickFields(raw, raw.kind);
      Object.keys(d).forEach(function (k) { if (d[k] === undefined) delete d[k]; });
      if (d.style && !Object.keys(d.style).length) delete d.style;
      if (d.parent) d.parent = idMap[d.parent];
      d.createdAt = now + i;
      var el = makeEl(d);
      boardsLayer.appendChild(nodeOf(el));
      var id = idMap[raw.id];
      if (!topId) topId = id;
      track(id, el);
      if (shapes) save(id, d, 0); else recordChange(id, JSON.parse(JSON.stringify(d)));
    });
    reorderAll();
    updateCount();
    scheduleLayers();
    return topId;
  }
  async function copyBoard(boardEl, btn) {
    if (!canWrite) { setStatus("error", "Only editors can copy artboards"); return; }
    var iframe = boardEl.querySelector("iframe");
    btn.disabled = true; btn.setAttribute("aria-busy", "true");
    var snap = await requestSnapshot(iframe);
    btn.disabled = false; btn.removeAttribute("aria-busy");
    if (!snap || !Array.isArray(snap.nodes)) { setStatus("error", "Couldn't copy: the artboard isn't ready yet"); return; }
    var b = boardEl._box;
    var title = (boardEl.querySelector(".board-label").textContent || "Code layer") + " copy";
    var clean = cleanSnapshot(snap);
    var data = {
      kind: "frame", title: title.slice(0, 80), createdAt: Date.now(),
      x: r1(b.x + b.w + 48), y: r1(b.y), w: b.w, h: b.h,
      nodes: clean.nodes
    };
    if (clean.fonts.length) data.fonts = clean.fonts;
    if (!data.nodes.length) { setStatus("error", "Couldn't copy: the artboard is empty"); return; }
    if (data.nodes.length > WINDOW) { setStatus("error", "Too much on screen to copy into one frame"); return; }
    var cz = componentize(convertNodes(data, { x: data.x, y: data.y, w: data.w, h: data.h }), clean.nodes);
    var top = insertConverted(cz.items);
    if (top && tool === "select") select(top);
    if (cz.count) { setHint(cz.count + (cz.count === 1 ? " component became an instance" : " components became instances")); scheduleInstances(); }
  }

  // ---------- old copies: one object holding a copied element tree; converted to real objects on sight ----------
  var migrating = new Set();   // old copies being converted here
  var canMigrate = false;      // set once we know this viewer can save
  var migrateQueue = Promise.resolve();
  function isOldCopy(data) { return data && data.kind === "frame" && !data.loose && Array.isArray(data.nodes); }
  // Every new object's id comes from the old copy's id, so two editors converting the same copy at once
  // write the same documents instead of two sets. Writes go out a few at a time (a burst of hundreds is
  // refused), and the old copy is deleted only once all of its parts have saved.
  function writeSlowly(ref, data, attempt) {
    return ref.set(data).catch(function (err) {
      var code = err && err.code;
      if ((code === "resource_exhausted" || code === "unavailable") && (attempt || 0) < 6) {
        return new Promise(function (r) { setTimeout(r, 400 * Math.pow(2, attempt || 0)); }).then(function () { return writeSlowly(ref, data, (attempt || 0) + 1); });
      }
      throw err;
    });
  }
  async function migrateOne(id, data, snapDocs) {
    var items = convertNodes(data, { x: num(data.x), y: num(data.y), w: num(data.w), h: num(data.h) });
    var top = items[0];
    ["parent", "z", "group", "hidden", "locked", "constraints"].forEach(function (k) { if (data[k] !== undefined) top[k] = data[k]; });
    var idMap = {}, now = num(data.createdAt) || Date.now();
    items.forEach(function (raw) { idMap[raw.id] = id + "-" + raw.id; });   // conv-top / conv-<node>
    var docs = items.map(function (raw, i) {
      var d = pickFields(raw, raw.kind);
      Object.keys(d).forEach(function (k) { if (d[k] === undefined) delete d[k]; });
      if (d.style && !Object.keys(d.style).length) delete d.style;
      if (d.parent) d.parent = idMap[d.parent] || d.parent;   // the top keeps the old copy's own parent
      if (typeof data.page === "string" && data.page) d.page = data.page;
      d.createdAt = now + i * 0.001;
      return { id: idMap[raw.id], data: d };
    });
    for (var i = 0; i < docs.length; i += 12) {   // parents come before their children
      await Promise.all(docs.slice(i, i + 12).map(function (x) { return writeSlowly(shapes.doc(x.id), x.data, 0); }));
    }
    // anything that sat inside the old copy's frame now sits in the new one
    var nested = snapDocs.filter(function (o) { var od = o.exists && o.data(); return od && od.parent === id; });
    for (var j = 0; j < nested.length; j++) await shapes.doc(nested[j].id).update({ parent: idMap[top.id] }).catch(function () {});
    gone.add(id);
    var old = els.get(id);
    if (old) { if (selectedId === id) select(null); nodeOf(old).remove(); els.delete(id); committed.delete(id); }
    await shapes.doc(id).delete();
  }
  function migrateOldCopies(snap) {
    if (!canMigrate || !canWrite || !shapes || !snap) return;
    snap.docs.forEach(function (doc) {
      if (!doc.exists || migrating.has(doc.id) || gone.has(doc.id)) return;
      var data = doc.data();
      if (!isOldCopy(data)) return;
      migrating.add(doc.id);
      var docs = snap.docs.slice();
      migrateQueue = migrateQueue.then(function () { return migrateOne(doc.id, data, docs); }).catch(function (err) {
        migrating.delete(doc.id);   // left as it was; the next snapshot or visit tries again, writing the same ids
        setStatus("error", "Couldn't convert an old copy: " + describe(err));
      });
    });
  }

  var KINDS = ["rect", "ellipse", "line", "path", "image", "board", "frame", "container"];
  function isBoxKind(k) { return k === "rect" || k === "ellipse" || k === "image"; }      // SVG x/y/width/height
  function isPathKind(k) { return k === "path" || k === "line"; }                       // SVG path with an offset
  function isHtmlKind(k) { return k === "board" || k === "frame" || k === "container"; } // HTML box in the boards layer
  function makeContainer(data) {
    var el = document.createElement("div");
    el.className = "board container";
    el._isBoard = true;
    el._isContainer = true;
    var label = document.createElement("div");
    label.className = "board-label";
    el.appendChild(label);
    var content = document.createElement("div");
    content.className = "content";
    el.appendChild(content);
    el._content = content;
    applyData(el, data);
    return el;
  }
  // The element that sits in the scene for an object (a path lives inside its own small <svg>)
  function nodeOf(el) { return el._wrap || el; }
  function makeEl(data) {
    var el;
    if (data.kind === "board") return makeBoard(data);
    if (data.kind === "frame") return makeFrame(data);
    if (data.kind === "container") return makeContainer(data);
    if (data.kind === "image") {
      el = document.createElement("img");
      el.className = "shape pic";
      el.alt = "";
      el.draggable = false;
      el.addEventListener("error", function () { imageFailed(el); });
      el.addEventListener("load", function () { el.classList.remove("broken"); });
    } else if (data.kind === "rect" || data.kind === "ellipse") {
      el = document.createElement("div");
      el.className = "shape box" + (data.kind === "ellipse" ? " ellipse" : "");
    } else {
      el = document.createElementNS(SVG, "path");
      el.setAttribute("class", "stroke");
      var wrap = document.createElementNS(SVG, "svg");
      wrap.setAttribute("class", "pathwrap");
      wrap.appendChild(el);
      el._wrap = wrap;
    }
    el._kind = data.kind === "rect" || data.kind === "ellipse" || data.kind === "line" || data.kind === "image" ? data.kind : "path";
    applyData(el, data);
    return el;
  }
  // A line's arrowhead is drawn as extra segments at its end point
  function lineD(el, d) {
    var data = el._data || {};
    if (data.kind !== "line" || !data.arrow) return d;
    var m = /^M(-?[\d.]+) (-?[\d.]+) L(-?[\d.]+) (-?[\d.]+)/.exec(d);
    if (!m) return d;
    var x1 = +m[1], y1 = +m[2], x2 = +m[3], y2 = +m[4];
    var a = Math.atan2(y2 - y1, x2 - x1), w = typeof data.width === "number" ? data.width : 2, L = Math.max(8, w * 4);
    var p = function (t) { return r1(x2 - L * Math.cos(a + t)) + " " + r1(y2 - L * Math.sin(a + t)); };
    return d + " M" + p(0.5) + " L" + r1(x2) + " " + r1(y2) + " L" + p(-0.5);
  }
  function setPathD(el, d) { el._d = d; el.setAttribute("d", lineD(el, d)); }
  var HEX = /^#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?$/;   // #rrggbb, or #rrggbbaa with opacity
  function strokeW(data) { return typeof data.strokeWidth === "number" && data.strokeWidth > 0 && data.strokeWidth <= 200 ? data.strokeWidth : 1; }
  // ---------- fills and effects ----------
  // data.fillType: absent = solid (data.fill), "gradient" (data.gradient {from, to, angle}), "image" (data.fillImage asset id, data.fillFit)
  function gradientOf(data) {
    var g = data.gradient;
    if (!g || typeof g !== "object" || !HEX.test(g.from || "") || !HEX.test(g.to || "")) return null;
    var a = typeof g.angle === "number" && isFinite(g.angle) ? g.angle : 180;
    return { from: g.from, to: g.to, angle: Math.round(((a % 360) + 360) % 360) };
  }
  var FILL_FITS = { cover: "center / cover no-repeat", contain: "center / contain no-repeat", tile: "0 0 / auto repeat" };
  function fillCss(data) {
    if (data.fill === "none" || data.fillHidden) return "transparent";
    if (data.fillType === "gradient") { var g = gradientOf(data); if (g) return "linear-gradient(" + g.angle + "deg, " + g.from + ", " + g.to + ")"; }
    if (data.fillType === "image" && ASSET_ID.test(data.fillImage || "")) {
      return (FILL_FITS[data.fillFit] || FILL_FITS.cover) + ' url("' + (fillImageUrls[data.fillImage] || "/_blob/" + data.fillImage) + '")';
    }
    return HEX.test(data.fill || "") ? data.fill : "";
  }
  // an image fill's /_blob/ path may not load in this view: ask the asset store for its URL once
  var fillImageUrls = {}, fillImageTried = {};
  function resolveFillImage(el, id) {
    if (fillImageTried[id]) return;
    fillImageTried[id] = true;
    var probe = new Image();
    probe.onerror = function () {
      assetUrlMap(false).then(function (m) {
        var u = m && m[id];
        if (!u || !/^(https:|\/|blob:)/.test(u)) return;
        fillImageUrls[id] = u;
        els.forEach(function (o) { if (o._data && o._data.fillImage === id) applyLook(o, o._data); });
      });
    };
    probe.src = "/_blob/" + id;
  }
  var EFFECT_TYPES = [["drop", "Drop shadow"], ["inner", "Inner shadow"], ["blur", "Layer blur"], ["bgblur", "Background blur"]];
  var OLD_SHADOW = { type: "drop", x: 0, y: 4, blur: 12, spread: 0, color: "#0000002e" };
  function clampN(v, lo, hi, d) { return typeof v === "number" && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; }
  // data.effects: [{type, x, y, blur, spread, color, hidden}]; the older data.shadow reads as one drop shadow
  function effectsOf(data) {
    if (Array.isArray(data.effects)) {
      return data.effects.slice(0, 8).filter(function (f) { return f && EFFECT_TYPES.some(function (t) { return t[0] === f.type; }); }).map(function (f) {
        return { type: f.type, x: clampN(f.x, -2000, 2000, 0), y: clampN(f.y, -2000, 2000, 4), blur: clampN(f.blur, 0, 1000, f.type === "drop" || f.type === "inner" ? 12 : 8),
          spread: clampN(f.spread, -1000, 1000, 0), color: HEX.test(f.color || "") ? f.color : "#00000040", hidden: !!f.hidden };
      });
    }
    return data.shadow ? [Object.assign({}, OLD_SHADOW)] : [];
  }
  function effectsCss(data, isImage) {
    var shadows = [], filters = [], backdrop = [];
    effectsOf(data).forEach(function (f) {
      if (f.hidden) return;
      if (f.type === "drop" || f.type === "inner") {
        if (isImage) { if (f.type === "drop") filters.push("drop-shadow(" + f.x + "px " + f.y + "px " + f.blur + "px " + f.color + ")"); }
        else shadows.push((f.type === "inner" ? "inset " : "") + f.x + "px " + f.y + "px " + f.blur + "px " + f.spread + "px " + f.color);
      } else if (f.type === "blur") filters.push("blur(" + f.blur / 2 + "px)");
      else if (!isImage) backdrop.push("blur(" + f.blur / 2 + "px)");
    });
    return { shadow: shadows.join(", "), filter: filters.join(" "), backdrop: backdrop.join(" ") };
  }
  function applyLook(el, data) {
    // components and instances are marked in purple (a frame made a component in place comes through here)
    if (el._isContainer) { el.classList.toggle("is-comp", !!data.component && !el._virtual); el.classList.toggle("is-inst", isInstanceData(data)); el.classList.toggle("is-set", !!data.componentSet && !el._virtual); }
    var k = data.kind;
    var radius = typeof data.radius === "number" && isFinite(data.radius) ? Math.max(0, Math.min(2000, data.radius)) : null;
    if (k === "rect" || k === "ellipse" || k === "container") {
      // clear the last exact CSS first: removing a longhand later would cut into the plain values
      (el._styleKeys || []).forEach(function (key) { el.style.removeProperty(key); });
      var hasStroke = HEX.test(data.stroke || "") && !data.strokeHidden;
      var sw = strokeW(data);
      el.style.background = fillCss(data);
      if (data.fillType === "image" && ASSET_ID.test(data.fillImage || "")) resolveFillImage(el, data.fillImage);
      if (k === "container") el.style.borderRadius = radius ? radius + "px" : "";
      else if (k === "rect") el.style.borderRadius = radius !== null ? radius + "px" : "";
      el.style.outline = hasStroke ? sw + "px " + (data.dash ? "dashed " : "solid ") + data.stroke : "";
      el.style.outlineOffset = hasStroke ? -sw + "px" : "";
      var fx = effectsCss(data, false);
      el.style.filter = fx.filter; el.style.backdropFilter = fx.backdrop; el.style.webkitBackdropFilter = fx.backdrop;
      if (k === "container") el.classList.toggle("noclip", data.clip === false);
      // exact CSS on top of the plain fields (a hidden fill or stroke hides the copied one too)
      var bst = boxStyleOf(data);
      if (data.fillHidden) BG_KEYS.forEach(function (key) { delete bst[key]; });   // copied elements keep fill "none" under their exact backgrounds
      if (data.strokeHidden) BORDER_KEYS.forEach(function (key) { delete bst[key]; });
      if (fx.shadow && bst["box-shadow"] && bst["box-shadow"] !== "none") bst["box-shadow"] = fx.shadow + ", " + bst["box-shadow"];
      el.style.boxShadow = fx.shadow;
      var keys = Object.keys(bst).filter(function (key) { return !(k === "ellipse" && RADIUS_KEYS.indexOf(key) >= 0); });
      keys.forEach(function (key) { el.style.setProperty(key, bst[key]); });
      el._styleKeys = keys;
      if (k === "container" && el._content) {
        // children are placed from the frame's outer edge, so the content box ignores its borders
        var bw = SIDES.map(function (sd) { return bst["border-" + sd + "-style"] && bst["border-" + sd + "-style"] !== "none" ? stylePx(bst, "border-" + sd + "-width") : 0; });
        el._content.style.inset = bw.some(function (v) { return v; }) ? bw.map(function (v) { return -v + "px"; }).join(" ") : "";
      }
    }
    if (k === "path" || k === "line") {
      el.style.stroke = HEX.test(data.color || "") ? data.color : "";
      el.style.fill = k === "path" && HEX.test(data.fill || "") ? data.fill : "";   // a closed pen shape may be filled
      var lw = typeof data.width === "number" && data.width > 0 && data.width <= 200 ? data.width : null;
      el.style.strokeWidth = lw !== null ? String(lw) : "";
      el.style.strokeDasharray = data.dash ? (lw || 3) * 3 + " " + (lw || 3) * 2.5 : "";
    }
    if (k === "rect" || k === "ellipse" || k === "image") {
      el.style.opacity = typeof data.opacity === "number" && data.opacity >= 0 && data.opacity < 1 ? String(data.opacity) : "";
    }
    if (k === "image") el.style.filter = effectsCss(data, true).filter;
    if (k === "frame") {
      el.style.borderRadius = typeof data.radius === "number" && data.radius > 0 && data.radius <= 2000 ? data.radius + "px" : "";
    }
    nodeOf(el).style.display = data.hidden ? "none" : "";
  }
  function applyData(el, data) {
    // an instance is drawn from its main component: keep its own record, draw the worked-out data
    // (the database hands out frozen objects: the instance keeps its own copy of its record)
    if (isInstanceData(data) && !effData.has(data)) { el._rec = cloneJ(data); data = instanceData(el._rec); el._effSig = JSON.stringify(data); }
    else if (!effData.has(data)) el._rec = null;
    var before = el._isContainer && el._box ? { x: el._box.x, y: el._box.y, layout: JSON.stringify((el._data && el._data.layout) || null) } : null;
    var wasEff = effData.has(data);
    el._data = Object.assign({}, data);
    if (wasEff) effData.add(el._data);
    applyLook(el, data);
    if (!isPathKind(data.kind)) {
      // boxes keep canvas coordinates; on screen they're placed relative to the frame that holds them
      el._box = { x: num(data.x), y: num(data.y), w: Math.max(data.kind === "image" || data.kind === "rect" || data.kind === "ellipse" ? 0 : 1, num(data.w)), h: Math.max(data.kind === "image" || data.kind === "rect" || data.kind === "ellipse" ? 0 : 1, num(data.h)) };
      positionEl(el);
      // A frame that moved or changed its layout (an undo, a redo, someone else's edit) places what's
      // inside it again from their saved positions. A flex layout shifts its items' contents in memory
      // only (layoutReadback), so when the frame goes back, their records haven't changed but where
      // they're drawn has; the next readback moves anything still laid out by flex.
      if (before && el._id && (before.x !== el._box.x || before.y !== el._box.y || before.layout !== JSON.stringify(data.layout || null)))
        descendantsOf(el._id).forEach(function (id) {
          var d = els.get(id), dd = d && d._data;
          if (!d || d === el || !dd) return;
          if (isPathKind(kindOf(d))) {
            d._dx = num(dd.dx); d._dy = num(dd.dy);
            if (d._dx || d._dy) d.setAttribute("transform", "translate(" + d._dx + " " + d._dy + ")"); else d.removeAttribute("transform");
          } else if (d._box) d._box = { x: num(dd.x), y: num(dd.y), w: d._box.w, h: d._box.h };
          positionEl(d);
        });
      var label = el.querySelector && el.querySelector(".board-label");
      if (label) label.textContent = typeof data.title === "string" ? data.title.slice(0, 80) : data.kind === "container" ? "Frame" : "Code layer";
      if (el._isBoard && typeof scheduleBoardTools === "function") scheduleBoardTools();
      if (data.kind === "frame" && el._body) syncFrameNodes(el, data);
      if (data.kind === "image" && typeof data.asset === "string" && ASSET_ID.test(data.asset) && el.dataset.asset !== data.asset) {
        el.dataset.asset = data.asset;
        el.src = "/_blob/" + data.asset;
      }
    } else {
      if (typeof data.d === "string" && /^[MLCZmlcz0-9 .\-]*$/.test(data.d)) setPathD(el, data.d);   // lines (pencil), curves and closed shapes (pen)
      // a moved stroke keeps its points and stores an offset
      el._dx = num(data.dx); el._dy = num(data.dy);
      if (el._dx || el._dy) el.setAttribute("transform", "translate(" + el._dx + " " + el._dy + ")");
      else el.removeAttribute("transform");
      positionEl(el);
    }
  }
  // ---------- the scene tree: place an object relative to the frame that holds it ----------
  function parentBox(el) { var c = containerOf(el); return c ? c._box : { x: 0, y: 0 }; }
  // ---------- flex layout ----------
  // A frame with data.layout = { dir, wrap, gap, justify, align, pad: [t, r, b, l] } lays out its children
  // with CSS flex. Any object may carry data.size = { w, h }: "fixed" | "fit" (a flex frame hugging its
  // content) | "fill" (grow inside a flex parent). data.absolute keeps a child out of the flow.
  function isFlexFrame(el) { return !!(el && el._isContainer && el._data && el._data.layout && typeof el._data.layout === "object"); }
  function sizeOf(el) { var z = el._data && el._data.size; return z && typeof z === "object" ? z : {}; }
  function isFlexItem(el) {
    if (!el || el._dragging || (el._data && el._data.absolute) || isPathKind(kindOf(el))) return false;
    return isFlexFrame(containerOf(el));
  }
  var JUSTIFY = { start: "flex-start", center: "center", end: "flex-end", between: "space-between" };
  var ALIGN = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" };
  function frameStyle(c) {
    var cs = c._content.style;
    if (!isFlexFrame(c)) {
      ["position", "display", "flexDirection", "flexWrap", "gap", "justifyContent", "alignItems", "padding", "boxSizing", "width", "height"].forEach(function (k) { cs[k] = ""; });
      return;
    }
    var L = c._data.layout, sz = sizeOf(c);
    var pad = Array.isArray(L.pad) && L.pad.length === 4 ? L.pad : [0, 0, 0, 0];
    cs.position = "relative"; cs.display = "flex"; cs.boxSizing = "border-box";
    cs.flexDirection = L.dir === "row" ? "row" : "column";
    cs.flexWrap = L.wrap ? "wrap" : "nowrap";
    cs.gap = Math.max(0, num(L.gap)) + "px";
    cs.justifyContent = JUSTIFY[L.justify] || "flex-start";
    cs.alignItems = ALIGN[L.align] || "flex-start";
    cs.padding = pad.map(function (v) { return Math.max(0, num(v)) + "px"; }).join(" ");
    cs.width = sz.w === "fit" ? "" : "100%";
    cs.height = sz.h === "fit" ? "" : "100%";
  }
  function positionEl(el) {
    var p = parentBox(el);
    if (el._wrap) { el._wrap.style.left = -p.x + "px"; el._wrap.style.top = -p.y + "px"; return; }
    var b = el._box;
    if (!b) return;
    var s = el.style, sz = sizeOf(el), hug = isFlexFrame(el);
    if (isFlexItem(el)) {
      // placed by the parent's flex layout; only its size is ours
      var row = containerOf(el)._data.layout.dir === "row";
      s.position = "relative"; s.left = ""; s.top = "";
      var fillMain = row ? sz.w === "fill" : sz.h === "fill", fillCross = row ? sz.h === "fill" : sz.w === "fill";
      s.flex = fillMain ? "1 1 0" : "0 0 auto";
      s.alignSelf = fillCross ? "stretch" : "";
      s.minWidth = fillMain && row ? "0" : ""; s.minHeight = fillMain && !row ? "0" : "";
      s.width = sz.w === "fill" || (hug && sz.w === "fit") ? "" : b.w + "px";
      s.height = sz.h === "fill" || (hug && sz.h === "fit") ? "" : b.h + "px";
    } else {
      s.position = ""; s.flex = ""; s.alignSelf = ""; s.minWidth = ""; s.minHeight = "";
      s.left = b.x - p.x + "px"; s.top = b.y - p.y + "px";
      s.width = hug && sz.w === "fit" ? "" : b.w + "px";
      s.height = hug && sz.h === "fit" ? "" : b.h + "px";
    }
    if (el._kind === "image") applyCrop(el, b, p, isFlexItem(el));
    applyRotation(el, b);
    if (el._isContainer) frameStyle(el);
  }
  // ---------- rotation: data.rotation in degrees, about the object's centre ----------
  function rotationOf(el) {
    var r = el && el._data && el._data.rotation;
    return typeof r === "number" && isFinite(r) && Math.abs(r) > 0.001 ? r : 0;
  }
  function canRotate(el) { return !!(el && el._box && !isPathKind(kindOf(el))); }
  function applyRotation(el, b) {
    var s = el.style, r = canRotate(el) ? rotationOf(el) : 0;
    if (!r) { s.transform = ""; s.transformOrigin = ""; return; }
    s.transform = "rotate(" + r + "deg)";
    // an image clipped to its crop is laid out at the whole picture's size: turn it about the crop's centre
    var c = el._kind === "image" && !VIEWBOX && cropOf(el._data);
    s.transformOrigin = c ? (c.x * (b.w / c.w) + b.w / 2) + "px " + (c.y * (b.h / c.h) + b.h / 2) + "px" : "50% 50%";
  }
  function rotPoint(px, py, cx, cy, deg) {
    var a = deg * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), dx = px - cx, dy = py - cy;
    return { x: cx + dx * cs - dy * sn, y: cy + dx * sn + dy * cs };
  }
  // the one selected object, when it's turned (resize handles and rotation work in its own frame)
  function selRotation() {
    if (multi.length || selectedNode !== null || !selectedId) return 0;
    var el = els.get(selectedId);
    return canRotate(el) ? rotationOf(el) : 0;
  }
  // ---------- image crop: data.crop = { x, y, w, h } as fractions of the whole picture ----------
  var VIEWBOX = !!(window.CSS && CSS.supports && CSS.supports("object-view-box", "inset(0px)"));
  function cropOf(d) {
    var c = d && d.crop;
    if (!c || !(c.w > 0 && c.h > 0) || !(c.x >= 0 && c.y >= 0)) return null;
    if (c.x === 0 && c.y === 0 && c.w === 1 && c.h === 1) return null;
    return c;
  }
  function applyCrop(el, b, p, flex) {
    var s = el.style, c = cropOf(el._data);
    s.objectViewBox = ""; s.clipPath = "";
    if (!c) return;
    var inset = (c.y * 100) + "% " + ((1 - c.x - c.w) * 100) + "% " + ((1 - c.y - c.h) * 100) + "% " + (c.x * 100) + "%";
    if (VIEWBOX) { s.objectViewBox = "inset(" + inset + ")"; return; }
    if (flex) return;   // no way to crop in place inside a flex layout here: shown whole
    // draw the whole picture and clip it to the crop, which sits exactly on the object's box
    var fw = b.w / c.w, fh = b.h / c.h;
    s.left = (b.x - c.x * fw - p.x) + "px"; s.top = (b.y - c.y * fh - p.y) + "px";
    s.width = fw + "px"; s.height = fh + "px";
    s.clipPath = "inset(" + inset + ")";
  }
  // Read where the browser put flex children (and how big hugging frames became) back into canvas
  // coordinates, so selection, snapping and hit-testing see the real layout. Whatever sits inside a
  // moved object moves with it.
  function layoutReadback() {
    var any = false;
    els.forEach(function (el) { if (isFlexFrame(el)) any = true; });
    if (!any) return;
    var L = boardsLayer.getBoundingClientRect(), order = [];
    (function walk(node) { objectsIn(node).forEach(function (el) { order.push(el); if (el._isContainer) walk(el._content); }); })(boardsLayer);
    // measure the layout itself: a turned object (or one inside a turned frame) would report its turned outline
    var turned = order.filter(function (el) { return el.style.transform; });
    turned.forEach(function (el) { el._tf = el.style.transform; el.style.transform = "none"; });
    var shifted = false;
    order.forEach(function (el) {
      if (!el._box || !(isFlexItem(el) || isFlexFrame(el))) return;
      var r = el.getBoundingClientRect();
      var nb = { x: r1((r.left - L.left) / cam.s), y: r1((r.top - L.top) / cam.s), w: r1(r.width / cam.s), h: r1(r.height / cam.s) };
      var b = el._box, dx = nb.x - b.x, dy = nb.y - b.y;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && Math.abs(nb.w - b.w) < 0.05 && Math.abs(nb.h - b.h) < 0.05) return;
      el._box = nb;
      if ((dx || dy) && el._isContainer) {
        descendantsOf(el._id).forEach(function (id) {
          var d = els.get(id);
          if (!d) return;
          if (d._box && !isPathKind(kindOf(d))) { d._box = { x: r1(d._box.x + dx), y: r1(d._box.y + dy), w: d._box.w, h: d._box.h }; }
          else if (isPathKind(kindOf(d))) { d._dx = r1((d._dx || 0) + dx); d._dy = r1((d._dy || 0) + dy); d.setAttribute("transform", "translate(" + d._dx + " " + d._dy + ")"); }
        });
        shifted = true;
      }
    });
    turned.forEach(function (el) { el.style.transform = el._tf; delete el._tf; });
    if (shifted) els.forEach(function (el) { if (el._wrap) positionEl(el); });
  }
  // a frame that moved or resized re-places everything inside it
  function positionTree(el) {
    positionEl(el);
    if (el._isContainer) descendantsOf(el._id).forEach(function (id) { var d = els.get(id); if (d) positionEl(d); });
  }

  // ---------- saving ----------
  function describe(err) {
    var code = err && err.code;
    if (code === "quota_exceeded") return "Canvas is full";
    if (code === "resource_exhausted") return "Saving too fast, slow down";
    if (code === "revoked" || code === "not_granted") return "Saving is off for this view";
    if (code === "invalid_argument") return "You can view but not save here";
    return "Couldn't save";
  }
  var listedOnce = new Set();   // ids the database has listed at least once
  function committedOnce(id) { return listedOnce.has(id); }
  // Writes still on their way to the database, per object: until they land, a snapshot can show an older
  // state (an earlier write's echo), and drawing it would flash the object back to where it was
  var inflight = new Map();
  function track1(id, p) {
    inflight.set(id, (inflight.get(id) || 0) + 1);
    var done = function () { var n = (inflight.get(id) || 1) - 1; if (n > 0) inflight.set(id, n); else inflight.delete(id); };
    p.then(done, done);
    return p;
  }
  function save(id, data, attempt) {
    if (!attempt) { stampPage(data); recordChange(id, JSON.parse(JSON.stringify(data))); }
    if (!committedOnce(id)) born.add(id);
    setStatus("saving", "Saving…");
    track1(id, shapes.doc(id).set(data)).catch(function (err) {
      if (err && err.code === "unavailable" && !attempt) {
        setTimeout(function () { save(id, data, 1); }, 600 + Math.random() * 900);
        return;
      }
      born.delete(id);
      var el = els.get(id);
      if (el) { nodeOf(el).remove(); els.delete(id); updateCount(); }
      setStatus("error", describe(err));
      if (err && err.code === "invalid_argument") setViewOnly();
    });
  }

  // ---------- stacking order (z), frames as containers, groups ----------
  // a snapshot of a box (frames and artboards hand out their live box, which moves during a drag)
  function copyBox(b) { return b ? { x: b.x, y: b.y, w: b.w, h: b.h } : null; }
  function zOf(el) { var d = el._data || {}; return typeof d.z === "number" ? d.z : num(d.createdAt); }
  // Keep the scene tree in step with the data: each object inside the frame that holds it,
  // siblings in z order. Only out-of-place elements move (moving an iframe reloads it).
  function reorderAll() {
    var parents = [boardsLayer];
    els.forEach(function (el) {
      var n = nodeOf(el);
      n._obj = el;
      var c = containerOf(el), target = c ? c._content : boardsLayer;
      if (n.parentNode !== target) target.appendChild(n);
      if (el._isContainer) parents.push(el._content);
    });
    parents.forEach(function (node) {
      var want = objectsIn(node).sort(function (a, b) { return zOf(a) - zOf(b) || (a._uid || 0) - (b._uid || 0); });
      for (var i = 0; i < want.length; i++) {
        var cur = objectsIn(node)[i];
        if (cur !== want[i]) node.insertBefore(nodeOf(want[i]), nodeOf(cur));
      }
    });
    els.forEach(positionEl);
    layoutReadback();
  }
  function containerOf(el) {
    if (el && el._dropHost !== undefined) return el._dropHost;   // live parent while being dragged
    var pid = el && el._data && el._data.parent;
    var c = pid && els.get(pid);
    if (!c || !c._isContainer || c === el) return null;
    // ignore a parent that would make a loop (a frame inside its own child)
    for (var a = c, guard = 0; a && guard < 64; guard++) {
      var ap = a._data && a._data.parent, ae = ap && els.get(ap);
      if (ae === el) return null;
      a = ae && ae._isContainer ? ae : null;
    }
    return c;
  }
  function descendantsOf(cid) {
    var out = [], queue = [cid], seen = new Set([cid]);
    while (queue.length) {
      var id = queue.shift();
      childrenOf(id).forEach(function (k) { if (!seen.has(k)) { seen.add(k); out.push(k); queue.push(k); } });
    }
    return out;
  }
  function childrenOf(cid) {
    var out = [];
    els.forEach(function (el, id) { if (el._data && el._data.parent === cid && id !== cid) out.push(id); });
    return out;
  }
  // ---------- components ----------
  // A main component is a frame with data.component. An instance is a frame with data.instanceOf (the
  // main's id) and data.overrides; its own record holds only where it is (INST_OWN). Its layers aren't
  // stored: they're drawn from the main's records as virtual objects with ids "<instance>~<layer>" (a
  // nested instance adds "~<layer>" again), so an edit to the main shows in every instance at once.
  // An edit to a virtual layer is saved on the outermost instance as an override, keyed by the layer's
  // path below it ("<layer>", or "<nested instance layer>~<layer>"); "self" holds the instance's own look.
  var INST_OWN = { kind: 1, x: 1, y: 1, w: 1, h: 1, parent: 1, z: 1, rotation: 1, page: 1, createdAt: 1, group: 1, locked: 1, hidden: 1,
    constraints: 1, size: 1, absolute: 1, instanceOf: 1, overrides: 1, propValues: 1 };
  // what an instance can't change in a layer: where it sits and how it's laid out (as in Figma)
  var NO_OVERRIDE = { componentSet: 1, kind: 1, x: 1, y: 1, w: 1, h: 1, d: 1, dx: 1, dy: 1, parent: 1, z: 1, rotation: 1, layout: 1, size: 1, constraints: 1,
    absolute: 1, group: 1, locked: 1, component: 1, instanceOf: 1, overrides: 1, createdAt: 1, page: 1, loose: 1, props: 1, bind: 1, propValues: 1 };
  var effData = new WeakSet();   // data objects already worked out for an instance (applyData takes them as they are)
  function isInstanceData(d) { return !!(d && typeof d.instanceOf === "string" && d.instanceOf); }
  function isMain(el) { return !!(el && !el._virtual && el._isContainer && el._data && el._data.component); }
  function isInstance(el) { return !!(el && el._rec && isInstanceData(el._rec)); }
  function cloneJ(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }
  function applyOv(target, ov) {
    if (!ov || typeof ov !== "object") return;
    Object.keys(ov).forEach(function (k) { if (NO_OVERRIDE[k] && !(k === "w" || k === "h")) return; if (ov[k] === null) delete target[k]; else target[k] = cloneJ(ov[k]); });
  }
  // Every shape record by id: the database's (all pages), with what's drawn here on top (it may be newer)
  var compRecs = null;
  function allRecords() {
    if (compRecs) return compRecs;
    var recs = new Map(), kids = new Map();
    if (lastSnap) lastSnap.docs.forEach(function (doc) { if (doc.exists && !gone.has(doc.id)) { var d = doc.data(); if (d && KINDS.indexOf(d.kind) >= 0) recs.set(doc.id, d); } });
    els.forEach(function (el, id) { if (!el._virtual && el._data) recs.set(id, liveData(el)); });
    gone.forEach(function (id) { recs.delete(id); });
    recs.forEach(function (d, id) { if (d.parent) { var a = kids.get(d.parent); if (!a) kids.set(d.parent, a = []); a.push(id); } });
    compRecs = { recs: recs, kids: kids };
    setTimeout(function () { compRecs = null; }, 0);
    return compRecs;
  }
  function mainRecord(id) {
    var r = id && allRecords().recs.get(id);
    return r && r.component && r.kind === "container" ? r : null;
  }
  // An instance's look: its main's (less where the main sits), then its own fields, then its "self" overrides
  function instanceData(rec) {
    var m = mainRecord(rec.instanceOf), e = {};
    if (m) Object.keys(m).forEach(function (k) { if (!INST_OWN[k] && k !== "component" && k !== "props") e[k] = cloneJ(m[k]); });
    Object.keys(rec).forEach(function (k) { if (INST_OWN[k]) e[k] = cloneJ(rec[k]); });
    if (!m && !e.title) e.title = "Instance";
    var ms = m && m.parent && allRecords().recs.get(m.parent);
    if (ms && ms.componentSet && !(rec.overrides && rec.overrides.self && rec.overrides.self.title)) e.title = ms.title || e.title;   // an instance of a variant is named for its set
    applyOv(e, rec.overrides && rec.overrides.self);
    e.kind = "container";
    effData.add(e);
    return e;
  }
  // The virtual layers of an instance at box ibox, from main record id; ovStack lists the override maps
  // that apply at this depth (outermost last) and the key prefix each uses
  function buildLayers(instId, ibox, mainId, ovStack, depth, mains, page, rootId, keyPrefix, out, pvals) {
    var all = allRecords(), main = mainRecord(mainId);
    if (!main || depth > 6 || mains.has(mainId)) return;   // a component can't contain an instance of itself
    mains = new Set(mains); mains.add(mainId);
    var info = {}; info[mainId] = { vid: instId, mbox: { x: num(main.x), y: num(main.y), w: num(main.w), h: num(main.h) }, vbox: ibox, flex: !!(main.layout && typeof main.layout === "object") };
    var queue = [mainId];
    while (queue.length) {
      var pid = queue.shift(), pinfo = info[pid];
      (all.kids.get(pid) || []).forEach(function (cid) {
        var src = all.recs.get(cid);
        if (!src || cid === mainId) return;
        var d = cloneJ(src), vid = instId + "~" + cid, key = keyPrefix + cid;
        delete d.component;
        var offx = pinfo.vbox.x - pinfo.mbox.x, offy = pinfo.vbox.y - pinfo.mbox.y, nb = null;
        if (isPathKind(d.kind)) { d.dx = r1(num(d.dx) + offx); d.dy = r1(num(d.dy) + offy); }
        else {
          var b = { x: num(d.x), y: num(d.y), w: num(d.w), h: num(d.h) };
          var resized = Math.abs(pinfo.vbox.w - pinfo.mbox.w) > 0.05 || Math.abs(pinfo.vbox.h - pinfo.mbox.h) > 0.05;
          nb = resized && !pinfo.flex ? constrainBox({ _data: d }, b, pinfo.mbox, pinfo.vbox) : { x: r1(b.x + offx), y: r1(b.y + offy), w: b.w, h: b.h };
          d.x = nb.x; d.y = nb.y; d.w = nb.w; d.h = nb.h;
        }
        d.parent = pinfo.vid; d.page = page;
        var nestedOv = isInstanceData(d) ? (d.overrides && typeof d.overrides === "object" ? d.overrides : {}) : null;
        if (nestedOv) { d.overrides = cloneJ(nestedOv); d.overrides.self = d.overrides.self || {}; }
        ovStack.forEach(function (o) {
          var ov = o.map && o.map[o.prefix + cid];
          if (!ov) return;
          if (nestedOv) Object.assign(d.overrides.self, cloneJ(ov)); else applyOv(d, ov);
          if (ov.w !== undefined && d.kind === "frame" && d.loose) d.w = ov.w;
          if (ov.h !== undefined && d.kind === "frame" && d.loose) d.h = ov.h;
        });
        applyProps(d, mainId, pvals);   // the instance's property values come last
        out.push({ vid: vid, data: d, root: rootId, key: key, src: cid });
        if (nestedOv) {
          var stack = [{ map: nestedOv, prefix: "" }].concat(ovStack.map(function (o) { return { map: o.map, prefix: o.prefix + cid + "~" }; }));
          buildLayers(vid, nb || ibox, d.instanceOf, stack, depth + 1, mains, page, rootId, key + "~", out, d.propValues);
        } else if (d.kind === "container") {
          info[cid] = { vid: vid, mbox: { x: num(src.x), y: num(src.y), w: num(src.w), h: num(src.h) }, vbox: nb, flex: !!(src.layout && typeof src.layout === "object") };
          queue.push(cid);
        }
      });
    }
  }
  // Bring every instance's virtual layers in line with its main and overrides
  var instTimer = 0;
  function scheduleInstances() { if (!instTimer) instTimer = setTimeout(function () { instTimer = 0; syncInstances(); }, 0); }
  function syncInstances() {
    compRecs = null;
    var roots = [], keep = new Set(), changed = false;
    els.forEach(function (el) { if (!el._virtual && isInstance(el)) roots.push(el); });
    roots.forEach(function (root) {
      var rec = root._rec, eff = instanceData(rec), es = JSON.stringify(eff);
      if (root._effSig !== es) { applyData(root, rec); changed = true; }
      var want = [];
      buildLayers(root._id, root._box, rec.instanceOf, [{ map: rec.overrides || {}, prefix: "" }], 0, new Set(), pageOfData(rec), root._id, "", want, rec.propValues);
      want.forEach(function (w) {
        keep.add(w.vid);
        var v = els.get(w.vid), js = JSON.stringify(w.data);
        if (v && !v._virtual) return;   // a real object already has this id (shouldn't happen)
        if (!v) {
          v = makeEl(w.data);
          v._virtual = { root: w.root, key: w.key, src: w.src };
          track(w.vid, v);
          boardsLayer.appendChild(nodeOf(v));
          changed = true;
        } else if (v._vsig !== js) { applyData(v, w.data); changed = true; }
        v._virtual = { root: w.root, key: w.key, src: w.src };
        v._vsig = js;
        if (isInstanceData(w.data)) v._rec = null;   // a nested instance's record is the main's, drawn here
      });
    });
    els.forEach(function (el, id) {
      if (el._virtual && !keep.has(id)) { if (liveBoard === el) setLive(null); nodeOf(el).remove(); els.delete(id); changed = true; if (selectedId === id) selectedId = null; }
    });
    if (changed) { reorderAll(); updateSelection(); scheduleLayers(); propsSig = ""; scheduleProps(); }
  }
  // The real instance a virtual layer belongs to
  function instanceRoot(el) { return el && el._virtual ? els.get(el._virtual.root) || null : null; }
  function compish(el) { return !!(el && (isMain(el) || isSet(el) || el._virtual || (el._data && isInstanceData(el._data)))); }
  // A click on a layer inside an instance picks the instance, unless something inside it is already
  // selected (then layers inside it pick directly); a double-click steps inside
  function pickInInstance(id) {
    var el = id && els.get(id);
    if (!el || !el._virtual) return id;
    var cur = selectedId && els.get(selectedId);
    if (cur && cur._virtual && cur._virtual.root === el._virtual.root) return id;
    return el._virtual.root;
  }
  // Which fields of a patch an instance layer can take as overrides (a text layer can grow with its text)
  function overridable(el, patch) {
    var out = null, loose = kindOf(el) === "frame" && el._loose;
    Object.keys(patch).forEach(function (k) {
      if (NO_OVERRIDE[k] && !(loose && (k === "w" || k === "h"))) return;
      (out = out || {})[k] = patch[k];
    });
    return out;
  }
  function setOverrides(root, ov) {
    Object.keys(ov).forEach(function (k) { if (!ov[k] || !Object.keys(ov[k]).length) delete ov[k]; });
    root._rec.overrides = ov;
    saveMove(root._id, { overrides: ov }, 0);
    scheduleInstances();
  }
  function writeOverride(root, key, fields) {
    var ov = cloneJ(root._rec.overrides || {}), cur = ov[key] || (ov[key] = {});
    Object.keys(fields).forEach(function (k) { cur[k] = cloneJ(fields[k]); });
    setOverrides(root, ov);
  }
  // Saves aimed at a component layer go where they belong: a virtual layer's to its instance's
  // overrides; an instance's look to its "self" overrides. True when handled here.
  function routeComponentWrite(id, patch) {
    var el = els.get(id);
    if (!el) return false;
    if (el._virtual) {
      var root = instanceRoot(el);
      var ok = root && isInstance(root) && overridable(el, patch);
      if (ok) writeOverride(root, el._virtual.key, ok); else scheduleInstances();   // snap back what can't change
      return true;
    }
    if (!isInstance(el)) return false;
    var own = null, look = null;
    Object.keys(patch).forEach(function (k) { if (INST_OWN[k]) (own = own || {})[k] = patch[k]; else if (k !== "component") (look = look || {})[k] = patch[k]; });
    if (own) Object.keys(own).forEach(function (k) { if (own[k] === null) delete el._rec[k]; else el._rec[k] = cloneJ(own[k]); });
    if (look) {
      var ov = cloneJ(el._rec.overrides || {}), self = ov.self || (ov.self = {});
      Object.keys(look).forEach(function (k) { self[k] = cloneJ(look[k]); });
      el._rec.overrides = ov;
      own = own || {}; own.overrides = ov;
    }
    if (own) { if ("overrides" in own) saveWhole(id); else saveMoveRaw(id, own); scheduleInstances(); }
    return true;
  }
  // The database merges nested objects on update, so an override taken away would stay there:
  // a change to an instance's overrides writes its whole record
  function saveWhole(id) {
    var el = els.get(id);
    if (!el) return;
    var d = liveData(el);
    if (shapes && String(id).indexOf("local-") !== 0 && !uploadingIds.has(id)) save(id, d, 0); else recordChange(id, d);
  }
  // ---------- variants: a component set is a frame (data.componentSet) holding only main components,
  // each named for its property values ("Size=Large, State=Hover"), as in Figma. The top-left one is
  // the default. An instance of any of them can switch to another; its changes carry over to layers
  // with the same names.
  function isSetData(d) { return !!(d && d.componentSet && d.kind === "container"); }
  function isSet(el) { return !!(el && !el._virtual && el._isContainer && el._data && el._data.componentSet); }
  function setOfMain(mainId) {
    var m = allRecords().recs.get(mainId), p = m && m.parent && allRecords().recs.get(m.parent);
    return p && isSetData(p) ? m.parent : null;
  }
  function parseVariant(title) {
    var out = [];
    String(title || "").split(",").forEach(function (part) {
      var i = part.indexOf("=");
      if (i > 0) out.push([part.slice(0, i).trim(), part.slice(i + 1).trim()]);
    });
    return out;
  }
  function variantTitle(props) { return props.map(function (p) { return p[0] + "=" + p[1]; }).join(", "); }
  function variantsOf(setId) {
    var all = allRecords(), out = [];
    (all.kids.get(setId) || []).forEach(function (id) { var d = all.recs.get(id); if (d && d.component) out.push({ id: id, d: d, props: parseVariant(d.title) }); });
    out.sort(function (a, b) {   // reading order: rows top to bottom, left to right within a row
      var ay = num(a.d.y), by = num(b.d.y), sameRow = ay <= by + num(b.d.h) && by <= ay + num(a.d.h);
      return sameRow ? num(a.d.x) - num(b.d.x) : ay - by;
    });
    return out;
  }
  function defaultVariant(setId) { var v = variantsOf(setId); return v.length ? v[0].id : null; }
  // the set's properties, each with its values in the order they first appear
  function setProperties(setId) {
    var props = [], byName = {};
    variantsOf(setId).forEach(function (v) {
      v.props.forEach(function (p) {
        var e = byName[p[0]];
        if (!e) { e = byName[p[0]] = { name: p[0], values: [] }; props.push(e); }
        if (e.values.indexOf(p[1]) < 0) e.values.push(p[1]);
      });
    });
    return props;
  }
  // the variant to switch to when one property changes: an exact match, else the closest one with it
  function findVariant(setId, current, name, value) {
    var want = {}; current.forEach(function (p) { want[p[0]] = p[1]; }); want[name] = value;
    var best = null, bestScore = -1;
    variantsOf(setId).forEach(function (v) {
      var has = {}; v.props.forEach(function (p) { has[p[0]] = p[1]; });
      if (has[name] !== value) return;
      var score = 0; Object.keys(want).forEach(function (k) { if (has[k] === want[k]) score++; });
      if (score > bestScore) { best = v.id; bestScore = score; }
    });
    return best;
  }
  // Each layer of a main component by its path of names, so changes can follow a layer to another variant
  function layerPaths(mainId) {
    var all = allRecords(), byPath = {}, byId = {};
    (function walk(pid, prefix) {
      var seen = {};
      (all.kids.get(pid) || []).slice().sort(function (a, b) { return zOfRec(all.recs.get(a)) - zOfRec(all.recs.get(b)); }).forEach(function (id) {
        var d = all.recs.get(id); if (!d) return;
        var nm = (d.kind === "frame" && d.loose) ? "text" : (d.name || d.title || d.kind);
        var n = seen[nm] = (seen[nm] || 0) + 1;
        var path = prefix + "/" + nm + "#" + n;
        byPath[path] = id; byId[id] = path;
        if (d.kind === "container" && !isInstanceData(d)) walk(id, path);
      });
    })(mainId, "");
    return { byPath: byPath, byId: byId };
  }
  function zOfRec(d) { return d ? (typeof d.z === "number" ? d.z : num(d.createdAt)) : 0; }
  // Switch an instance to another variant, carrying its changes to the layers with the same names
  function switchVariant(inst, newMainId) {
    if (!isInstance(inst) || !canWrite) return;
    var rec = cloneJ(inst._rec), oldMain = rec.instanceOf;
    if (newMainId === oldMain) return;
    var m = mainRecord(newMainId);
    if (!m) return;
    var from = layerPaths(oldMain), to = layerPaths(newMainId), ov = rec.overrides || {}, nov = {};
    Object.keys(ov).forEach(function (key) {
      if (key === "self") { nov.self = ov.self; return; }
      var parts = key.split("~"), path = from.byId[parts[0]], nid = path && to.byPath[path];
      if (nid) { parts[0] = nid; nov[parts.join("~")] = ov[key]; }
    });
    rec.instanceOf = newMainId; rec.overrides = nov;
    rec.w = num(m.w); rec.h = num(m.h);
    if (m.size) rec.size = cloneJ(m.size); else delete rec.size;
    applyData(inst, rec);
    saveWhole(inst._id);
    scheduleInstances();
    propsSig = ""; scheduleProps(); updateSelection();
  }
  // "Combine as variants": main components into one set, which hugs them with a margin
  function combineAsVariants(ids) {
    if (!canWrite) return;
    var mains = ids.map(function (id) { return els.get(id); }).filter(function (el) { return isMain(el) && !setOfMain(el._id); });
    if (mains.length < 2) return;
    var u = unionBox(mains.map(function (el) { return el._id; })), pad = 20;
    var parents = mains.map(function (el) { var c = containerOf(el); return c ? c._id : null; });
    var parent = parents.every(function (q) { return q === parents[0]; }) ? parents[0] : null;
    var base = String(mains[0]._data.title || "Component").split("=").pop().split(",")[0].trim().replace(/\s+\d+$/, "") || "Component";
    var data = { kind: "container", componentSet: true, title: base, fill: "none", clip: false, createdAt: Date.now(),
      z: mains.reduce(function (mz, el) { return Math.max(mz, zOf(el)); }, 0),
      x: r1(u.x - pad), y: r1(u.y - pad), w: r1(u.w + pad * 2), h: r1(u.h + pad * 2) };
    if (parent) data.parent = parent;
    var el = makeEl(data), id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    boardsLayer.appendChild(nodeOf(el)); track(id, el); persist(id, data);
    mains.forEach(function (m, i) {
      var t = String(m._data.title || "");
      var patch = { parent: id };
      if (t.indexOf("=") < 0) patch.title = "Property 1=" + (i ? "Variant" + (i + 1) : "Default");
      setField(m._id, patch);
      if (patch.title) { var lab = m.querySelector(".board-label"); if (lab) lab.textContent = patch.title; }
    });
    reorderAll(); select(id); scheduleInstances(); scheduleLayers(); propsSig = ""; scheduleProps();
  }
  // "Add variant": a copy of the last variant below it (a lone component first becomes a set of one)
  var pasteKeepMains = false;
  function addVariant(setOrMainId) {
    if (!canWrite) return;
    var setId = isSetData(allRecords().recs.get(setOrMainId)) ? setOrMainId : setOfMain(setOrMainId);
    if (!setId) {
      var lone = els.get(setOrMainId);
      if (!isMain(lone)) return;
      var t = String(lone._data.title || "Component");
      var pad = 20, b = lone._box;
      var sdata = { kind: "container", componentSet: true, title: t.split("=").pop().trim() || "Component", fill: "none", clip: false, createdAt: Date.now(), z: zOf(lone),
        x: r1(b.x - pad), y: r1(b.y - pad), w: r1(b.w + pad * 2), h: r1(b.h + pad * 2) };
      var lp = containerOf(lone); if (lp) sdata.parent = lp._id;
      var sel = makeEl(sdata); setId = shapes ? shapes.doc().id : "local-" + (++localSeq);
      boardsLayer.appendChild(nodeOf(sel)); track(setId, sel); persist(setId, sdata);
      var patch = { parent: setId }; if (t.indexOf("=") < 0) patch.title = "Property 1=Default";
      setField(lone._id, patch);
      reorderAll();
    }
    compRecs = null;   // the component just moved into the set
    var vs = variantsOf(setId), last = vs[vs.length - 1];
    if (!last) return;
    var bottom = vs.reduce(function (mb, v) { return Math.max(mb, num(v.d.y) + num(v.d.h)); }, 0);
    // copy the last variant's records as a new main component, placed below the others
    var items = subtreeRecords(last.id).map(function (pair) { var it = cloneJ(pair[1]); it.id = pair[0]; return it; });
    var dy = bottom + 20 - num(last.d.y);
    items.forEach(function (it) { if (isPathKind(it.kind)) it.dy = num(it.dy) + dy; else it.y = num(it.y) + dy; });
    var props = last.props.length ? last.props.map(function (p) { return p.slice(); }) : [["Property 1", "Default"]];
    props[0][1] = "Variant" + (vs.length + 1);
    items[0].title = variantTitle(props);
    pasteKeepMains = true;
    try { pasteItems(items, 0); } finally { pasteKeepMains = false; }
    var newId = selectedId;
    compRecs = null;
    // the set grows to hold it
    var sEl = els.get(setId);
    if (sEl) { var need = bottom + 20 + num(last.d.h) + 20 - sEl._box.y; if (need > sEl._box.h) setField(setId, { h: r1(need) }); }
    reorderAll(); scheduleInstances();
    if (newId) select(newId);
  }
  // Rename one property's value on a variant
  function setVariantValue(mainId, name, value) {
    var el = els.get(mainId);
    if (!el || !canWrite) return;
    var props = parseVariant(el._data.title);
    var hit = false;
    props.forEach(function (p) { if (p[0] === name) { p[1] = value; hit = true; } });
    if (!hit) props.push([name, value]);
    commitTitle(el, variantTitle(props));
    scheduleInstances(); propsSig = ""; scheduleProps();
  }
  function goToRecord(id) {
    var d = allRecords().recs.get(id);
    if (!d) return;
    var pg = pageOfData(d);
    if (pg !== currentPage) { switchPage(pg); setTimeout(function () { if (els.get(id)) { select(id); zoomToSelection(); } }, 300); return; }
    select(id); zoomToSelection();
  }
  function propSelect(row, label, values, current, onPick) {
    var f = document.createElement("label"); f.className = "pfield vprop";
    var l = document.createElement("span"); l.className = "pfield-l"; l.textContent = label; f.appendChild(l);
    var sel = document.createElement("select"); sel.disabled = !canWrite;
    values.forEach(function (v) { var o = document.createElement("option"); o.value = v; o.textContent = v; if (v === current) o.selected = true; sel.appendChild(o); });
    sel.addEventListener("change", function () { onPick(sel.value); });
    f.appendChild(sel); row.appendChild(f);
  }
  // The panel sections for a set, a variant, and an instance of a variant
  function variantSection(el) {
    if (isSet(el)) {
      var sec = pSec("Component set");
      setProperties(el._id).forEach(function (p) {
        var r = document.createElement("div"); r.className = "ovrow";
        var t = document.createElement("span"); t.textContent = p.name + ": " + p.values.join(", ");
        r.appendChild(t); sec.appendChild(r);
      });
      compButton(pRow(sec), "Add variant", function () { addVariant(el._id); }, true);
      return true;
    }
    if (isMain(el) && setOfMain(el._id)) {
      var sec2 = pSec("Variant");
      parseVariant(el._data.title).forEach(function (p) {
        var row = pRow(sec2);
        var f = document.createElement("label"); f.className = "pfield vprop";
        var l = document.createElement("span"); l.className = "pfield-l"; l.textContent = p[0]; f.appendChild(l);
        var inp = document.createElement("input"); inp.type = "text"; inp.value = p[1]; inp.disabled = !canWrite;
        inp.addEventListener("change", function () { var v = inp.value.trim(); if (v) setVariantValue(el._id, p[0], v); });
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter") inp.blur(); });
        f.appendChild(inp); row.appendChild(f);
      });
      var r2 = pRow(sec2);
      compButton(r2, "Add variant", function () { addVariant(el._id); });
      compButton(r2, "Select set", function () { select(setOfMain(el._id)); });
      return true;
    }
    return false;
  }
  function instanceVariantRows(sec, root) {
    var mid = root._rec.instanceOf, setId = setOfMain(mid);
    if (!setId) return;
    var m = mainRecord(mid), cur = parseVariant(m && m.title);
    setProperties(setId).forEach(function (p) {
      var have = cur.filter(function (c) { return c[0] === p.name; })[0];
      propSelect(pRow(sec), p.name, p.values, have ? have[1] : p.values[0], function (v) {
        var target = findVariant(setId, cur, p.name, v);
        if (target) switchVariant(root, target);
      });
    });
  }
  // ---------- component properties: defined on a main component (or its set) as data.props
  // [{ id, name, type: "boolean" | "text" | "swap" }], bound by its layers (data.bind
  // { visible, text, swap } = a property id), set on an instance in data.propValues { id: value }.
  // A property's default is what its layer has in the main: shown or hidden, its text, its component.
  var PROP_TYPES = [["boolean", "Boolean"], ["text", "Text"], ["swap", "Instance swap"]];
  function propOwnerId(mainId) { return setOfMain(mainId) || mainId; }
  function propDefs(mainId) {
    var o = mainId && allRecords().recs.get(propOwnerId(mainId));
    return o && Array.isArray(o.props) ? o.props.filter(function (p) { return p && typeof p.id === "string" && typeof p.name === "string"; }) : [];
  }
  function propDef(mainId, pid) { return propDefs(mainId).filter(function (p) { return p.id === pid; })[0] || null; }
  // apply an instance's property values to one of its layers (d is that layer's data, worked out so far)
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function applyProps(d, mainId, values) {
    var b = d.bind;
    if (!b || typeof b !== "object" || !values) return;
    if (b.visible && has(values, b.visible) && propDef(mainId, b.visible)) { if (values[b.visible] === false) d.hidden = true; else delete d.hidden; }
    if (b.text && has(values, b.text) && propDef(mainId, b.text) && typeof values[b.text] === "string" && Array.isArray(d.nodes)) {
      var tn = d.nodes.filter(function (n) { return n && n.t === "text"; })[0];
      if (tn) { tn.v = values[b.text]; d.title = values[b.text].slice(0, 80); }
    }
    if (b.swap && propDef(mainId, b.swap) && isInstanceData(d) && typeof values[b.swap] === "string" && mainRecord(values[b.swap])) d.instanceOf = values[b.swap];
  }
  // the main component a real layer belongs to (it, or the nearest one around it)
  function mainAround(el) {
    for (var c = el && containerOf(el); c; c = containerOf(c)) if (isMain(c)) return c._id;
    return null;
  }
  function newPropId() { return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function saveProps(mainId, list) { setField(propOwnerId(mainId), { props: list }); scheduleInstances(); propsSig = ""; scheduleProps(); }
  function bindLayer(el, slot, pid) {
    var b = Object.assign({ visible: null, text: null, swap: null }, (el._data && el._data.bind) || {});
    b[slot] = pid || null;   // null rather than a missing key: the database merges nested objects
    setField(el._id, { bind: b });
    scheduleInstances(); propsSig = ""; scheduleProps();
  }
  function addProp(mainId, type, name) {
    var list = propDefs(mainId).slice(), base = name || PROP_TYPES.filter(function (t) { return t[0] === type; })[0][1], nm = base, n = 2;
    while (list.some(function (p) { return p.name === nm; })) nm = base + " " + (n++);
    var p = { id: newPropId(), name: nm, type: type };
    list.push(p);
    saveProps(mainId, list);
    return p.id;
  }
  // Panel: a layer inside a main component binds its visibility, text or component to a property
  function layerPropSection(el) {
    var mainId = mainAround(el);
    if (!mainId || el._virtual || isMain(el)) return;
    var defs = propDefs(mainId), sec = pSec("Component property"), b = (el._data && el._data.bind) || {};
    var isText = kindOf(el) === "frame" && el._loose && (el._nodes || []).some(function (n) { return n && n.t === "text"; }), isInst = isInstance(el);
    function slotRow(slot, label, type, makeName) {
      var row = pRow(sec);
      var opts = [["", "None"]].concat(defs.filter(function (p) { return p.type === type; }).map(function (p) { return [p.id, p.name]; }));
      opts.push(["+", "New " + PROP_TYPES.filter(function (t) { return t[0] === type; })[0][1].toLowerCase() + " property…"]);
      propSelect(row, label, opts.map(function (o) { return o[1]; }), (opts.filter(function (o) { return o[0] && o[0] === b[slot]; })[0] || opts[0])[1], function (nm) {
        var o = opts.filter(function (x) { return x[1] === nm; })[0];
        if (!o) return;
        if (o[0] === "+") { var pid = addProp(mainId, type, makeName()); bindLayer(el, slot, pid); return; }
        bindLayer(el, slot, o[0] || null);
      });
    }
    slotRow("visible", "Visible", "boolean", function () { var n = objName(el); return "Show " + (n.length > 20 ? n.slice(0, 20).trim() + "\u2026" : n); });
    if (isText) slotRow("text", "Text", "text", function () { return (el._data && el._data.name) || "Text"; });
    if (isInst) slotRow("swap", "Instance", "swap", function () { return objName(el) || "Instance"; });
  }
  // Panel: a main component (or set) lists its properties: rename, default, delete
  function ownerPropSection(mainId) {
    var defs = propDefs(mainId), sec = pSec("Properties");
    if (!defs.length) {
      var e = document.createElement("div"); e.className = "ovrow note";
      var t = document.createElement("span"); t.textContent = "Select a layer inside to give it a property: show or hide it, set its text or swap its component.";
      e.appendChild(t); sec.appendChild(e);
      return;
    }
    defs.forEach(function (p) {
      var row = pRow(sec);
      var f = document.createElement("label"); f.className = "pfield vprop";
      var l = document.createElement("span"); l.className = "pfield-l"; l.textContent = p.type === "boolean" ? "Bool" : p.type === "text" ? "Text" : "Swap"; f.appendChild(l);
      var inp = document.createElement("input"); inp.type = "text"; inp.value = p.name; inp.disabled = !canWrite; inp.setAttribute("aria-label", "Property name");
      inp.addEventListener("change", function () { var v = inp.value.trim(); if (!v) return; saveProps(mainId, propDefs(mainId).map(function (q) { return q.id === p.id ? Object.assign({}, q, { name: v }) : q; })); });
      inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") inp.blur(); });
      f.appendChild(inp); row.appendChild(f);
      var del = document.createElement("button"); del.type = "button"; del.className = "picon"; del.textContent = "×"; del.title = "Delete property"; del.disabled = !canWrite;
      del.addEventListener("click", function () { saveProps(mainId, propDefs(mainId).filter(function (q) { return q.id !== p.id; })); });
      row.appendChild(del);
    });
  }
  // Panel: an instance sets its property values
  function instancePropRows(sec, root) {
    var mid = root._rec.instanceOf, defs = propDefs(mid), values = root._rec.propValues || {};
    if (!defs.length) return;
    defs.forEach(function (p) {
      var row = pRow(sec);
      if (p.type === "boolean") {
        row.remove();
        checkField(sec, p.name, function () { return has(values, p.id) ? values[p.id] !== false : boundShown(mid, p.id); }, function (v) { setPropValue(root, p.id, v); });
      } else if (p.type === "text") {
        var f2 = document.createElement("label"); f2.className = "pfield vprop";
        var l2 = document.createElement("span"); l2.className = "pfield-l"; l2.textContent = p.name; f2.appendChild(l2);
        var inp = document.createElement("input"); inp.type = "text"; inp.disabled = !canWrite;
        inp.value = typeof values[p.id] === "string" ? values[p.id] : boundText(mid, p.id);
        inp.addEventListener("change", function () { setPropValue(root, p.id, inp.value); });
        inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") inp.blur(); });
        f2.appendChild(inp); row.appendChild(f2);
      } else {
        var mains = [], recs = allRecords().recs;
        recs.forEach(function (d, id) { if (d.component && d.kind === "container") { var sid = d.parent && recs.get(d.parent) && recs.get(d.parent).componentSet ? d.parent : null; mains.push([id, (sid ? (recs.get(sid).title || "Set") + " / " : "") + (d.title || "Component")]); } });
        mains.sort(function (a, b) { return a[1].localeCompare(b[1]); });
        var cur = typeof values[p.id] === "string" ? values[p.id] : boundSwap(mid, p.id);
        if (!mains.some(function (m) { return m[0] === cur; })) mains.unshift(["", "\u2014"]);
        var curName = (mains.filter(function (m) { return m[0] === (cur || ""); })[0] || mains[0])[1];
        propSelect(row, p.name, mains.map(function (m) { return m[1]; }), curName, function (nm) {
          var m = mains.filter(function (x) { return x[1] === nm; })[0];
          if (m && m[0]) setPropValue(root, p.id, m[0]);
        });
      }
    });
  }
  function boundLayer(mainId, slot, pid) {
    var out = null;
    subtreeRecords(mainId).forEach(function (pair) { var b = pair[1].bind; if (!out && b && b[slot] === pid) out = pair[1]; });
    return out;
  }
  function boundText(mainId, pid) {
    var d = boundLayer(mainId, "text", pid), n = d && Array.isArray(d.nodes) && d.nodes.filter(function (x) { return x && x.t === "text"; })[0];
    return n ? String(n.v || "") : "";
  }
  function boundShown(mainId, pid) { var d = boundLayer(mainId, "visible", pid); return !(d && d.hidden); }
  function boundSwap(mainId, pid) { var d = boundLayer(mainId, "swap", pid); return d ? d.instanceOf : null; }
  function setPropValue(root, pid, value) {
    if (!isInstance(root) || !canWrite) return;
    var pv = cloneJ(root._rec.propValues || {}), p = propDef(root._rec.instanceOf, pid);
    pv[pid] = value;
    root._rec.propValues = pv;
    // the property's value wins over a change made to its layer by hand: that change goes
    if (p && p.type !== "swap") {
      var ov = cloneJ(root._rec.overrides || {}), slot = p.type === "boolean" ? "visible" : "text";
      subtreeRecords(root._rec.instanceOf).forEach(function (pair) {
        var b = pair[1].bind, o = ov[pair[0]];
        if (!b || b[slot] !== pid || !o) return;
        if (slot === "visible") delete o.hidden; else { delete o.nodes; delete o.title; }
        if (!Object.keys(o).length) delete ov[pair[0]];
      });
      root._rec.overrides = ov;
    }
    saveWhole(root._id);
    scheduleInstances(); propsSig = ""; scheduleProps();
  }
  // ---------- the Components tab: every main component on every page; drag one out to place an instance ----------
  var compsList = document.getElementById("comps-list"), filePanel = document.getElementById("file-panel"), tokensList = document.getElementById("tokens-list");
  var SIDE_TABS = { file: document.getElementById("tab-file"), comps: document.getElementById("tab-comps"), tokens: document.getElementById("tab-tokens") };
  var compsQueued = false, compsSig = "";
  function showSideTab(which) {
    if (!SIDE_TABS[which]) which = "file";
    Object.keys(SIDE_TABS).forEach(function (k) { SIDE_TABS[k].setAttribute("aria-selected", String(k === which)); SIDE_TABS[k].tabIndex = k === which ? 0 : -1; });
    filePanel.hidden = which !== "file"; compsList.hidden = which !== "comps"; tokensList.hidden = which !== "tokens";
    try { localStorage.setItem("hyspace.sideTab", which); } catch (e) {}
    if (which === "comps") { compsSig = ""; renderComps(); }
    if (which === "tokens") { tokensSig = ""; renderTokens(); }
  }
  Object.keys(SIDE_TABS).forEach(function (k) {
    SIDE_TABS[k].addEventListener("click", function () { showSideTab(k); });
    // arrow keys move between the tabs, as in any tab list
    SIDE_TABS[k].addEventListener("keydown", function (e) {
      var order = Object.keys(SIDE_TABS), i = order.indexOf(k), d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      var next = order[(i + d + order.length) % order.length];
      showSideTab(next); SIDE_TABS[next].focus();
    });
  });
  function scheduleComps() {
    scheduleTokens();
    if (compsQueued || compsList.hidden) return;
    compsQueued = true;
    setTimeout(function () { compsQueued = false; renderComps(); }, 120);
  }
  // the search box stays put while the cards are redrawn
  var compsQuery = "", compsGrid = null;
  function compsChrome() {
    if (compsGrid) return;
    var box = document.createElement("label"); box.className = "comps-search";
    box.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="M16 16l4.5 4.5"></path></svg>';
    var inp = document.createElement("input"); inp.type = "search"; inp.placeholder = "Search components"; inp.setAttribute("aria-label", "Search components");
    inp.addEventListener("input", function () { compsQuery = inp.value.trim().toLowerCase(); compsSig = ""; renderComps(); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Escape" && inp.value) { e.stopPropagation(); inp.value = ""; compsQuery = ""; compsSig = ""; renderComps(); } });
    box.appendChild(inp);
    compsList.appendChild(box);
    compsGrid = document.createElement("div");
    compsList.appendChild(compsGrid);
  }
  // A main component's records, the main first, parents before children
  function subtreeRecords(mainId) {
    var all = allRecords(), out = [], queue = [mainId];
    while (queue.length) {
      var id = queue.shift(), d = all.recs.get(id);
      if (!d) continue;
      out.push([id, d]);
      if (!isInstanceData(d) || id === mainId) (all.kids.get(id) || []).forEach(function (k) { queue.push(k); });
    }
    return out;
  }
  // A small drawing of a main component: a copy of it as drawn here (or of an instance of it), else
  // drawn from its records (positions as saved; code layers as outlines, nothing runs in a thumbnail)
  function compPreview(mainId, m) {
    var w = Math.max(1, num(m.w)), h = Math.max(1, num(m.h)), view = document.createElement("div");
    view.className = "cview"; view.style.width = w + "px"; view.style.height = h + "px";
    var live = els.get(mainId);
    if (!live || live._virtual) { live = null; els.forEach(function (el) { if (!live && !el._virtual && isInstance(el) && el._rec.instanceOf === mainId && el._box && Math.abs(el._box.w - w) < 0.5 && Math.abs(el._box.h - h) < 0.5) live = el; }); }
    if (live && live.isConnected) {
      var c = nodeOf(live).cloneNode(true);
      c.classList.remove("is-sel", "is-hov", "live");
      c.style.left = "0px"; c.style.top = "0px"; c.style.transform = "none"; c.style.position = "absolute";
      Array.prototype.forEach.call(c.querySelectorAll("iframe"), function (f) { var b = document.createElement("div"); b.style.cssText = "position:absolute;inset:0;background:#fff"; f.replaceWith(b); });
      view.appendChild(c);
    } else {
      var ox = num(m.x), oy = num(m.y);
      subtreeRecords(mainId).forEach(function (pair, i) {
        var d = cloneJ(pair[1]);
        delete d.parent; delete d.component;
        if (d.kind === "board" || isInstanceData(d)) {
          var bx = document.createElement("div"); bx.className = "cbox";
          bx.style.left = (num(d.x) - ox) + "px"; bx.style.top = (num(d.y) - oy) + "px"; bx.style.width = num(d.w) + "px"; bx.style.height = num(d.h) + "px";
          view.appendChild(bx);
          return;
        }
        if (isPathKind(d.kind)) { d.dx = num(d.dx) - ox; d.dy = num(d.dy) - oy; }
        else { d.x = num(d.x) - ox; d.y = num(d.y) - oy; }
        if (i === 0) delete d.layout;
        try { var pe = makeEl(d); view.appendChild(nodeOf(pe)); } catch (e) {}
      });
    }
    return view;
  }
  function fitPreview(view, card) {
    var w = parseFloat(view.style.width), h = parseFloat(view.style.height);
    var bw = card.clientWidth - 16, bh = card.clientHeight - 16;
    var k = Math.min(1, bw / w, bh / h);
    view.style.transform = "scale(" + k + ") translate(-50%, -50%)";
  }
  function renderComps() {
    if (compsList.hidden || !pageList.length) return;
    compsChrome();
    var mains = [];
    var recs = allRecords().recs;
    recs.forEach(function (d, id) {
      if (d.hidden) return;
      if (isSetData(d)) {
        var dv = defaultVariant(id), vd = dv && recs.get(dv);
        if (vd) mains.push({ id: dv, go: id, d: Object.assign({}, vd, { title: d.title || "Component set" }), page: pageOfData(d) });
        return;
      }
      if (d.component && d.kind === "container" && !(d.parent && isSetData(recs.get(d.parent)))) mains.push({ id: id, d: d, page: pageOfData(d) });
    });
    mains.sort(function (a, b) { return String(a.d.title || "Component").localeCompare(String(b.d.title || "Component")) || (a.id < b.id ? -1 : 1); });
    var total = mains.length;
    if (compsQuery) mains = mains.filter(function (m) { return String(m.d.title || "Component").toLowerCase().indexOf(compsQuery) >= 0; });
    // redraw when a component, or anything inside one, changes
    var sig = compsQuery + "|" + canWrite + "|" + currentPage + "|" + JSON.stringify(mains.map(function (m) { return [m.id, m.page, subtreeRecords(m.id)]; }));
    if (sig === compsSig) return;
    compsSig = sig;
    compsGrid.textContent = "";
    if (!mains.length) {
      var e = document.createElement("div"); e.className = "comps-empty";
      e.textContent = total ? "No components match \u201c" + compsQuery + "\u201d." : "No components yet. Select a frame and press \u2325\u2318K to make one.";
      compsGrid.appendChild(e);
      return;
    }
    var grid = document.createElement("div"), fits = [];
    grid.className = "comps-grid";
    compsGrid.appendChild(grid);
    mains.forEach(function (m) {
      var card = document.createElement("div"); card.className = "ccard";
      card.title = canWrite ? "Drag onto the canvas to place an instance. Click to go to the component." : "Click to go to the component";
      var thumb = document.createElement("div"); thumb.className = "cthumb";
      var view = compPreview(m.id, m.d);
      thumb.appendChild(view);
      var nm = document.createElement("div"); nm.className = "cname"; nm.textContent = m.d.title || "Component";
      card.appendChild(thumb); card.appendChild(nm);
      card.addEventListener("pointerdown", function (ev) { startCompDrag(ev, m.id, m.go); });
      grid.appendChild(card);
      fits.push([view, thumb]);
    });
    fits.forEach(function (f) { fitPreview(f[0], f[1]); });
  }
  var compDrag = null;
  function startCompDrag(ev, mainId, goId) {
    if (ev.button !== 0) return;
    ev.preventDefault();
    compDrag = { id: mainId, go: goId, sx: ev.clientX, sy: ev.clientY, ghost: null, moved: false };
    window.addEventListener("pointermove", moveCompDrag);
    window.addEventListener("pointerup", endCompDrag);
    window.addEventListener("pointercancel", endCompDrag);
  }
  function overSurface(x, y) { var r = surfaceRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }
  function moveCompDrag(ev) {
    var g = compDrag;
    if (!g || !canWrite) return;
    if (!g.moved && Math.hypot(ev.clientX - g.sx, ev.clientY - g.sy) < 4) return;
    g.moved = true;
    var m = mainRecord(g.id);
    if (!m) return;
    if (!g.ghost) {
      g.ghost = document.createElement("div"); g.ghost.className = "comp-ghost";
      var sid = setOfMain(g.id), sr = sid && allRecords().recs.get(sid);
    var t = document.createElement("span"); t.textContent = (sr && sr.title) || m.title || "Component"; g.ghost.appendChild(t);
      document.body.appendChild(g.ghost);
      document.body.style.cursor = "grabbing";
    }
    var w = num(m.w) * cam.s, h = num(m.h) * cam.s;
    g.ghost.style.width = w + "px"; g.ghost.style.height = h + "px";
    g.ghost.style.left = (ev.clientX - w / 2) + "px"; g.ghost.style.top = (ev.clientY - h / 2) + "px";
    g.ghost.style.opacity = overSurface(ev.clientX, ev.clientY) ? "1" : "0.4";
  }
  function endCompDrag(ev) {
    var g = compDrag;
    compDrag = null;
    window.removeEventListener("pointermove", moveCompDrag);
    window.removeEventListener("pointerup", endCompDrag);
    window.removeEventListener("pointercancel", endCompDrag);
    if (!g) return;
    if (g.ghost) { g.ghost.remove(); document.body.style.cursor = ""; }
    if (!g.moved) { goToRecord(g.go || g.id); return; }   // a click goes to the component (or its set)
    if (ev.type === "pointercancel" || !canWrite || !overSurface(ev.clientX, ev.clientY)) return;
    var m = mainRecord(g.id);
    if (!m) return;
    var w = toWorld(ev.clientX, ev.clientY);
    // dropped on a frame: it goes inside (never inside its own main component)
    var host = containerAt(w.x, w.y);
    while (host && (host._virtual || host._id === g.id || descendantsOf(g.id).indexOf(host._id) >= 0)) host = containerOf(host);
    if (tool !== "select") setTool("select");
    var id = addInstance(g.id, w.x - num(m.w) / 2, w.y - num(m.h) / 2, host ? host._id : null);
    if (!id) return;
    reorderAll(); syncInstances(); select(id);
  }

  // ---------- the Tokens tab: the design system's colours, and the colours and text styles this file uses.
  // Clicking one applies it to the selected layers (fill, or text colour; a text style to text layers).
  var tokensQueued = false, tokensSig = "";
  function scheduleTokens() {
    if (tokensQueued || tokensList.hidden) return;
    tokensQueued = true;
    setTimeout(function () { tokensQueued = false; renderTokens(); }, 200);
  }
  // every colour and text style in the file, with how many layers use each
  function fileTokens() {
    var colors = new Map(), styles = new Map();
    function addColor(v) {
      var c = colorParse(v); if (!c || c.a === 0) return;
      var k = colorOut(c); colors.set(k, (colors.get(k) || 0) + 1);
    }
    allRecords().recs.forEach(function (d) {
      if (d.instanceOf) return;   // an instance draws its main's layers
      if (d.fillType !== "image" && d.fillType !== "gradient") addColor(d.fill);
      addColor(d.stroke); addColor(d.color);
      if (d.style) addColor(d.style["background-color"]);
      (Array.isArray(d.nodes) ? d.nodes : []).forEach(function (n) {
        if (!n || !n.s) return;
        if (n.t === "text") {
          addColor(n.s.color);
          var size = parseFloat(n.s["font-size"]) || 16, weight = String(parseFloat(n.s["font-weight"]) || 400);
          var lh = typeof n.lh === "number" ? n.lh : null, ls = n.s["letter-spacing"] && n.s["letter-spacing"] !== "normal" ? n.s["letter-spacing"] : "";
          var key = [n.s["font-family"] || "", size, weight, n.s["font-style"] || "", lh, ls].join("|");
          var e = styles.get(key);
          if (e) e.count++;
          else styles.set(key, { count: 1, family: n.s["font-family"] || "", size: size, weight: weight, italic: n.s["font-style"] === "italic", lh: lh, ls: ls });
        } else addColor(n.s["background-color"]);
      });
    });
    var cl = Array.from(colors, function (p) { return { v: p[0], count: p[1] }; }).sort(function (a, b) { return b.count - a.count; }).slice(0, 60);
    var sl = Array.from(styles.values()).sort(function (a, b) { return b.size - a.size || b.count - a.count; }).slice(0, 40);
    return { colors: cl, styles: sl };
  }
  function textNodesOf(el) { return (el._nodes || []).filter(function (n) { return n.t === "text"; }); }
  function selectedForTokens() {
    return selectedIds().map(function (id) { return els.get(id); }).filter(function (el) { return el && !el._virtual && el._data; });
  }
  function applyTokenColor(v) {
    var list = selectedForTokens();
    if (!canWrite) return;
    if (!list.length) { setHint("Select layers, then pick a color to apply it"); return; }
    list.forEach(function (el) {
      var k = el._data.kind, tn = textNodesOf(el);
      if (k === "frame" && tn.length) tn.forEach(function (n) { setNodeStyle(el, n, { color: v }); });
      else if (k === "line" || k === "path") commitLook(el, { color: v });
      else if (k === "container" || k === "rect" || k === "ellipse") commitLook(el, { fill: v, fillType: null, style: styleWithout(el._data, BG_KEYS) });
    });
    propsSig = ""; scheduleProps();
  }
  function applyTextStyle(t) {
    var list = selectedForTokens(), hit = 0;
    if (!canWrite) return;
    list.forEach(function (el) {
      textNodesOf(el).forEach(function (n) {
        var old = parseFloat(n.s && n.s["font-size"]) || 16, k = t.size / old;
        if (isFinite(k) && k > 0 && !n.fw) { n.w = r1(n.w * k); }
        if (typeof t.lh === "number") n.lh = t.lh; else delete n.lh;
        n.h = r1(Math.max(n.h * (isFinite(k) && k > 0 ? k : 1), typeof n.lh === "number" ? n.lh : 0));
        if (t.family) useGoogleFont(t.family);
        setNodeStyle(el, n, { "font-family": t.family || null, "font-size": t.size + "px", "font-weight": t.weight, "font-style": t.italic ? "italic" : null, "letter-spacing": t.ls || null });
        refitText(el, n);
        hit++;
      });
    });
    if (!hit) { setHint(list.length ? "Text styles apply to text layers" : "Select text layers, then pick a style to apply it"); return; }
    propsSig = ""; scheduleProps();
  }
  function tkHead(parent, title, sub) {
    var h = document.createElement("div"); h.className = "tk-head"; h.textContent = title;
    if (sub) { var sm = document.createElement("small"); sm.textContent = sub; h.appendChild(sm); }
    parent.appendChild(h);
  }
  function tkColorRow(parent, v, name, val) {
    var b = document.createElement("button"); b.type = "button"; b.className = "tk-row"; b.disabled = !canWrite;
    var c = colorParse(v), chip = document.createElement("span"); chip.className = "tk-chip";
    var fillSpan = document.createElement("span"); fillSpan.style.background = colorCss(c); chip.appendChild(fillSpan);
    var nm = document.createElement("span"); nm.className = "tk-name"; nm.textContent = name;
    b.appendChild(chip); b.appendChild(nm);
    if (val) { var vv = document.createElement("span"); vv.className = "tk-val"; vv.textContent = val; b.appendChild(vv); }
    b.title = canWrite ? "Apply " + name + " to the selection" : name;
    b.addEventListener("click", function () { applyTokenColor(colorOut(c)); });
    parent.appendChild(b);
  }
  function renderTokens() {
    if (tokensList.hidden) return;
    var ft = fileTokens();
    var sig = JSON.stringify([ft, tokenFamilies ? tokenFamilies.length : 0, canWrite]);
    if (sig === tokensSig) return;
    tokensSig = sig;
    var top = tokensList.scrollTop;
    tokensList.textContent = "";
    if (tokenFamilies && tokenFamilies.length) {
      var ds = document.createElement("div"); ds.className = "tk-sec";
      tkHead(ds, tokenFamilies.title || "Design system", "color tokens");
      tokenFamilies.forEach(function (fam) {
        var f = document.createElement("div"); f.className = "tk-fam"; f.textContent = fam.name; ds.appendChild(f);
        fam.colors.forEach(function (c) { tkColorRow(ds, c.hex, c.name.replace(/^--color-/, ""), c.hex.toUpperCase()); });
      });
      tokensList.appendChild(ds);
    }
    var cs = document.createElement("div"); cs.className = "tk-sec";
    tkHead(cs, "Colors");
    if (!ft.colors.length) { var n1 = document.createElement("div"); n1.className = "tk-note"; n1.textContent = "No colors yet."; cs.appendChild(n1); }
    ft.colors.forEach(function (c) {
      var x = colorParse(c.v), hex = colorHex6(x).toUpperCase() + (x.a < 1 ? " · " + Math.round(x.a * 100) + "%" : "");
      tkColorRow(cs, c.v, hex);
    });
    tokensList.appendChild(cs);
    var ts = document.createElement("div"); ts.className = "tk-sec";
    tkHead(ts, "Text styles");
    if (!ft.styles.length) { var n2 = document.createElement("div"); n2.className = "tk-note"; n2.textContent = "No text yet."; ts.appendChild(n2); }
    ft.styles.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.className = "tk-row tall"; b.disabled = !canWrite;
      var ag = document.createElement("span"); ag.className = "tk-ag"; ag.textContent = "Ag";
      ag.style.fontFamily = t.family || ""; ag.style.fontWeight = t.weight; ag.style.fontStyle = t.italic ? "italic" : "";
      var nm = document.createElement("span"); nm.className = "tk-name";
      nm.textContent = (fontName(t.family) || "Default") + (t.italic ? " Italic" : "");
      var sm = document.createElement("small");
      sm.textContent = r1(t.size) + " / " + (typeof t.lh === "number" ? r1(t.lh) : "auto") + " · " + t.weight + (t.ls ? " · " + t.ls : "");
      nm.appendChild(sm);
      b.appendChild(ag); b.appendChild(nm);
      b.title = canWrite ? "Apply this text style to the selected text" : "";
      b.addEventListener("click", function () { applyTextStyle(t); });
      ts.appendChild(b);
    });
    tokensList.appendChild(ts);
    var note = document.createElement("div"); note.className = "tk-note";
    note.textContent = canWrite ? "Select layers, then click a color or text style to apply it." : "View only.";
    tokensList.appendChild(note);
    tokensList.scrollTop = top;
  }
  try { var savedTab = localStorage.getItem("hyspace.sideTab"); if (savedTab && savedTab !== "file") showSideTab(savedTab); } catch (e) {}

  // ---------- making components and instances ----------
  function compCount() { var n = 0; allRecords().recs.forEach(function (d) { if (d.component) n++; }); return n; }
  function instancesOf(mainId) { var out = []; allRecords().recs.forEach(function (d, id) { if (d.instanceOf === mainId) out.push(id); }); return out; }
  function persist(id, data) { if (shapes) save(id, data, 0); else recordChange(id, cloneJ(data)); }
  // ⌥⌘K: a frame becomes a main component; anything else is wrapped in a new frame that becomes one
  function createComponent() {
    if (!canWrite) return;
    var ids = selectedIds().filter(function (id) { var e = els.get(id); return e && !e._virtual; });
    if (!ids.length) { if (selectedId) setHint("A layer inside an instance can't become a component"); return; }
    var one = ids.length === 1 && els.get(ids[0]);
    if (one && one._isContainer && !isInstance(one)) {
      if (one._data.component) return;
      var t = one._data.title, nextName = "Component " + (compCount() + 1);
      setField(one._id, { component: true });
      if (!t || /^Frame( \d+)?$/.test(t)) commitTitle(one, nextName);
      afterComponentChange(one._id);
      return;
    }
    var items = ids.map(function (id) { return els.get(id); });
    var u = unionBox(ids);
    if (!u) return;
    var parents = items.map(function (el) { var c = containerOf(el); return c ? c._id : null; });
    var parent = parents.every(function (q) { return q === parents[0]; }) ? parents[0] : null;
    var maxZ = items.reduce(function (m, el) { return Math.max(m, zOf(el)); }, 0);
    var data = { kind: "container", component: true, title: "Component " + (compCount() + 1), fill: "none", clip: false, createdAt: Date.now(), z: maxZ,
      x: r1(u.x), y: r1(u.y), w: r1(u.w), h: r1(u.h) };
    if (parent) data.parent = parent;
    var el = makeEl(data), id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    boardsLayer.appendChild(nodeOf(el));
    track(id, el);
    persist(id, data);
    ids.forEach(function (cid) { setField(cid, { parent: id }); });
    afterComponentChange(id);
  }
  function afterComponentChange(id) { reorderAll(); select(id); propsSig = ""; scheduleProps(); scheduleLayers(); scheduleInstances(); }
  // a new instance of a main component, saved; returns its id
  function addInstance(mainId, x, y, parent, z, now) {
    var m = mainRecord(mainId);
    if (!m) return null;
    var data = { kind: "container", instanceOf: mainId, x: r1(x), y: r1(y), w: num(m.w), h: num(m.h), createdAt: now || Date.now() };
    if (m.size) data.size = cloneJ(m.size);
    if (parent) data.parent = parent;
    if (typeof z === "number") data.z = z;
    var el = makeEl(data), id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    boardsLayer.appendChild(nodeOf(el));
    track(id, el);
    persist(id, data);
    return id;
  }
  function placeInstance(mainId) {
    var m = els.get(mainId), b = m && boxOf(m);
    if (!b || !canWrite) return;
    var id = addInstance(mainId, b.x + b.w + 40, b.y, null);
    if (!id) return;
    reorderAll(); select(id); scheduleInstances();
  }
  // ⌥⌘B: the instance becomes an ordinary frame with real copies of its layers (one undo step)
  function detachInstance(id) {
    var el = els.get(id);
    if (!canWrite || !isInstance(el) || el._virtual) return null;
    syncInstances();
    var rec = el._rec, over = rec.overrides || {}, now = Date.now(), map = {}, made = [];
    map[id] = id;
    // the instance's direct layers (a nested instance stays an instance, carrying the overrides set on its layers)
    var layers = [];
    (function walk(pid) {
      els.forEach(function (v, vid) { if (v._virtual && v._virtual.root === id && v._data.parent === pid && v._virtual.key.indexOf("~") < 0) { layers.push(v); if (!isInstanceData(v._data)) walk(vid); } });
    })(id);
    layers.forEach(function (v) { map[v._id] = shapes ? shapes.doc().id : "local-" + (++localSeq); });
    layers.forEach(function (v, i) {
      var d = liveData(v);
      if (isInstanceData(d)) {
        var k = v._virtual.key, o = cloneJ(d.overrides || {});
        Object.keys(over).forEach(function (ok) { if (ok.indexOf(k + "~") === 0) o[ok.slice(k.length + 1)] = Object.assign(o[ok.slice(k.length + 1)] || {}, cloneJ(over[ok])); });
        d.overrides = o;
        ["x", "y", "w", "h"].forEach(function (q) { d[q] = r1(v._box[q]); });
        Object.keys(d).forEach(function (q) { if (!INST_OWN[q] && q !== "kind") delete d[q]; });
      }
      d.parent = map[v._data.parent] || id;
      d.createdAt = now + i;
      made.push({ id: map[v._id], data: d });
    });
    var eff = cloneJ(el._data);
    delete eff.instanceOf; delete eff.overrides;
    eff.x = r1(el._box.x); eff.y = r1(el._box.y); eff.w = r1(el._box.w); eff.h = r1(el._box.h);
    // drop the virtual layers, then write the real ones and the frame
    els.forEach(function (v, vid) { if (v._virtual && v._virtual.root === id) { nodeOf(v).remove(); els.delete(vid); } });
    el._rec = null;
    applyData(el, eff);
    persist(id, eff);
    made.forEach(function (m) { var me = makeEl(m.data); boardsLayer.appendChild(nodeOf(me)); track(m.id, me); persist(m.id, m.data); });
    reorderAll(); select(id); scheduleInstances(); propsSig = ""; scheduleProps(); scheduleLayers();
    return id;
  }
  // Reset overrides: all of them, one layer's (key), or one field of one layer's
  function resetOverrides(root, key, field) {
    if (!isInstance(root)) return;
    var ov = cloneJ(root._rec.overrides || {});
    if (key === undefined) { ov = {}; delete root._rec.propValues; }
    else if (field === undefined) delete ov[key];
    else if (ov[key]) delete ov[key][field];
    setOverrides(root, ov);
    propsSig = ""; scheduleProps();
  }
  // Push an instance's overrides into its main component, then clear them
  function pushOverrides(root) {
    if (!isInstance(root)) return;
    var ov = root._rec.overrides || {}, mainId = root._rec.instanceOf, all = allRecords();
    if (!els.get(mainId)) { setHint("Open the page with the main component to push changes to it"); return; }
    Object.keys(ov).forEach(function (key) {
      var f = ov[key];
      if (key === "self") { setField(mainId, cloneJ(f)); return; }
      var parts = key.split("~");
      if (parts.length === 1) { if (els.get(parts[0])) setField(parts[0], cloneJ(f)); return; }
      var nested = els.get(parts[0]);   // a nested instance in the main takes the change as its own override
      if (!isInstance(nested)) return;
      var no = cloneJ(nested._rec.overrides || {}), rest = parts.slice(1).join("~");
      no[rest] = Object.assign(no[rest] || {}, cloneJ(f));
      nested._rec.overrides = no;
      saveWhole(nested._id);
    });
    setOverrides(root, {});
    void all;
  }
  function goToMain(root) {
    var mid = root && root._rec && root._rec.instanceOf, m = mainRecord(mid);
    if (!m) { setHint("The main component was deleted"); return; }
    var pg = pageOfData(m);
    if (pg !== currentPage) { switchPage(pg); setTimeout(function () { if (els.get(mid)) { select(mid); zoomToSelection(); } }, 300); return; }
    select(mid); zoomToSelection();
  }
  function setHint(t) { hintEl.textContent = t; }
  // The deepest, topmost frame whose box holds a point, skipping some ids (and what's inside them)
  function containerAt(x, y, skip) {
    function scan(node) {
      var kids = objectsIn(node);
      for (var i = kids.length - 1; i >= 0; i--) {
        var el = kids[i];
        if (!el._isContainer || (skip && skip.has(el._id)) || (el._data && el._data.hidden)) continue;
        var b = el._box;
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return scan(el._content) || el;
      }
      return null;
    }
    return scan(boardsLayer);
  }
  // While dragging: the frame under each moved object's center takes it right away (so the frame
  // it is leaving stops clipping it), and that frame is outlined so hidden nested frames show.
  function showDropTarget(c) {
    hovEl.classList.add("drop");
    if (c && c._box) drawRect(hovEl, c._box, 0); else hovEl.setAttribute("visibility", "hidden");
  }
  function clearDropTarget() { hovEl.classList.remove("drop"); hovEl.setAttribute("visibility", "hidden"); hideDropLine(); }
  var dropLineEl = null;
  function hideDropLine() { if (dropLineEl) dropLineEl.setAttribute("visibility", "hidden"); }
  // Blue insertion line: where a dragged object would go in a flex frame's flow
  function showDropLine(frame, el, box) {
    var b = box || boxOf(el);
    if (!b || !isFlexFrame(frame) || isPathKind(kindOf(el)) || (el._data && el._data.absolute)) { hideDropLine(); return; }
    var sl = flowSlot(frame, el, b), L = frame._data.layout, pad = L.pad || [0, 0, 0, 0], gap = num(L.gap), fb = frame._box;
    var lo, hi, at;
    if (sl.row) {
      lo = fb.y + num(pad[0]); hi = fb.y + fb.h - num(pad[2]);
      if (sl.before && sl.after) at = (sl.before._box.x + sl.before._box.w + sl.after._box.x) / 2;
      else if (sl.before) at = sl.before._box.x + sl.before._box.w + Math.min(gap, num(pad[1])) / 2;
      else if (sl.after) at = sl.after._box.x - Math.min(gap, num(pad[3])) / 2;
      else at = fb.x + num(pad[3]);
      [sl.before, sl.after].forEach(function (o) { if (o) { lo = Math.min(lo, o._box.y); hi = Math.max(hi, o._box.y + o._box.h); } });
    } else {
      lo = fb.x + num(pad[3]); hi = fb.x + fb.w - num(pad[1]);
      if (sl.before && sl.after) at = (sl.before._box.y + sl.before._box.h + sl.after._box.y) / 2;
      else if (sl.before) at = sl.before._box.y + sl.before._box.h + Math.min(gap, num(pad[2])) / 2;
      else if (sl.after) at = sl.after._box.y - Math.min(gap, num(pad[0])) / 2;
      else at = fb.y + num(pad[0]);
      [sl.before, sl.after].forEach(function (o) { if (o) { lo = Math.min(lo, o._box.x); hi = Math.max(hi, o._box.x + o._box.w); } });
    }
    if (!dropLineEl) { dropLineEl = document.createElementNS(SVG, "line"); dropLineEl.setAttribute("class", "dropline"); overlay.appendChild(dropLineEl); }
    if (sl.row) { dropLineEl.setAttribute("x1", at); dropLineEl.setAttribute("x2", at); dropLineEl.setAttribute("y1", lo); dropLineEl.setAttribute("y2", hi); }
    else { dropLineEl.setAttribute("y1", at); dropLineEl.setAttribute("y2", at); dropLineEl.setAttribute("x1", lo); dropLineEl.setAttribute("x2", hi); }
    dropLineEl.setAttribute("visibility", "visible");
  }
  function liveRehost(list) {
    var moved = new Set();
    list.forEach(function (el) { moved.add(el._id); if (el._isContainer) descendantsOf(el._id).forEach(function (d) { moved.add(d); }); });
    var shown = null, lead = null, flowChanged = false;
    list.forEach(function (el) {
      var cur = containerOf(el);
      if (cur && moved.has(cur._id)) return;   // travels inside a moved frame
      var b = boxOf(el);
      if (!b) return;
      var c = containerAt(b.x + b.w / 2, b.y + b.h / 2, moved);
      if (c) shown = c;
      if (!lead) lead = el;
      if (!el._liftRead) { el._liftRead = true; if (isFlexFrame(cur)) flowChanged = true; }   // siblings closed the gap it left
      if (c === cur) return;
      if (isFlexFrame(cur) || isFlexFrame(c)) flowChanged = true;
      el._dropHost = c;
      (c ? c._content : boardsLayer).appendChild(nodeOf(el));
      positionEl(el);
    });
    if (flowChanged) layoutReadback();
    showDropTarget(shown);
    if (shown && lead && isFlexFrame(shown)) { clearGuides(); showDropLine(shown, lead); } else hideDropLine();
  }
  // Dragging an item that sits in a flex flow: it stays put and a faded copy follows the pointer;
  // the item only moves when it is dropped.
  function makeGhost(el) {
    var g = nodeOf(el).cloneNode(true);
    g.classList.remove("is-sel", "is-hov");
    g.removeAttribute("id");
    var st = g.style;
    st.position = "absolute"; st.margin = "0"; st.flex = "none"; st.alignSelf = ""; st.opacity = "0.5";
    st.pointerEvents = "none"; st.zIndex = "2147483000";
    boardsLayer.appendChild(g);
    return g;
  }
  function placeGhost(g, b) { g.style.left = b.x + "px"; g.style.top = b.y + "px"; g.style.width = b.w + "px"; g.style.height = b.h + "px"; }
  function ghostTarget(el, b) {
    var moved = new Set([el._id].concat(el._isContainer ? descendantsOf(el._id) : []));
    var c = containerAt(b.x + b.w / 2, b.y + b.h / 2, moved);
    showDropTarget(c);
    if (c && isFlexFrame(c)) { clearGuides(); showDropLine(c, el, b); } else hideDropLine();
  }
  function endRehost(list) {
    list.forEach(function (el) { delete el._dropHost; delete el._liftRead; });
    clearDropTarget();
  }
  function withChildren(ids) {
    var set = new Set(ids);
    ids.forEach(function (id) { var el = els.get(id); if (el && el._isContainer) descendantsOf(id).forEach(function (c) { set.add(c); }); });
    return Array.from(set);
  }
  function groupOf(id) {
    var el = els.get(id), g = el && el._data && el._data.group;
    if (!g) return [id];
    var out = [];
    els.forEach(function (o, oid) { if (o._data && o._data.group === g && !o._data.hidden) out.push(oid); });
    return out.length > 1 ? out : [id];
  }
  function setField(id, patch) {
    var el = els.get(id);
    if (!el) return;
    Object.keys(patch).forEach(function (k) { if (patch[k] === null) delete el._data[k]; else el._data[k] = patch[k]; });
    if (el._box && ("x" in patch || "w" in patch)) el._box = { x: num(el._data.x), y: num(el._data.y), w: num(el._data.w), h: num(el._data.h) };
    applyLook(el, el._data);
    if (typeof patch.title === "string") { var flab = el.querySelector && el.querySelector(":scope > .board-label"); if (flab) flab.textContent = patch.title.slice(0, 80); scheduleLayers(); }
    saveMove(id, patch, 0);
  }
  // After a move: whatever lands inside a frame now belongs to it (and leaves the frame it left)
  function adoptAfterMove(ids) {
    var moved = new Set(ids);
    ids.forEach(function (id) {
      var el = els.get(id);
      if (!el) return;
      var cur = containerOf(el);
      if (cur && moved.has(cur._id)) return;   // moved along with its frame
      var b = boxOf(el);
      if (!b) return;
      var c = containerAt(b.x + b.w / 2, b.y + b.h / 2, new Set([id].concat(el._isContainer ? descendantsOf(id) : [])));
      var next = c ? c._id : null, prev = (el._data && el._data.parent) || null;
      var patch = {};
      if (next !== prev) patch.parent = next;
      // dropped into a flex frame: its place in the flow comes from where it was dropped
      if (c && isFlexFrame(c) && !isPathKind(kindOf(el)) && !(el._data && el._data.absolute)) {
        var z = flowZ(c, el, b);
        if (z !== null) patch.z = z;
      }
      if (Object.keys(patch).length) setField(id, patch);
    });
    reorderAll();
    scheduleLayers();
  }
  // The z (flow position) for an object dropped into a flex frame, from where its centre landed
  // Where a dropped box would land in a flex frame's flow: the siblings just before and after it
  function flowSlot(frame, el, b) {
    var row = frame._data.layout.dir === "row", mid = row ? b.x + b.w / 2 : b.y + b.h / 2;
    var sibs = objectsIn(frame._content).filter(function (o) { return o !== el && isFlexItem(o); });
    var after = null, before = null;
    sibs.forEach(function (o) {
      var ob = o._box, om = row ? ob.x + ob.w / 2 : ob.y + ob.h / 2;
      if (om < mid) { if (!before || zOf(o) > zOf(before)) before = o; }
      else if (!after || zOf(o) < zOf(after)) after = o;
    });
    return { row: row, before: before, after: after, count: sibs.length };
  }
  function flowZ(frame, el, b) {
    var sl = flowSlot(frame, el, b), before = sl.before, after = sl.after;
    if (!sl.count) return null;
    if (before && after) return (zOf(before) + zOf(after)) / 2;
    if (before) return zOf(before) + 1;
    return zOf(after) - 1;
  }
  // ---------- add / remove flex (Shift+A, Alt+Shift+A) ----------
  // Guess a layout from how things are arranged: direction, gap and padding
  function inferLayout(items, frameBox) {
    var boxes = items.map(function (el) { return boxOf(el); }).filter(Boolean);
    var u = boxes.reduce(function (a, b) { return !a ? { x: b.x, y: b.y, r: b.x + b.w, bt: b.y + b.h } : { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), r: Math.max(a.r, b.x + b.w), bt: Math.max(a.bt, b.y + b.h) }; }, null);
    var spreadX = 0, spreadY = 0;
    boxes.forEach(function (b) { spreadX += Math.abs(b.x + b.w / 2 - (u ? (u.x + u.r) / 2 : 0)); spreadY += Math.abs(b.y + b.h / 2 - (u ? (u.y + u.bt) / 2 : 0)); });
    var row = spreadX > spreadY;
    var sorted = boxes.slice().sort(function (a, b) { return row ? a.x - b.x : a.y - b.y; });
    var gaps = [];
    for (var i = 1; i < sorted.length; i++) gaps.push(row ? sorted[i].x - (sorted[i - 1].x + sorted[i - 1].w) : sorted[i].y - (sorted[i - 1].y + sorted[i - 1].h));
    var gap = gaps.length ? Math.max(0, Math.round(gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length)) : 0;
    var pad = [0, 0, 0, 0];
    // one even padding (the smaller leading gap): content stays put, and hugging doesn't keep the empty space
    if (frameBox && u) { var p1 = Math.max(0, Math.round(Math.min(u.y - frameBox.y, u.x - frameBox.x))); pad = [p1, p1, p1, p1]; }
    return { dir: row ? "row" : "column", wrap: false, gap: gap, justify: "start", align: "start", pad: pad };
  }
  // flow order follows the current arrangement along the main axis
  function orderForFlow(items, dir, base) {
    var sorted = items.slice().sort(function (a, b) { var A = boxOf(a), B = boxOf(b); return dir === "row" ? A.x - B.x || A.y - B.y : A.y - B.y || A.x - B.x; });
    sorted.forEach(function (el, i) { if (zOf(el) !== base + i) setField(el._id, { z: base + i }); });
  }
  function addFlex() {
    if (!canWrite) return;
    var ids = selectedIds();
    if (!ids.length || selectedNode !== null) return;
    var one = ids.length === 1 && els.get(ids[0]);
    if (one && one._isContainer) {
      if (isFlexFrame(one)) return;
      var kids = childrenOf(one._id).map(function (id) { return els.get(id); }).filter(function (k) { return k && !isPathKind(kindOf(k)) && !(k._data && k._data.absolute); });
      var lay = inferLayout(kids, one._box);
      orderForFlow(kids, lay.dir, Date.now());
      setField(one._id, { layout: lay });
      reorderAll(); updateSelection(); propsSig = ""; scheduleProps(); scheduleLayers();
      return;
    }
    // wrap the selection in a new flex frame that hugs it
    var items = ids.map(function (id) { return els.get(id); }).filter(Boolean);
    var u = unionBox(ids);
    if (!u) return;
    var parents = items.map(function (el) { var c = containerOf(el); return c ? c._id : null; });
    var parent = parents.every(function (q) { return q === parents[0]; }) ? parents[0] : null;
    var lay2 = inferLayout(items, null);
    var maxZ = items.reduce(function (m, el) { return Math.max(m, zOf(el)); }, 0);
    var n = 0; els.forEach(function (o) { if (o._isContainer) n++; });
    var data = { kind: "container", title: "Frame " + (n + 1), fill: "none", x: r1(u.x), y: r1(u.y), w: r1(u.w), h: r1(u.h),
      layout: lay2, size: { w: "fit", h: "fit" }, z: maxZ + 0.5, createdAt: Date.now() };
    if (parent) data.parent = parent;
    var el = makeContainer(data);
    boardsLayer.appendChild(el);
    var id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    track(id, el);
    if (shapes) save(id, data, 0); else recordChange(id, JSON.parse(JSON.stringify(data)));
    items.forEach(function (it) { setField(it._id, { parent: id }); });
    orderForFlow(items.filter(function (it) { return !isPathKind(kindOf(it)); }), lay2.dir, Date.now());
    reorderAll();
    updateCount();
    select(id);
  }
  function removeFlex() {
    if (!canWrite) return;
    selectedIds().forEach(function (id) {
      var c = els.get(id);
      if (!isFlexFrame(c)) return;
      // freeze everything where the layout put it
      childrenOf(id).forEach(function (kid) {
        var k = els.get(kid);
        if (k && k._box && !isPathKind(kindOf(k))) setField(kid, { x: k._box.x, y: k._box.y, w: k._box.w, h: k._box.h, size: null });
      });
      setField(id, { layout: null, size: null, x: c._box.x, y: c._box.y, w: c._box.w, h: c._box.h });
    });
    reorderAll(); updateSelection(); propsSig = ""; scheduleProps(); scheduleLayers();
  }
  // Clip each frame's contents to the frame
  var clipsQueued = false, clipDefs = null;
  function scheduleClips() {
    if (clipsQueued) return;
    clipsQueued = true;
    requestAnimationFrame(applyClips);
  }
  function applyClips() { clipsQueued = false; }   // frames clip their content box themselves now
  // ---------- stacking: bring forward / send backward ----------
  function restack(dir) {
    if (!canWrite) return;
    var ids = selectedIds();
    if (!ids.length || selectedNode !== null) return;
    var changed = [];
    var parentNodes = [];
    ids.forEach(function (id) { var e = els.get(id), pn = e && nodeOf(e).parentNode; if (pn && parentNodes.indexOf(pn) < 0) parentNodes.push(pn); });
    parentNodes.forEach(function (layer) {
      var peers = objectsIn(layer);
      var sel = peers.filter(function (c) { return ids.indexOf(c._id) >= 0; });
      if (!sel.length) return;
      var others = peers.filter(function (c) { return ids.indexOf(c._id) < 0; });
      var zs = others.map(zOf).sort(function (a, b) { return a - b; });
      var lo = sel.map(zOf).reduce(function (a, b) { return Math.min(a, b); }), hi = sel.map(zOf).reduce(function (a, b) { return Math.max(a, b); });
      var target;
      if (dir === "front") target = (zs.length ? zs[zs.length - 1] : hi) + 1;
      else if (dir === "back") target = (zs.length ? zs[0] : lo) - sel.length - 1;
      else if (dir === "forward") {
        var above = zs.filter(function (z) { return z > hi; });
        if (!above.length) return;
        target = above.length > 1 ? (above[0] + above[1]) / 2 : above[0] + 1;
      } else {
        var below = zs.filter(function (z) { return z < lo; });
        if (!below.length) return;
        target = below.length > 1 ? (below[below.length - 1] + below[below.length - 2]) / 2 : below[below.length - 1] - sel.length - 1;
      }
      sel.sort(function (a, b) { return zOf(a) - zOf(b); }).forEach(function (c, i) {
        var z = target + i * 0.001;
        c._data.z = z; changed.push([c._id, z]);
      });
    });
    changed.forEach(function (p) { saveMove(p[0], { z: p[1] }, 0); });
    reorderAll();
    scheduleLayers();
  }
  // ---------- groups ----------
  function groupSelection() {
    var ids = selectedIds();
    if (!canWrite || ids.length < 2 || selectedNode !== null) return;
    var gid = "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    ids.forEach(function (id) { setField(id, { group: gid }); });
    expanded.add("g:" + gid);
    scheduleLayers();
  }
  function ungroupSelection() {
    if (!canWrite) return;
    selectedIds().forEach(function (id) { var el = els.get(id); if (el && el._data.group) setField(id, { group: null }); });
    scheduleLayers();
  }
  // ---------- hide / lock ----------
  function toggleFlag(ids, flag) {
    if (!canWrite || !ids.length) return;
    var on = !ids.every(function (id) { var el = els.get(id); return el && el._data[flag]; });
    ids.forEach(function (id) { setField(id, flag === "hidden" ? { hidden: on || null } : { locked: on || null }); });
    updateSelection();
    scheduleLayers();
  }
  // ---------- align and distribute ----------
  function alignTargets() {
    var ids = selectedIds().filter(function (id) { var e = els.get(id); return e && !e._data.locked; });
    if (selectedNode !== null) return null;
    if (ids.length === 1) {
      var c = containerOf(els.get(ids[0]));
      return c ? { ids: ids, ref: c._box } : null;     // a single object aligns within its frame
    }
    return ids.length > 1 ? { ids: ids, ref: unionBox(ids) } : null;
  }
  function moveBy(id, dx, dy) {
    withChildren([id]).forEach(function (mid) {
      var el = els.get(mid);
      if (el && (dx || dy)) saveMove(mid, placeAt(el, originOf(el), dx, dy), 0);
    });
  }
  function align(mode) {
    if (!canWrite) return;
    var t = alignTargets();
    if (!t || !t.ref) return;
    var R = t.ref;
    t.ids.forEach(function (id) {
      var b = boxOf(els.get(id));
      if (!b) return;
      var dx = 0, dy = 0;
      if (mode === "left") dx = R.x - b.x;
      else if (mode === "right") dx = R.x + R.w - (b.x + b.w);
      else if (mode === "hcenter") dx = R.x + R.w / 2 - (b.x + b.w / 2);
      else if (mode === "top") dy = R.y - b.y;
      else if (mode === "bottom") dy = R.y + R.h - (b.y + b.h);
      else if (mode === "vcenter") dy = R.y + R.h / 2 - (b.y + b.h / 2);
      moveBy(id, r1(dx), r1(dy));
    });
    updateSelection();
  }
  function distribute(axis) {
    if (!canWrite) return;
    var ids = selectedIds().filter(function (id) { var e = els.get(id); return e && !e._data.locked; });
    if (ids.length < 3 || selectedNode !== null) return;
    var items = ids.map(function (id) { return { id: id, b: boxOf(els.get(id)) }; }).filter(function (it) { return it.b; });
    var X = axis === "h" ? "x" : "y", W = axis === "h" ? "w" : "h";
    items.sort(function (a, b) { return a.b[X] - b.b[X]; });
    var first = items[0].b, last = items[items.length - 1].b;
    var total = items.reduce(function (s2, it) { return s2 + it.b[W]; }, 0);
    var gap = (last[X] + last[W] - first[X] - total) / (items.length - 1);
    var pos = first[X];
    items.forEach(function (it) {
      var d = r1(pos - it.b[X]);
      if (d) moveBy(it.id, axis === "h" ? d : 0, axis === "h" ? 0 : d);
      pos += it.b[W] + gap;
    });
    updateSelection();
  }
  // ---------- snapping and smart guides ----------
  var guidesEl = null;
  function clearGuides() { if (guidesEl) guidesEl.textContent = ""; }
  function snapLines(skip) {
    var r = surfaceRect(), v0 = toWorld(r.left, r.top), v1 = toWorld(r.right, r.bottom);
    var xs = [], ys = [];
    els.forEach(function (el, id) {
      if (skip.has(id) || (el._data && el._data.hidden)) return;
      var b = boxOf(el);
      if (!b || b.x > v1.x || b.x + b.w < v0.x || b.y > v1.y || b.y + b.h < v0.y) return;
      [b.x, b.x + b.w / 2, b.x + b.w].forEach(function (v) { xs.push({ v: v, a: b.y, b: b.y + b.h }); });
      [b.y, b.y + b.h / 2, b.y + b.h].forEach(function (v) { ys.push({ v: v, a: b.x, b: b.x + b.w }); });
    });
    return { xs: xs, ys: ys };
  }
  // Best snap for some edges of a box: returns the shift and the matching lines
  function bestSnap(edges, lines) {
    var thr = 6 / cam.s, best = null;
    edges.forEach(function (e) {
      lines.forEach(function (l) {
        var d = l.v - e;
        if (Math.abs(d) <= thr && (!best || Math.abs(d) < Math.abs(best.d) - 0.01)) best = { d: d, v: l.v };
      });
    });
    if (!best) return null;
    best.hits = lines.filter(function (l) { return Math.abs(l.v - best.v) < 0.01; });
    return best;
  }
  function drawGuides(box, sx, sy) {
    if (!guidesEl) { guidesEl = document.createElementNS(SVG, "g"); overlay.appendChild(guidesEl); }
    guidesEl.textContent = "";
    function line(x1, y1, x2, y2) {
      var l = document.createElementNS(SVG, "line");
      l.setAttribute("class", "guide");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      guidesEl.appendChild(l);
    }
    // a small x wherever the guide meets an edge of an aligned object (or the moving one)
    function marks(vert, v, ends) {
      var seen = {}, k = 2 / cam.s;
      ends.forEach(function (t) {
        var key = Math.round(t * 10);
        if (seen[key]) return;
        seen[key] = 1;
        var x = vert ? v : t, y = vert ? t : v;
        var m = document.createElementNS(SVG, "path");
        m.setAttribute("class", "guide guide-mark");
        m.setAttribute("d", "M" + (x - k) + " " + (y - k) + "L" + (x + k) + " " + (y + k) + "M" + (x + k) + " " + (y - k) + "L" + (x - k) + " " + (y + k));
        guidesEl.appendChild(m);
      });
    }
    if (sx) {
      var a = box.y, b = box.y + box.h, ex = [box.y, box.y + box.h];
      sx.hits.forEach(function (h) { a = Math.min(a, h.a); b = Math.max(b, h.b); ex.push(h.a, h.b); });
      line(sx.v, a, sx.v, b);
      marks(true, sx.v, ex);
    }
    if (sy) {
      var c = box.x, d = box.x + box.w, ey = [box.x, box.x + box.w];
      sy.hits.forEach(function (h) { c = Math.min(c, h.a); d = Math.max(d, h.b); ey.push(h.a, h.b); });
      line(c, sy.v, d, sy.v);
      marks(false, sy.v, ey);
    }
  }
  // Snap a moving box (its start box shifted by dx, dy); returns the adjusted shift
  // A move drag's offset: Shift locks it to horizontal, vertical or 45 degrees (Figma-style),
  // then it snaps along the axis it's free to move on (a diagonal doesn't snap)
  function lockAxis(dx, dy) {
    var a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
    var c = Math.round(Math.cos(a) * 1e6) / 1e6, sn = Math.round(Math.sin(a) * 1e6) / 1e6, len = dx * c + dy * sn;
    return { dx: len * c, dy: len * sn, h: sn === 0, v: c === 0 };
  }
  function dragMove(box0, dx, dy, skip, e) {
    var off = e.metaKey || e.ctrlKey, lk = null;
    if (e.shiftKey) { lk = lockAxis(dx, dy); dx = lk.dx; dy = lk.dy; if (!lk.h && !lk.v) off = true; }
    var m = box0 ? snapMove(box0, dx, dy, skip, off) : { dx: dx, dy: dy };
    if (lk && lk.h) m.dy = 0;
    if (lk && lk.v) m.dx = 0;
    if (!box0) clearGuides();
    return m;
  }
  function snapMove(box0, dx, dy, skip, off) {
    if (off) { clearGuides(); return { dx: dx, dy: dy }; }
    var lines = snapLines(skip);
    var b = { x: box0.x + dx, y: box0.y + dy, w: box0.w, h: box0.h };
    var sx = bestSnap([b.x, b.x + b.w / 2, b.x + b.w], lines.xs);
    var sy = bestSnap([b.y, b.y + b.h / 2, b.y + b.h], lines.ys);
    if (sx) { dx += sx.d; b.x += sx.d; }
    if (sy) { dy += sy.d; b.y += sy.d; }
    drawGuides(b, sx, sy);
    return { dx: dx, dy: dy };
  }
  // Snap the dragged edges of a box being resized
  function snapResize(gb, dir, skip, off) {
    if (off) { clearGuides(); return gb; }
    var lines = snapLines(skip), b = { x: gb.x, y: gb.y, w: gb.w, h: gb.h }, sx = null, sy = null;
    if (dir.indexOf("w") >= 0) { sx = bestSnap([b.x], lines.xs); if (sx) { b.x += sx.d; b.w -= sx.d; } }
    else if (dir.indexOf("e") >= 0) { sx = bestSnap([b.x + b.w], lines.xs); if (sx) b.w += sx.d; }
    if (dir.indexOf("n") >= 0) { sy = bestSnap([b.y], lines.ys); if (sy) { b.y += sy.d; b.h -= sy.d; } }
    else if (dir.indexOf("s") >= 0) { sy = bestSnap([b.y + b.h], lines.ys); if (sy) b.h += sy.d; }
    if (b.w < 1 || b.h < 1) return gb;
    drawGuides(b, sx, sy);
    return { x: r1(b.x), y: r1(b.y), w: r1(b.w), h: r1(b.h) };
  }
  // ---------- Alt: distances from the selection to what's under the pointer ----------
  var distTags = [];
  function clearDistances() { if (guidesEl && !moving && !resizing) guidesEl.textContent = ""; distTags.forEach(function (t) { t.hidden = true; }); }
  function showDistances(a, b) {
    if (!guidesEl) { guidesEl = document.createElementNS(SVG, "g"); overlay.appendChild(guidesEl); }
    guidesEl.textContent = "";
    var n = 0;
    function seg(x1, y1, x2, y2, v) {
      if (v < 0.5) return;
      var l = document.createElementNS(SVG, "line");
      l.setAttribute("class", "guide");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      guidesEl.appendChild(l);
      var t = distTags[n];
      if (!t) { t = document.createElement("div"); t.className = "dist-tag"; surface.appendChild(t); distTags.push(t); }
      t.textContent = String(Math.round(v));
      t.style.left = (((x1 + x2) / 2) * cam.s + cam.x) + "px";
      t.style.top = (((y1 + y2) / 2) * cam.s + cam.y) + "px";
      t.hidden = false;
      n++;
    }
    var inside = a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;
    var cy = a.y + a.h / 2, cx = a.x + a.w / 2;
    if (inside) {
      seg(b.x, cy, a.x, cy, a.x - b.x); seg(a.x + a.w, cy, b.x + b.w, cy, b.x + b.w - a.x - a.w);
      seg(cx, b.y, cx, a.y, a.y - b.y); seg(cx, a.y + a.h, cx, b.y + b.h, b.y + b.h - a.y - a.h);
    } else {
      var oy = Math.max(a.y, b.y), oy2 = Math.min(a.y + a.h, b.y + b.h), my = oy < oy2 ? (oy + oy2) / 2 : cy;
      var ox = Math.max(a.x, b.x), ox2 = Math.min(a.x + a.w, b.x + b.w), mx = ox < ox2 ? (ox + ox2) / 2 : cx;
      if (b.x >= a.x + a.w) seg(a.x + a.w, my, b.x, my, b.x - a.x - a.w);
      else if (b.x + b.w <= a.x) seg(b.x + b.w, my, a.x, my, a.x - b.x - b.w);
      if (b.y >= a.y + a.h) seg(mx, a.y + a.h, mx, b.y, b.y - a.y - a.h);
      else if (b.y + b.h <= a.y) seg(mx, b.y + b.h, mx, a.y, a.y - b.y - b.h);
    }
    for (var i = n; i < distTags.length; i++) distTags[i].hidden = true;
  }

  // ---------- selection and moving ----------
  var elSeq = 0;
  function track(id, el) { el._id = id; el._uid = el._uid || ++elSeq; nodeOf(el)._obj = el; els.set(id, el); scheduleLayers(); }
  function kindOf(el) {
    if (el._isContainer) return "container";
    if (el._isFrame) return "frame";
    if (el._isBoard) return "board";
    if (el._kind) return el._kind;
    var tag = el.tagName.toLowerCase();
    return tag === "path" ? "path" : tag === "image" ? "image" : "rect";
  }
  // Object bounds in canvas coordinates
  function boxOf(el) {
    if (el._box && !isPathKind(kindOf(el))) return el._box;
    try {
      var b = el.getBBox();
      return { x: b.x + (el._dx || 0), y: b.y + (el._dy || 0), w: b.width, h: b.height };
    } catch (e) { return null; }
  }
  // select(id) picks an object; select(frameId, index) picks an element inside a frame
  function select(id, nodeIdx) {
    multi = [];
    selectedId = id && els.has(id) ? id : null;
    var fel = selectedId && els.get(selectedId);
    selectedNode = null;   // elements inside old copies were selectable; those copies are now converted on sight
    if (selectedId) revealObject(selectedId, true);
    updateSelection();
    scheduleLayers();
    // Share the selection in presence, so the viewer's Claude can see what they picked
    var el = selectedId && els.get(selectedId);
    var sel = null;
    if (el && String(selectedId).indexOf("local-") !== 0) {
      sel = { id: selectedId, kind: kindOf(el) };
      if (el._isBoard) {
        var lab = el.querySelector(".board-label");
        if (lab && lab.textContent) sel.title = lab.textContent.slice(0, 80);
      }
      if (selectedNode !== null) {
        var n = el._byId[selectedNode];
        sel.node = selectedNode;
        sel.nodeKind = n.t;
        if (n.t === "text" && n.v) sel.nodeText = n.v.slice(0, 120);
      }
    }
    sharePresence({ selected: sel });
  }
  // The selected top-level objects (an element picked inside a frame counts as its frame)
  function selectedIds() { return multi.length ? multi.slice() : selectedId ? [selectedId] : []; }
  function setMulti(ids) {
    var seen = new Set();
    ids = ids.filter(function (id) { if (seen.has(id) || !els.has(id)) return false; seen.add(id); return true; });
    if (ids.length < 2) { select(ids[0] || null); return; }
    selectedId = null; selectedNode = null; multi = ids;
    ids.forEach(function (id) { revealObject(id, false); });
    updateSelection();
    scheduleLayers();
    sharePresence({ selected: { ids: ids.filter(function (id) { return String(id).indexOf("local-") !== 0; }).slice(0, 50), count: ids.length } });
  }
  function toggleSelected(id) {
    var cur = selectedIds(), k = cur.indexOf(id);
    if (k >= 0) cur.splice(k, 1); else cur.push(id);
    setMulti(cur);
  }
  // SVG transform that turns an outline with the object and every turned frame around it (outermost first)
  function turnChain(el) {
    var parts = [];
    for (var o = el; o; o = containerOf(o)) {
      var r = canRotate(o) ? rotationOf(o) : 0, b = r && boxOf(o);
      if (b) parts.unshift("rotate(" + r + " " + (b.x + b.w / 2) + " " + (b.y + b.h / 2) + ")");
    }
    return parts.join(" ");
  }
  // the box a turned object covers on the canvas (its own box when it isn't turned)
  function turnedBox(el, b) {
    var r = b && canRotate(el) ? rotationOf(el) : 0;
    if (!r) return b;
    var cx = b.x + b.w / 2, cy = b.y + b.h / 2, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]].forEach(function (p) {
      var q = rotPoint(p[0], p[1], cx, cy, r);
      x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
    });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function unionBox(ids) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    ids.forEach(function (id) {
      var el = els.get(id), b = el && el.isConnected && turnedBox(el, boxOf(el));
      if (!b) return;
      x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h);
    });
    return x0 === Infinity ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function drawRect(r, b, pad) {
    r.setAttribute("x", b.x - pad); r.setAttribute("y", b.y - pad);
    r.setAttribute("width", b.w + pad * 2); r.setAttribute("height", b.h + pad * 2);
    r.setAttribute("visibility", "visible");
  }
  function hideSelection() {
    scheduleProps();
    selEl.setAttribute("visibility", "hidden"); selParentEl.setAttribute("visibility", "hidden");
    if (!spacing) spcEl.textContent = "";
    handleEls.forEach(function (h) { h.setAttribute("visibility", "hidden"); });
    sizeTag.hidden = true;
    selBox = null;
  }
  // Corner handles (a constant 9px on screen) and the size tag under a box
  function paintHandles(box, show) {
    var hs = 9 / cam.s;
    handleEls.forEach(function (h) {
      var d = h.dataset.h;
      h.setAttribute("x", (d.indexOf("w") >= 0 ? box.x : box.x + box.w) - hs / 2);
      h.setAttribute("y", (d.indexOf("n") >= 0 ? box.y : box.y + box.h) - hs / 2);
      h.setAttribute("width", hs); h.setAttribute("height", hs);
      h.setAttribute("rx", 2 / cam.s);
      h.setAttribute("visibility", show ? "visible" : "hidden");
    });
    sizeTag.textContent = Math.round(box.w) + " \u00d7 " + Math.round(box.h);
    sizeTag.style.left = ((box.x + box.w / 2) * cam.s + cam.x) + "px";
    sizeTag.style.top = ((box.y + box.h) * cam.s + cam.y + 6) + "px";
    sizeTag.hidden = false;
  }
  // While a shape is being drawn it shows the selection it will have
  function paintDraftBox() {
    var b = draft && draft.box;
    if (!b) return false;
    var isReact = draft.kind === "board";
    selEl.classList.toggle("live", isReact);
    handleEls.forEach(function (h) { h.classList.toggle("live", isReact); });
    sizeTag.classList.toggle("live", isReact);
    selParentEl.setAttribute("visibility", "hidden");
    drawRect(selEl, b, 0);
    paintHandles(b, true);
    return true;
  }
  function updateSelection() {
    if (crop) { hideSelection(); return; }
    scheduleClips();
    if (multi.length) multi = multi.filter(function (id) { return els.has(id); });
    if (multi.length === 1) { selectedId = multi[0]; multi = []; }
    var sel = selectedIds();
    els.forEach(function (e) { if (e._isBoard) e.classList.toggle("is-sel", sel.indexOf(e._id) >= 0); });
    mboxesEl.textContent = "";
    var el = selectedId && els.get(selectedId);
    var b = multi.length ? unionBox(multi) : el && el.isConnected && boxOf(el);
    if (!b) {
      hideSelection();
      if (selectedId && !els.has(selectedId)) { selectedId = null; selectedNode = null; }
      paintDraftBox();
      return;
    }
    var n = !multi.length && selectedNode !== null && el._byId && el._byId[selectedNode];
    if (multi.length) {
      // each object keeps its own outline, plus one box around them all
      multi.forEach(function (id) {
        var oe = els.get(id), ob = boxOf(oe);
        if (!ob) return;
        for (var up = containerOf(oe); up; up = containerOf(up)) if (multi.indexOf(up._id) >= 0) return;   // its frame's outline covers it
        var r = document.createElementNS(SVG, "rect"), tf = turnChain(oe);
        r.setAttribute("class", "mbox");
        drawRect(r, ob, 0);
        if (tf) r.setAttribute("transform", tf);
        mboxesEl.appendChild(r);
      });
      selBox = { x: b.x, y: b.y, w: b.w, h: b.h };
      selParentEl.setAttribute("visibility", "hidden");
    } else if (n) {
      // the element inside, plus a faint outline of its frame
      selBox = { x: b.x + n.x, y: b.y + n.y, w: n.w, h: n.h };
      drawRect(selParentEl, b, 0);
    } else {
      selBox = { x: b.x, y: b.y, w: b.w, h: b.h };
      selParentEl.setAttribute("visibility", "hidden");
    }
    drawRect(selEl, selBox, 0);
    var isReact = !multi.length && !n && kindOf(el) === "board";
    selEl.classList.toggle("live", isReact);
    handleEls.forEach(function (h) { h.classList.toggle("live", isReact); });
    sizeTag.classList.toggle("live", isReact);
    paintHandles(selBox, canWrite && !(moving && moving.moved) && !(el && el._virtual));
    var compSel = multi.length ? multi.some(function (id) { return compish(els.get(id)); }) : compish(el);
    [selEl, sizeTag].concat(handleEls).forEach(function (h) { h.classList.toggle("comp", !!compSel); });
    var srot = selRotation(), stf = srot ? "rotate(" + srot + " " + (selBox.x + selBox.w / 2) + " " + (selBox.y + selBox.h / 2) + ")" : null;
    [selEl].concat(handleEls).forEach(function (h) { if (stf) h.setAttribute("transform", stf); else h.removeAttribute("transform"); });
    if (rotating) sizeTag.textContent = Math.round(rotating.r0 + rotating.delta) + "\u00b0";
    scheduleProps();
  }
  // ---------- spacing handles: drag a selected flex frame's padding or gap on the canvas (as in Figma).
  // Alt also moves the opposite padding; Shift moves all four.
  var spcEl = document.getElementById("spc");
  var spacing = null;   // { el, zone, sx, sy, L0, changed }
  function spacingFrame() {
    if (multi.length || selectedNode !== null || !canWrite || tool !== "select" || spaceHeld) return null;
    var el = selectedId && els.get(selectedId);
    if (!isFlexFrame(el) || el._virtual || !el._box || (el._data && el._data.locked) || selRotation()) return null;
    return el;
  }
  function padOf(L) { var p = Array.isArray(L.pad) ? L.pad : [0, 0, 0, 0]; return [num(p[0]), num(p[1]), num(p[2]), num(p[3])]; }
  // the zones in canvas coordinates: a band along each edge, and each gap between children in the flow
  function spacingZones(el) {
    var b = el._box, L = el._data.layout || {}, p = padOf(L), row = L.dir === "row", m = 5 / cam.s, z = [];
    if (b.w * cam.s < 40 || b.h * cam.s < 40) return z;
    var ix = b.x + p[3], iy = b.y + p[0], iw = b.w - p[1] - p[3], ih = b.h - p[0] - p[2];
    z.push({ id: "p0", side: 0, axis: "y", hit: { x: ix, y: b.y, w: iw, h: Math.max(p[0], m) }, area: [{ x: b.x, y: b.y, w: b.w, h: p[0] }] });
    z.push({ id: "p2", side: 2, axis: "y", hit: { x: ix, y: b.y + b.h - Math.max(p[2], m), w: iw, h: Math.max(p[2], m) }, area: [{ x: b.x, y: b.y + b.h - p[2], w: b.w, h: p[2] }] });
    z.push({ id: "p3", side: 3, axis: "x", hit: { x: b.x, y: iy, w: Math.max(p[3], m), h: ih }, area: [{ x: b.x, y: b.y, w: p[3], h: b.h }] });
    z.push({ id: "p1", side: 1, axis: "x", hit: { x: b.x + b.w - Math.max(p[1], m), y: iy, w: Math.max(p[1], m), h: ih }, area: [{ x: b.x + b.w - p[1], y: b.y, w: p[1], h: b.h }] });
    var kids = childrenOf(el._id).map(function (id) { return els.get(id); }).filter(function (k) { return k && k._box && isFlexItem(k) && !(k._data && k._data.hidden); });
    kids.sort(function (a, c) { return row ? a._box.x - c._box.x : a._box.y - c._box.y; });
    var gaps = [];
    for (var i = 1; i < kids.length; i++) {
      var a = kids[i - 1]._box, c = kids[i]._box;
      var s = row ? a.x + a.w : a.y + a.h, e = row ? c.x : c.y;
      if (e < s - 0.5) continue;   // the next line of a wrapped flow
      gaps.push(row ? { x: s, y: iy, w: e - s, h: ih } : { x: ix, y: s, w: iw, h: e - s });
    }
    if (gaps.length) {
      var area = gaps.map(function (g) { return { x: g.x, y: g.y, w: g.w, h: g.h }; });
      gaps.forEach(function (g, gi) {
        var hit = row ? { x: g.x + g.w / 2 - Math.max(g.w, m) / 2, y: g.y, w: Math.max(g.w, m), h: g.h } : { x: g.x, y: g.y + g.h / 2 - Math.max(g.h, m) / 2, w: g.w, h: Math.max(g.h, m) };
        z.push({ id: "g" + gi, gap: true, axis: row ? "x" : "y", hit: hit, area: area, at: g });
      });
    }
    return z;
  }
  function spacingAt(clientX, clientY) {
    var el = spacingFrame();
    if (!el) return null;
    var w = toWorld(clientX, clientY), zs = spacingZones(el);
    for (var i = zs.length - 1; i >= 0; i--) {   // gaps before padding
      var h = zs[i].hit;
      if (w.x >= h.x && w.x <= h.x + h.w && w.y >= h.y && w.y <= h.y + h.h) return zs[i];
    }
    return null;
  }
  function spacingLabel(el, z) {
    var L = el._data.layout || {};
    return z.gap ? "Gap " + Math.round(num(L.gap)) : "Padding " + Math.round(padOf(L)[z.side]);
  }
  function paintSpacing(z) {
    spcEl.textContent = "";
    var el = z && spacingFrame();
    if (!el) return;
    var NS = "http://www.w3.org/2000/svg";
    z.area.forEach(function (a) {
      if (a.w <= 0 || a.h <= 0) return;
      var r = document.createElementNS(NS, "rect"); r.setAttribute("class", "spc-area");
      r.setAttribute("x", a.x); r.setAttribute("y", a.y); r.setAttribute("width", a.w); r.setAttribute("height", a.h);
      spcEl.appendChild(r);
    });
    // the handle: a short bar across the middle of the hovered zone
    var src = z.gap ? z.at : z.area[0], cx = src.x + src.w / 2, cy = src.y + src.h / 2, len = 12 / cam.s, th = 3 / cam.s;
    if (z.id === "p0" && src.h < 6 / cam.s) cy = el._box.y + 3 / cam.s;
    if (z.id === "p2" && src.h < 6 / cam.s) cy = el._box.y + el._box.h - 3 / cam.s;
    if (z.id === "p3" && src.w < 6 / cam.s) cx = el._box.x + 3 / cam.s;
    if (z.id === "p1" && src.w < 6 / cam.s) cx = el._box.x + el._box.w - 3 / cam.s;
    var hd = document.createElementNS(NS, "rect"); hd.setAttribute("class", "spc-hdl");
    var across = z.axis === "y";   // padding top/bottom and a column's gaps: a horizontal bar
    hd.setAttribute("x", across ? cx - len / 2 : cx - th / 2); hd.setAttribute("y", across ? cy - th / 2 : cy - len / 2);
    hd.setAttribute("width", across ? len : th); hd.setAttribute("height", across ? th : len); hd.setAttribute("rx", th / 2);
    spcEl.appendChild(hd);
    var t = document.createElementNS(NS, "text"); t.setAttribute("class", "spc-tag");
    t.setAttribute("x", cx + (across ? 0 : 8 / cam.s)); t.setAttribute("y", cy + (across ? -8 / cam.s : 4 / cam.s));
    t.setAttribute("text-anchor", across ? "middle" : "start");
    t.style.fontSize = (11 / cam.s) + "px";
    t.textContent = spacingLabel(el, z);
    spcEl.appendChild(t);
  }
  function startSpacing(z, e) {
    var el = spacingFrame();
    if (!el) return false;
    spacing = { el: el, zone: z, sx: e.clientX, sy: e.clientY, L0: cloneJ(el._data.layout || {}), changed: false };
    setCanvasCursor("resize", resizeCursor(z.axis === "x" ? "e" : "n"));
    return true;
  }
  function moveSpacing(e) {
    var sp = spacing, el = sp.el, z = sp.zone;
    var d = (z.axis === "x" ? e.clientX - sp.sx : e.clientY - sp.sy) / cam.s;
    if (!sp.changed && Math.abs(d * cam.s) < 2) return;
    sp.changed = true;
    var L = cloneJ(sp.L0);
    if (z.gap) L.gap = Math.max(0, Math.round(num(sp.L0.gap) + d));
    else {
      var p = padOf(sp.L0), sign = z.side === 0 || z.side === 3 ? 1 : -1, v = Math.max(0, Math.round(p[z.side] + sign * d));
      if (e.shiftKey) p = [v, v, v, v];
      else { p[z.side] = v; if (e.altKey) p[(z.side + 2) % 4] = v; }
      L.pad = p;
    }
    el._data.layout = L;
    reorderAll(); updateSelection();
    var nz = spacingZones(el).filter(function (q) { return q.id === z.id; })[0] || z;
    paintSpacing(nz);
  }
  function endSpacing(cancel) {
    var sp = spacing;
    spacing = null;
    if (!sp.changed) { updateCursor(); return; }
    if (cancel) { sp.el._data.layout = sp.L0; reorderAll(); updateSelection(); paintSpacing(null); updateCursor(); return; }
    setLayout(sp.el, sp.el._data.layout);
    paintSpacing(null);
    propsSig = ""; scheduleProps();
    updateCursor();
  }
  // ---------- hover highlight ----------
  function setHover(box, boardEl, ofEl) {
    if (hoverEl && hoverEl !== boardEl) hoverEl.classList.remove("is-hov");
    hoverEl = boardEl || null;
    if (hoverEl) hoverEl.classList.add("is-hov");
    hovEl.classList.toggle("live", !!(box && boardEl && !boardEl._isFrame && !boardEl._isContainer));
    if (box) drawRect(hovEl, box, -0.5 / cam.s); else hovEl.setAttribute("visibility", "hidden");
    hovEl.classList.toggle("comp", !!(box && ofEl && compish(ofEl)));
    var tf = box && ofEl ? turnChain(ofEl) : "";   // turns with the object (and the frames around it)
    if (tf) hovEl.setAttribute("transform", tf); else hovEl.removeAttribute("transform");
  }
  // resize cursors follow the object's rotation, in 45-degree steps
  function resizeCursor(dir) { return resizeCursorCss((HANDLE_ANGLE[dir] || 0) + selRotation()); }
  function updateHover(e) {
    if (tool !== "select" || pointers.size || resizing || moving || spacing) { setHover(null); if (!spacing) paintSpacing(null); return; }
    if (e.altKey && selBox) {
      var hid = hitTest(e.clientX, e.clientY), hel = hid && els.get(hid), hb = hel && selectedIds().indexOf(hid) < 0 && boxOf(hel);
      if (!hb) { var hc = selectedId && containerOf(els.get(selectedId)); hb = hc && hc._box; }
      if (hb) { setHover(hb, null); showDistances(selBox, hb); return; }
    }
    clearDistances();
    var dir = handleAt(e.clientX, e.clientY);
    if (dir) {
      setHover(null); paintSpacing(null);
      setCanvasCursor("resize", resizeCursor(dir));
      return;
    }
    var rcorner = rotateZoneAt(e.clientX, e.clientY);
    if (rcorner) { setHover(null); paintSpacing(null); setCanvasCursor("rotate", svgCursor("rotate", CORNER_TURN[rcorner] + selRotation(), "alias")); return; }
    var szone = spacingAt(e.clientX, e.clientY);
    paintSpacing(szone);
    if (szone) { setHover(null); setCanvasCursor("resize", resizeCursor(szone.axis === "x" ? "e" : "n")); return; }
    if (surface.dataset.cursor !== "select" || surface.style.cursor) updateCursor();
    var id = pickInInstance(hitTest(e.clientX, e.clientY)), el = id && els.get(id);
    if (!el) { setHover(null); return; }
    var b = boxOf(el);
    if (!b) { setHover(null); return; }
    if (el._isFrame && !el._loose && selectedId === id && selectedNode !== null) {
      var ni = pickNode(el, toWorld(e.clientX, e.clientY), "click");
      var n = ni !== null && el._byId[ni];
      if (!n || ni === selectedNode) { setHover(null); return; }
      setHover({ x: b.x + n.x, y: b.y + n.y, w: n.w, h: n.h }, null);
      return;
    }
    if ((id === selectedId && selectedNode === null) || multi.indexOf(id) >= 0) { setHover(null, el._isBoard ? el : null); return; }
    setHover(b, el._isBoard ? el : null, el);
  }
  // ---------- resizing from the handles (corners) and edges ----------
  function handleAt(clientX, clientY) {
    if (!selBox || !canWrite || tool !== "select" || spaceHeld) return null;
    if (selectedIds().some(function (id) { var e = els.get(id); return e && e._virtual; })) return null;   // its size follows the main
    if (selectedIds().some(function (id) { var e = els.get(id); return e && e._data && e._data.locked; })) return null;
    var r = surfaceRect(), px = clientX - r.left, py = clientY - r.top;
    var x0 = selBox.x * cam.s + cam.x, y0 = selBox.y * cam.s + cam.y;
    var x1 = x0 + selBox.w * cam.s, y1 = y0 + selBox.h * cam.s;
    var srot = selRotation();
    if (srot) { var lp = rotPoint(px, py, (x0 + x1) / 2, (y0 + y1) / 2, -srot); px = lp.x; py = lp.y; }
    var C = 7, E = 4;
    var nearW = Math.abs(px - x0) <= C, nearE = Math.abs(px - x1) <= C, nearN = Math.abs(py - y0) <= C, nearS = Math.abs(py - y1) <= C;
    if (nearN && nearW) return "nw";
    if (nearN && nearE) return "ne";
    if (nearS && nearW) return "sw";
    if (nearS && nearE) return "se";
    if (x1 - x0 < 16 || y1 - y0 < 16) return null;
    var inX = px > x0 && px < x1, inY = py > y0 && py < y1;
    if (inX && Math.abs(py - y0) <= E) return "n";
    if (inX && Math.abs(py - y1) <= E) return "s";
    if (inY && Math.abs(px - x0) <= E) return "w";
    if (inY && Math.abs(px - x1) <= E) return "e";
    return null;
  }
  // Just outside a corner of the one selected object: drag there to rotate it
  // what a rotate drag turns: a turnable object keeps data.rotation; a vector has the turn baked into its points
  function canTurn(el) {
    if (!el || el._virtual || (el._data && el._data.locked)) return false;
    return isPathKind(kindOf(el)) || canRotate(el);
  }
  // the selected objects a rotate drag acts on (inner frame elements don't turn)
  function turnTargets() {
    if (selectedNode !== null) return [];
    var ids = multi.length ? multi.slice() : selectedId ? [selectedId] : [];
    var set = new Set(ids);
    return ids.map(function (id) { return els.get(id); }).filter(function (el) {
      if (!canTurn(el)) return false;
      for (var p = containerOf(el); p; p = containerOf(p)) if (set.has(p._id)) return false;   // turns with its frame
      return true;
    });
  }
  // Every command as absolute M / L / C / Q / Z (relative ones, H and V converted), for turning a path
  function absPathD(d) {
    var out = [], cx = 0, cy = 0, sx = 0, sy = 0;
    String(d || "").replace(/([MLCQSTHVZmlcqsthvz])([^MLCQSTHVZmlcqsthvz]*)/g, function (_, c, rest) {
      var n = (rest.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []).map(Number), C = c.toUpperCase(), rel = c !== C, k = 0;
      if (C === "Z") { out.push("Z"); cx = sx; cy = sy; return; }
      var size = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4 }[C];
      while (k + size <= n.length) {
        var a = n.slice(k, k + size); k += size;
        if (C === "H") { a = [rel ? cx + a[0] : a[0], cy]; }
        else if (C === "V") { a = [cx, rel ? cy + a[0] : a[0]]; }
        else if (rel) a = a.map(function (v, i) { return v + (i % 2 ? cy : cx); });
        var cmd = C === "H" || C === "V" || C === "T" ? "L" : C === "S" ? "C" : C;
        if (C === "S") a = [cx, cy].concat(a);   // smooth curves lose their reflection: close enough for a turn
        if (C === "M" && out.length && k > size) cmd = "L";
        out.push(cmd + a.join(" "));
        cx = a[a.length - 2]; cy = a[a.length - 1];
        if (cmd === "M") { sx = cx; sy = cy; }
      }
    });
    return out.join(" ");
  }
  // a path's points turned by deg about world point c (the path is drawn offset by its dx, dy)
  function turnPathD(d, ox, oy, c, deg) {
    return mapPathD(absPathD(d), function (x, y) { var q = rotPoint(x + ox, y + oy, c.x, c.y, deg); return { x: q.x - ox, y: q.y - oy }; }, 1, 1);
  }
  function rotateZoneAt(clientX, clientY) {
    if (!selBox || !canWrite || tool !== "select" || spaceHeld || selectedNode !== null) return false;
    if (!turnTargets().length) return false;
    var r = surfaceRect(), px = clientX - r.left, py = clientY - r.top;
    var x0 = selBox.x * cam.s + cam.x, y0 = selBox.y * cam.s + cam.y, x1 = x0 + selBox.w * cam.s, y1 = y0 + selBox.h * cam.s;
    var lp = rotPoint(px, py, (x0 + x1) / 2, (y0 + y1) / 2, -selRotation());
    if (lp.x > x0 && lp.x < x1 && lp.y > y0 && lp.y < y1) return false;
    var corners = { nw: [x0, y0], ne: [x1, y0], sw: [x0, y1], se: [x1, y1] }, best = null, bd = Infinity;
    Object.keys(corners).forEach(function (k) { var d = Math.hypot(lp.x - corners[k][0], lp.y - corners[k][1]); if (d < bd) { bd = d; best = k; } });
    return bd <= 24 ? best : false;
  }
  var rotating = null;   // { c, a0, r0, items, changed, corner, delta }
  function startRotate(e) {
    var targets = turnTargets();
    if (!targets.length) return false;
    var c = { x: selBox.x + selBox.w / 2, y: selBox.y + selBox.h / 2 }, w = toWorld(e.clientX, e.clientY);
    var items = targets.map(function (el) {
      var it = { id: el._id, el: el, kind: kindOf(el), r0: rotationOf(el), had: el._data && "rotation" in el._data };
      if (isPathKind(it.kind)) { it.d0 = el._d || el.getAttribute("d") || ""; it.ox = el._dx || 0; it.oy = el._dy || 0; }
      else {
        it.b0 = { x: el._box.x, y: el._box.y, w: el._box.w, h: el._box.h };
        it.fixed = isFlexItem(el);   // the frame's layout places it: it only turns in place
        if (el._isContainer && !it.fixed) it.kids = descendantsOf(el._id).map(function (id) { var d = els.get(id); return d ? { el: d, o: originOf(d) } : null; }).filter(Boolean);
      }
      return it;
    });
    rotating = { c: c, a0: Math.atan2(w.y - c.y, w.x - c.x), r0: selRotation(), items: items, changed: false, delta: 0, corner: rotateZoneAt(e.clientX, e.clientY) || "nw" };
    setCanvasCursor("rotate", svgCursor("rotate", CORNER_TURN[rotating.corner] + rotating.r0, "alias"));
    return true;
  }
  function norm180(deg) { return Math.round((((deg + 180) % 360 + 360) % 360 - 180) * 10) / 10; }
  // turn every item by delta degrees about the selection's centre
  function applyTurn(g, delta) {
    g.items.forEach(function (it) {
      var el = it.el;
      if (isPathKind(it.kind)) { setPathD(el, delta ? turnPathD(it.d0, it.ox, it.oy, g.c, delta) : it.d0); return; }
      var deg = norm180(it.r0 + delta);
      if (deg) el._data.rotation = deg; else if (it.had) el._data.rotation = 0; else delete el._data.rotation;
      if (!it.fixed && g.items.length > 1) {
        var b = it.b0, q = rotPoint(b.x + b.w / 2, b.y + b.h / 2, g.c.x, g.c.y, delta);
        var nx = r1(q.x - b.w / 2), ny = r1(q.y - b.h / 2), mx = nx - b.x, my = ny - b.y;
        el._box.x = nx; el._box.y = ny;
        if (it.kids) it.kids.forEach(function (k) { placeAt(k.el, k.o, mx, my); });
        positionTree(el);
      } else applyRotation(el, el._box);
    });
  }
  function moveRotate(e) {
    var g = rotating, w = toWorld(e.clientX, e.clientY);
    var deg = g.r0 + (Math.atan2(w.y - g.c.y, w.x - g.c.x) - g.a0) * 180 / Math.PI;
    deg = e.shiftKey ? Math.round(deg / 15) * 15 : Math.round(deg * 10) / 10;
    var delta = norm180(deg - g.r0);
    if (!g.changed && Math.abs(delta) < 0.5) return;
    g.changed = true;
    g.delta = delta;
    applyTurn(g, delta);
    setCanvasCursor("rotate", svgCursor("rotate", CORNER_TURN[g.corner] + g.r0 + delta, "alias"));
    updateSelection();
  }
  function endRotate(cancel) {
    var g = rotating;
    rotating = null;
    if (!g) return;
    if (cancel || !g.changed) {
      applyTurn(g, 0);
      g.items.forEach(function (it) { if (it.had) it.el._data.rotation = it.r0; });
    } else {
      g.items.forEach(function (it) {
        var el = it.el;
        if (isPathKind(it.kind)) { saveMove(it.id, { d: el._d }); return; }
        var deg = rotationOf(el), patch = { rotation: deg ? Math.round(deg * 10) / 10 : null };
        if (!it.fixed && g.items.length > 1) {
          patch.x = el._box.x; patch.y = el._box.y;
          if (it.kids) it.kids.forEach(function (k) { saveMove(k.el._id, originOf(k.el)); });
        }
        if (patch.rotation === null) delete el._data.rotation; else el._data.rotation = patch.rotation;
        saveMove(it.id, patch);
      });
      if (g.items.some(function (it) { return it.el._isContainer || isFlexItem(it.el); })) layoutReadback();
    }
    updateSelection();
    updateCursor();
  }
  function resizeItem(id, node, box) {
    var el = els.get(id);
    var r = { id: id, el: el, b0: { x: box.x, y: box.y, w: box.w, h: box.h }, kind: kindOf(el), node: node };
    if (isPathKind(r.kind)) { r.d0 = el._d || el.getAttribute("d") || ""; r.ox = el._dx || 0; r.oy = el._dy || 0; }
    if (r.kind === "frame") r.nodes0 = JSON.stringify(el._nodes || []);
    return r;
  }
  function startResize(dir, e) {
    if (!selBox) return false;
    var items;
    if (multi.length) {
      items = multi.map(function (id) { var b = boxOf(els.get(id)); return b && resizeItem(id, null, b); }).filter(Boolean);
    } else {
      if (!els.get(selectedId)) return false;
      items = [resizeItem(selectedId, selectedNode, selBox)];
    }
    items.forEach(function (it) { if (it.node === null && it.el && it.el._isContainer) it.plan = constraintPlan(it.el); });
    var only = items.length === 1 ? items[0] : null;
    resizing = { dir: dir, b0: { x: selBox.x, y: selBox.y, w: selBox.w, h: selBox.h }, sx: e.clientX, sy: e.clientY, changed: false,
      items: items, min: only && only.kind === "board" && only.node === null ? 40 : 1, lockAspect: !!(only && only.kind === "image" && only.node === null) };
    return true;
  }
  function resizedBox(r, dx, dy, lock) {
    var b = r.b0, d = r.dir, min = r.min;
    var x0 = b.x, y0 = b.y, x1 = b.x + b.w, y1 = b.y + b.h;
    if (d.indexOf("w") >= 0) x0 = Math.min(x0 + dx, x1 - min);
    if (d.indexOf("e") >= 0) x1 = Math.max(x1 + dx, x0 + min);
    if (d.indexOf("n") >= 0) y0 = Math.min(y0 + dy, y1 - min);
    if (d.indexOf("s") >= 0) y1 = Math.max(y1 + dy, y0 + min);
    if (lock && d.length === 2 && b.w > 0 && b.h > 0) {
      var w = x1 - x0, h = y1 - y0;
      if (w / b.w > h / b.h) h = w * b.h / b.w; else w = h * b.w / b.h;
      if (d.indexOf("w") >= 0) x0 = x1 - w; else x1 = x0 + w;
      if (d.indexOf("n") >= 0) y0 = y1 - h; else y1 = y0 + h;
    }
    return { x: r1(x0), y: r1(y0), w: r1(x1 - x0), h: r1(y1 - y0) };
  }
  function styleNodeBox(frame, n) {
    var c = childEl(frame, n.i);
    if (!c) return;
    c.style.left = n.x + "px"; c.style.top = n.y + "px"; c.style.height = n.h + "px";
    if (n.t === "text") {
      c.style.lineHeight = (n.lh > 0 ? n.lh : n.h) + "px";
      if (n.fw) { c.style.width = n.w + "px"; c.style.whiteSpace = "pre-wrap"; c.style.overflowWrap = "break-word"; }
    } else c.style.width = n.w + "px";
  }
  // Resizing a text keeps its font and line height (like slides-spike): the new width wraps
  // its lines, and its height follows the text unless the height was dragged too.
  function fitTextNode(frame, n, nb, fixedH) {
    if (!(n.lh > 0)) n.lh = n.h;
    n.w = nb.w; n.fw = 1;
    if (fixedH) { n.h = nb.h; n.fh = 1; }
    else {
      delete n.fh;
      var c = childEl(frame, n.i);
      if (c) {
        c.style.width = n.w + "px"; c.style.whiteSpace = "pre-wrap"; c.style.overflowWrap = "break-word"; c.style.height = "auto";
        n.h = Math.max(n.lh, Math.ceil(c.offsetHeight));
      }
    }
    styleNodeBox(frame, n);
  }
  // Apply a new box to what's being resized; returns the patch to save (or null for frame elements)
  function applyResize(r, nb, quiet) {
    var el = r.el;
    if (r.node !== null) {
      var fb = el._box, n = el._byId[r.node];
      if (!n) return null;
      n.x = r1(nb.x - fb.x); n.y = r1(nb.y - fb.y);
      if (n.t === "text") fitTextNode(el, n, nb, Math.abs(nb.h - r.b0.h) > 0.05);
      else { n.w = nb.w; n.h = nb.h; styleNodeBox(el, n); }
      return null;
    }
    if (!isPathKind(r.kind)) {
      if (isFlexItem(el) || isFlexFrame(el)) {
        var sz0 = sizeOf(el), sz1 = { w: sz0.w, h: sz0.h };
        if (Math.abs(nb.w - r.b0.w) > 0.05) sz1.w = "fixed";
        if (Math.abs(nb.h - r.b0.h) > 0.05) sz1.h = "fixed";
        if (sz1.w !== sz0.w || sz1.h !== sz0.h) { el._data.size = sz1; r.sizeChanged = true; }
      }
      el._box = { x: nb.x, y: nb.y, w: nb.w, h: nb.h };
      if (!quiet) {
        positionTree(el);
        if (isFlexItem(el) || isFlexFrame(el) || el._isContainer) layoutReadback();
      }
      var patch = { x: nb.x, y: nb.y, w: nb.w, h: nb.h };
      if (r.sizeChanged) patch.size = el._data.size;
      if (r.kind === "frame" && el._nodes) {
        // a frame's background (or a loose element's own box) follows the frame
        el._nodes = JSON.parse(r.nodes0);
        el._byId = {};
        el._nodes.forEach(function (m) { el._byId[m.i] = m; });
        el._nodes.forEach(function (m) {
          var root = el._loose && m.p === -1 && num(m.x) === 0 && num(m.y) === 0;
          if (root && m.t === "text") {
            fitTextNode(el, m, nb, Math.abs(nb.h - r.b0.h) > 0.05);
            if (m.h !== nb.h) {   // the box hugs the wrapped text
              el._box.h = m.h; patch.h = m.h;
              if (!quiet) positionTree(el);
            }
          } else if (m.bg || root) { m.w = nb.w; m.h = nb.h; styleNodeBox(el, m); }
        });
        patch.nodes = el._nodes;
      }
      return patch;
    }
    // a pencil stroke or pen vector: map every point and curve handle into the new box, drop the offset
    var b = r.b0, sx = b.w ? nb.w / b.w : 1, sy = b.h ? nb.h / b.h : 1, ox = r.ox || 0, oy = r.oy || 0;
    var d = mapPathD(r.d0, function (x, y) { return { x: nb.x + (x + ox - b.x) * sx, y: nb.y + (y + oy - b.y) * sy }; }, sx, sy);
    setPathD(el, d);
    el._dx = 0; el._dy = 0; el.removeAttribute("transform");
    return { d: d, dx: 0, dy: 0 };
  }
  // Rewrite a path's coordinates: absolute points (M, L, C, Q, S, T, H, V) go through `at`; relative
  // ones (lower case) are steps, so they only scale. Z and anything unrecognised stay as they were.
  function mapPathD(d, at, sx, sy) {
    return String(d || "").replace(/([MLCQSTHVZmlcqsthvz])([^MLCQSTHVZmlcqsthvz]*)/g, function (_, c, rest) {
      var n = (rest.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []).map(Number);
      if (c === "Z" || c === "z" || !n.length) return c + rest;
      var out = [];
      if (c === "H") n.forEach(function (x) { out.push(r1(at(x, 0).x)); });
      else if (c === "V") n.forEach(function (y) { out.push(r1(at(0, y).y)); });
      else if (c === "h") n.forEach(function (x) { out.push(r1(x * sx)); });
      else if (c === "v") n.forEach(function (y) { out.push(r1(y * sy)); });
      else if (c === c.toUpperCase()) for (var k = 0; k + 1 < n.length; k += 2) { var q = at(n[k], n[k + 1]); out.push(r1(q.x), r1(q.y)); }
      else for (var j = 0; j + 1 < n.length; j += 2) out.push(r1(n[j] * sx), r1(n[j + 1] * sy));
      return c + out.join(" ") + " ";
    }).replace(/\s+/g, " ").trim();
  }
  // Map an item's box from the selection's old box into its new one
  function mapBox(b, from, to) {
    var sx = from.w ? to.w / from.w : 1, sy = from.h ? to.h / from.h : 1;
    return { x: r1(to.x + (b.x - from.x) * sx), y: r1(to.y + (b.y - from.y) * sy), w: Math.max(1, r1(b.w * sx)), h: Math.max(1, r1(b.h * sy)) };
  }
  // ---------- constraints: how a child follows its frame when the frame is resized ----------
  // data.constraints = { h: "left" | "right" | "lr" | "center" | "scale", v: "top" | "bottom" | "tb" | "center" | "scale" }.
  // Absent means left / top. Applies to children placed by position (not flex-flow children).
  var CON_H = [["left", "Left"], ["right", "Right"], ["lr", "Left & right"], ["center", "Center"], ["scale", "Scale"]];
  var CON_V = [["top", "Top"], ["bottom", "Bottom"], ["tb", "Top & bottom"], ["center", "Center"], ["scale", "Scale"]];
  function constraintsOf(el) {
    var c = el && el._data && el._data.constraints;
    c = c && typeof c === "object" ? c : {};
    var ok = function (list, v, d) { return list.some(function (o) { return o[0] === v; }) ? v : d; };
    return { h: ok(CON_H, c.h, "left"), v: ok(CON_V, c.v, "top") };
  }
  function followsConstraints(el) { return !!(el && el._id && containerOf(el) && !isFlexItem(el)); }
  // one axis: where the child starts (p) and how long it is (l), for a parent going from P0 to P1
  function constrainAxis(mode, p, l, P0p, P0l, P1p, P1l) {
    if (mode === "end") return [p + (P1p + P1l) - (P0p + P0l), l];
    if (mode === "both") return [P1p + (p - P0p), Math.max(1, l + P1l - P0l)];
    if (mode === "center") return [P1p + P1l / 2 + (p + l / 2 - P0p - P0l / 2) - l / 2, l];
    if (mode === "scale") { var k = P0l ? P1l / P0l : 1; return [P1p + (p - P0p) * k, Math.max(1, l * k)]; }
    return [P1p + (p - P0p), l];
  }
  function constrainBox(el, b, P0, P1) {
    var c = constraintsOf(el);
    var mh = c.h === "right" ? "end" : c.h === "lr" ? "both" : c.h, mv = c.v === "bottom" ? "end" : c.v === "tb" ? "both" : c.v;
    var hx = constrainAxis(mh, b.x, b.w, P0.x, P0.w, P1.x, P1.w), vy = constrainAxis(mv, b.y, b.h, P0.y, P0.h, P1.y, P1.h);
    return { x: r1(hx[0]), y: r1(vy[0]), w: r1(hx[1]), h: r1(vy[1]) };
  }
  function sameBox(a, b) { return Math.abs(a.x - b.x) < 0.05 && Math.abs(a.y - b.y) < 0.05 && Math.abs(a.w - b.w) < 0.05 && Math.abs(a.h - b.h) < 0.05; }
  // Snapshot of everything inside a frame that follows constraints, nested frames included
  function constraintPlan(parent) {
    if (!parent || !parent._isContainer) return null;
    var plan = objectsIn(parent._content).filter(function (c) { return !isFlexItem(c); }).map(function (c) {
      var b = boxOf(c);
      if (!b) return null;
      var r = resizeItem(c._id, null, b);
      r.cur = { x: b.x, y: b.y, w: b.w, h: b.h };
      r.kids = constraintPlan(c);
      return r;
    }).filter(Boolean);
    return plan.length ? plan : null;
  }
  // Move and resize a plan's objects for their parent going from P0 to P1 (or back to where they were)
  function applyPlan(plan, P0, P1, ignore) {
    if (!plan) return;
    plan.forEach(function (r) {
      var nb = ignore ? r.b0 : constrainBox(r.el, r.b0, P0, P1);
      if (sameBox(nb, r.cur)) return;   // unchanged, and so is everything inside it
      r.cur = nb;
      var patch = applyResize(r, nb, true);
      r.patch = sameBox(nb, r.b0) ? null : patch;
      applyPlan(r.kids, r.b0, nb, ignore);
    });
  }
  function savePlan(plan) {
    if (!plan) return;
    plan.forEach(function (r) {
      if (r.patch) {
        if (r.kind === "frame" && r.el._nodes) r.el._nodesKey = JSON.stringify(r.el._nodes);
        saveMove(r.id, r.patch, 0);
      }
      savePlan(r.kids);
    });
  }
  function cancelResize() {
    if (!resizing) return;
    var g = resizing;
    resizing = null;
    if (g.changed) g.items.forEach(function (r) {
      if (isPathKind(r.kind)) { setPathD(r.el, r.d0); r.el._dx = r.ox; r.el._dy = r.oy; if (r.ox || r.oy) r.el.setAttribute("transform", "translate(" + r.ox + " " + r.oy + ")"); }
      else { applyPlan(r.plan, r.b0, r.b0, true); applyResize(r, r.b0); }
      if (r.node !== null && r.kind === "frame") { var n0 = JSON.parse(r.nodes0); r.el._nodes = n0; buildFrameBody(r.el); }
    });
    updateSelection();
  }
  // Topmost object under a screen point: walk the scene tree from the top, inside frames first
  function objectsIn(node) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) {
      var el = c._obj;
      if (el && el._id && els.get(el._id) === el) out.push(el);
    }
    return out;
  }
  function hitTest(clientX, clientY) {
    var tol = 6 / cam.s;
    // w: the point in the frame of what's being scanned (a turned object is tested in its own unturned frame)
    function scan(node, top, w) {
      function inBox(b, t) { return b && w.x >= b.x - t && w.x <= b.x + b.w + t && w.y >= b.y - t && w.y <= b.y + b.h + t; }
      var kids = objectsIn(node);
      for (var i = kids.length - 1; i >= 0; i--) {
        var el = kids[i], d = el._data || {};
        if (d.hidden || d.locked) continue;
        var k = kindOf(el), b = el._box, w0 = w, rot = canRotate(el) ? rotationOf(el) : 0;
        if (rot && b) w = rotPoint(w.x, w.y, b.x + b.w / 2, b.y + b.h / 2, -rot);
        var onLabel = top && el._isBoard && b && w.x >= b.x && w.x <= b.x + b.w && w.y >= b.y - 24 / cam.s && w.y < b.y;
        if (el._isContainer) {
          var inside = inBox(b, 0);
          if (inside || d.clip === false) { var r = scan(el._content, false, w); if (r) return r; }
          if (inside || onLabel) return el._id;
          w = w0;
          continue;
        }
        if (isPathKind(k)) {
          var pt = art.createSVGPoint();
          pt.x = w.x - (el._dx || 0); pt.y = w.y - (el._dy || 0);
          var prev = el.style.strokeWidth;
          el.style.strokeWidth = String(Math.max(3, tol * 2));
          var hit = false;
          try { hit = el.isPointInStroke(pt) || (!!el.style.fill && el.isPointInFill(pt)); } catch (e) {}
          el.style.strokeWidth = prev;
          if (hit) return el._id;
          w = w0;
          continue;
        }
        if (inBox(b, el._isBoard ? 0 : tol) || onLabel) return el._id;
        w = w0;
      }
      return null;
    }
    return scan(boardsLayer, true, toWorld(clientX, clientY));
  }
  function originOf(el) {
    var k = kindOf(el);
    if (isPathKind(k)) return { dx: el._dx || 0, dy: el._dy || 0 };
    return { x: el._box.x, y: el._box.y };
  }
  // Place an object at origin + (dx, dy) on screen; returns the patch to save
  function placeAt(el, orig, dx, dy) {
    var k = kindOf(el);
    if (isPathKind(k)) {
      var p = { dx: r1(orig.dx + dx), dy: r1(orig.dy + dy) };
      el._dx = p.dx; el._dy = p.dy;
      el.setAttribute("transform", "translate(" + p.dx + " " + p.dy + ")");
      return p;
    }
    var q = { x: r1(orig.x + dx), y: r1(orig.y + dy) };
    el._box.x = q.x; el._box.y = q.y;
    positionTree(el);
    return q;
  }
  function saveMove(id, patch, attempt) {
    if (!attempt && routeComponentWrite(id, patch)) return;
    saveMoveRaw(id, patch, attempt);
    if (!attempt) scheduleInstances();
  }
  function saveMoveRaw(id, patch, attempt) {
    if (!attempt && els.get(id)) recordChange(id, liveData(els.get(id)));
    if (!shapes || String(id).indexOf("local-") === 0 || uploadingIds.has(id)) return;
    setStatus("saving", "Saving…");
    track1(id, shapes.doc(id).update(patch)).catch(function (err) {
      if (err && err.code === "unavailable" && !attempt) {
        setTimeout(function () { saveMove(id, patch, 1); }, 600 + Math.random() * 900);
        return;
      }
      setStatus("error", describe(err));
    });
  }
  // Delete what's selected: a whole object, or an element (and everything inside it) within a frame
  // What deleting these takes with it: frames' contents, but not the layers drawn inside an instance.
  // A deleted main component's instances here become plain frames first, so they keep how they look.
  function deletionSet(picked) {
    var ids = withChildren(picked).filter(function (id) { var e = els.get(id); return e && (!e._virtual || picked.indexOf(id) >= 0); });
    ids.forEach(function (id) {
      if (!isMain(els.get(id))) return;
      instancesOf(id).forEach(function (iid) { var ie = els.get(iid); if (ie && !ie._virtual && ids.indexOf(iid) < 0) detachInstance(iid); });
    });
    return ids;
  }
  function deleteSelected() {
    if (!canWrite) return;
    if (multi.length) {
      var ids = deletionSet(multi.slice());
      select(null);
      ids.reverse().forEach(deleteObject);
      reorderAll();
      return;
    }
    if (!selectedId) return;
    var el = els.get(selectedId);
    if (!el) return;
    if (nudge && nudge.id === selectedId) { clearTimeout(nudge.timer); nudge = null; }
    if (selectedNode !== null && el._byId) {
      var ids = subtree(el, selectedNode);
      el._nodes = el._nodes.filter(function (n) { return !ids.has(n.i); });
      buildFrameBody(el);
      saveFrameNodes(el);
      select(selectedId);   // keep the frame selected
      return;
    }
    var id = selectedId;
    var dids = deletionSet([id]);
    select(null);
    dids.reverse().forEach(function (did) { deleteObject(did); });
    reorderAll();
  }
  function deleteObject(id) {
    var el = els.get(id);
    if (!el) return;
    if (el._virtual) { var vr = instanceRoot(el); if (vr && isInstance(vr)) writeOverride(vr, el._virtual.key, { hidden: true }); return; }   // as in Figma, a layer in an instance hides
    scheduleInstances();
    if (nudge && nudge.id === id) { clearTimeout(nudge.timer); nudge = null; }
    if (groupNudge) groupNudge.patches.delete(id);
    recordChange(id, null);
    gone.add(id);
    if (liveBoard === el) setLive(null);
    if (el._isContainer) objectsIn(el._content).forEach(function (k) { boardsLayer.appendChild(nodeOf(k)); });   // its contents stay until they're deleted too
    nodeOf(el).remove();
    els.delete(id);
    uploadingIds.delete(id);
    updateCount();
    scheduleLayers();
    if (shapes && String(id).indexOf("local-") !== 0) {
      setStatus("saving", "Saving…");
      shapes.doc(id).delete().catch(function (err) { setStatus("error", describe(err)); });
    }
  }

  var nudge = null;   // { id, patch, timer }
  var groupNudge = null;   // { patches: Map, timer }
  function nudgeSelected(dx, dy) {
    if (multi.length) {
      if (!groupNudge) groupNudge = { patches: new Map(), timer: null };
      withChildren(multi).forEach(function (id) { var g = els.get(id); if (g && !g._data.locked) groupNudge.patches.set(id, placeAt(g, originOf(g), dx, dy)); });
      updateSelection();
      clearTimeout(groupNudge.timer);
      var gn = groupNudge;
      gn.timer = setTimeout(function () { gn.patches.forEach(function (patch, id) { saveMove(id, patch, 0); }); if (groupNudge === gn) groupNudge = null; }, 350);
      return;
    }
    var el = selectedId && els.get(selectedId);
    if (!el || el._virtual) return;
    if (selectedNode !== null && el._nodes) {
      moveNodeTree(el, selectedNode, treeOrigins(el, selectedNode, true), dx, dy);
      updateSelection();
      if (nudge) clearTimeout(nudge.timer);
      nudge = { id: el._id, timer: setTimeout(function () { saveFrameNodes(el); nudge = null; }, 350), frame: el };
      return;
    }
    if (el._data && el._data.locked) return;
    if (el._isContainer && childrenOf(el._id).length) {   // a frame nudges with its contents
      withChildren([el._id]).forEach(function (id) { var g = els.get(id); if (g) saveMove(id, placeAt(g, originOf(g), dx, dy), 0); });
      updateSelection();
      return;
    }
    var patch = placeAt(el, originOf(el), dx, dy);
    updateSelection();
    if (nudge && nudge.id !== selectedId) {
      clearTimeout(nudge.timer);
      if (nudge.frame) saveFrameNodes(nudge.frame); else saveMove(nudge.id, nudge.patch, 0);
    }
    if (nudge) clearTimeout(nudge.timer);
    var id = selectedId;
    nudge = { id: id, patch: patch, timer: setTimeout(function () { saveMove(id, patch, 0); nudge = null; }, 350) };
  }

  // ---------- layers panel: top-level objects (topmost first), frames expand into their element tree ----------
  var layersEl = document.getElementById("layers");
  var layersList = document.getElementById("layers-list");
  var layersToggle = document.getElementById("layers-toggle");
  var LAYERS_KEY = "hyspace.layers";
  var expanded = new Set();     // "objId" or "objId:nodeId"
  var layersQueued = false;
  var ICONS = {
    rect: '<rect x="4" y="6" width="16" height="12" rx="1.5"></rect>',
    component: '<path d="M12 3.5l3.2 3.2L12 9.9 8.8 6.7zM12 14.1l3.2 3.2-3.2 3.2-3.2-3.2zM6.7 8.8l3.2 3.2-3.2 3.2L3.5 12zM17.3 8.8l3.2 3.2-3.2 3.2-3.2-3.2z"></path>',
    instance: '<path d="M12 4L20 12 12 20 4 12z"></path>',
    path: '<path d="M4 16c3-6 5-8 7-5s4 2 9-5"></path>',
    vector: '<path d="M5 18L12 6l7 12"></path><rect x="3.5" y="16.5" width="3" height="3" rx="0.5"></rect><rect x="10.5" y="4.5" width="3" height="3" rx="0.5"></rect><rect x="17.5" y="16.5" width="3" height="3" rx="0.5"></rect>',   // drawn with the pen
    image: '<rect x="4" y="5" width="16" height="14" rx="1.5"></rect><path d="M4 16l5-5 4 4 2-2 5 5"></path>',
    board: '<path d="M6.2 7.2L1.4 12l4.8 4.8M17.8 7.2l4.8 4.8-4.8 4.8M14.2 3.4l-4.4 17.2"></path>',   // </> a code layer (a live prototype page)
    frame: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"></path>',
    box: '<rect x="5" y="5" width="14" height="14" rx="2"></rect>',
    text: '<path d="M5 6.5V5h14v1.5"></path><path d="M12 5v14"></path><path d="M9.5 19h5"></path>',   // same T as the toolbar
    check: '<rect x="5" y="5" width="14" height="14" rx="2"></rect><path d="M8.5 12l2.5 2.5 4.5-5"></path>',
    field: '<rect x="3.5" y="7" width="17" height="10" rx="2"></rect><path d="M7 10v4"></path>',
    img: '<rect x="4" y="5" width="16" height="14" rx="1.5"></rect><path d="M4 16l5-5 4 4 2-2 5 5"></path>',
    svg: '<path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"></path>',
    ellipse: '<ellipse cx="12" cy="12" rx="8" ry="6.5"></ellipse>',
    line: '<path d="M5 19L19 5"></path>',
    arrow: '<path d="M5 19L19 5M10 5h9v9"></path>',
    container: '<path d="M7 3v18M17 3v18M3 7h18M3 17h18"></path>',
    flexRow: '<rect x="3.75" y="3.75" width="6.4" height="16.5"></rect><rect x="13.85" y="3.75" width="6.4" height="16.5"></rect>',
    flexCol: '<rect x="3.75" y="3.75" width="16.5" height="6.4"></rect><rect x="3.75" y="13.85" width="16.5" height="6.4"></rect>',
    group: '<rect x="4" y="4" width="16" height="16" rx="2" stroke-dasharray="3 2.5"></rect>'
  };
  var EYE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"></path><circle cx="12" cy="12" r="2.8"></circle></svg>';
  var EYE_OFF = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.1 3.8M6.2 7.6A16.6 16.6 0 0 0 2 12s3.6 6 10 6c1.6 0 3-.4 4.2-1"></path></svg>';
  var LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>';
  var UNLOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 7.6-1.7"></path></svg>';
  var CHEV = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  function iconSvg(name) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.box) + '</svg>';
  }
  function topLevelEls() {
    var out = [];
    (function walk(node) {
      var kids = objectsIn(node);
      for (var i = kids.length - 1; i >= 0; i--) {
        out.push(kids[i]);
        if (kids[i]._isContainer) walk(kids[i]._content);
      }
    })(boardsLayer);
    return out;   // every object, topmost first; the layers panel nests them by parent
  }
  function objName(el) {
    var k = kindOf(el);
    if (isHtmlKind(k)) {
      var lab = el.querySelector(".board-label");
      return (lab && lab.textContent) || (k === "board" ? "Code layer" : "Frame");
    }
    if (el._data && el._data.name) return el._data.name;
    if (k === "line") return el._data && el._data.arrow ? "Arrow" : "Line";
    if (k === "path" && el._data && el._data.pen) return "Vector";   // drawn with the pen
    return { rect: "Rectangle", ellipse: "Ellipse", path: "Pencil", image: "Image" }[k] || "Object";
  }
  function renameObj(el, v) {
    if (isHtmlKind(kindOf(el))) { commitTitle(el, v); return; }
    el._data.name = v;
    saveMove(el._id, { name: v }, 0);
    scheduleLayers();
  }
  function objIcon(el) {
    var k = kindOf(el);
    if (isMain(el) || (el._data && el._data.componentSet)) return "component";
    if (el._data && isInstanceData(el._data)) return "instance";
    if (k === "line" && el._data && el._data.arrow) return "arrow";
    if (k === "path" && el._data && el._data.pen) return "vector";
    if (isFlexFrame(el)) return el._data.layout.dir === "row" ? "flexRow" : "flexCol";
    if (k === "frame" && el._loose) {
      var root = el._nodes && el._nodes.find(function (n) { return n.p === -1; });
      return root ? root.t : "box";
    }
    return k;
  }
  // Children of a frame's node (or of the frame itself for -1), topmost first; the background is the frame's own
  function nodeKids(frame, pid) {
    if (!frame._nodes) return [];
    return frame._nodes.filter(function (n) { return n.p === pid && !n.bg; }).reverse();
  }
  function nodeHasKids(frame, id) { return frame._nodes.some(function (n) { return n.p === id; }); }
  // Paper-style names: containers are Frames named by their first text, leaf boxes are Rectangles
  function layerName(frame, n) {
    if (n.t === "text") return n.v || "Text";
    if (n.t === "check") return "Checkbox";
    if (n.t === "img") return "Image";
    if (n.t === "svg") return "Icon";
    if (n.t === "field") return "Text field" + ((n.v || n.ph) ? " \u00b7 " + (n.v || n.ph) : "");
    if (!nodeHasKids(frame, n.i)) return "Rectangle";
    var first = frame._nodes.find(function (m) { return m.t === "text" && m.v && isInside(frame, m.i, n.i); });
    return "Frame" + (first ? " \u00b7 " + first.v : "");
  }
  var lastRowClick = { key: null, t: 0 };
  function layerRow(opts) {
    var row = document.createElement("div");
    row.className = "lrow" + (opts.inner ? " inner" : "") + (opts.react ? " react" : "");
    row.setAttribute("role", "treeitem");
    row.setAttribute("aria-level", String(opts.level + 1));
    row.setAttribute("aria-selected", String(!!opts.selected));
    row.tabIndex = 0;
    row.style.paddingLeft = (6 + opts.level * 16) + "px";
    var chev;
    if (opts.expandable) {
      row.setAttribute("aria-expanded", String(!!opts.open));
      chev = document.createElement("button");
      chev.type = "button";
      chev.className = "chev";
      chev.tabIndex = -1;
      chev.setAttribute("aria-label", opts.open ? "Collapse" : "Expand");
      chev.innerHTML = CHEV;
      chev.addEventListener("click", function (e) { e.stopPropagation(); opts.toggle(); });
    } else {
      chev = document.createElement("span");
      chev.className = "chev";
    }
    var ico = document.createElement("span");
    ico.className = "ico";
    ico.innerHTML = iconSvg(opts.icon);
    if (opts.icon === "component" || opts.icon === "instance") row.classList.add("comp");
    var name = document.createElement("span");
    name.className = "lname";
    name.textContent = opts.name;
    name.title = opts.name;
    row.appendChild(chev); row.appendChild(ico); row.appendChild(name);
    if (opts.hidden) row.classList.add("is-hidden");
    if (opts.onHide && canWrite) {
      [["hide", opts.hidden, opts.hidden ? EYE_OFF : EYE, opts.hidden ? "Show" : "Hide", opts.onHide],
       ["lock", opts.locked, opts.locked ? LOCK : UNLOCK, opts.locked ? "Unlock" : "Lock", opts.onLock]].forEach(function (b) {
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "lbtn" + (b[1] ? " on" : ""); btn.tabIndex = -1;
        btn.innerHTML = b[2]; btn.title = b[3]; btn.setAttribute("aria-label", b[3] + " " + opts.name);
        btn.addEventListener("click", function (e) { e.stopPropagation(); b[4](); });
        row.appendChild(btn);
      });
    }
    function startRename() {
        var inp = document.createElement("input");
        inp.className = "lrename"; inp.value = opts.name; inp.maxLength = 80;
        inp.setAttribute("aria-label", "Layer name");
        name.replaceWith(inp);
        inp.focus(); inp.select();
        var done = false;
        function finish(save) {
          if (done) return; done = true;
          var v = inp.value.trim();
          if (save && v && v !== opts.name) opts.rename(v.slice(0, 80)); else scheduleLayers();
          inp.replaceWith(name);
        }
        inp.addEventListener("keydown", function (ev) {
          ev.stopPropagation();
          if (ev.key === "Enter") { ev.preventDefault(); finish(true); }
          else if (ev.key === "Escape") { ev.preventDefault(); finish(false); }
        });
        inp.addEventListener("click", function (ev) { ev.stopPropagation(); });
        inp.addEventListener("blur", function () { finish(true); });
    }
    if (opts.rename && canWrite) name.addEventListener("dblclick", function (e) { e.stopPropagation(); startRename(); });
    if (opts.dragId && canWrite) {
      row.draggable = true;
      row.dataset.oid = opts.dragId;
      row.addEventListener("dragstart", function (e) { layerDrag = opts.dragId; e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", opts.dragId); } catch (err) {} });
      row.addEventListener("dragend", function () { layerDrag = null; clearDropMarks(); });
      row.addEventListener("dragover", function (e) {
        if (!layerDrag || layerDrag === opts.dragId) return;
        var zone = dropZone(row, e, layerDrag, opts.dragId);
        if (!zone) return;
        e.preventDefault();
        clearDropMarks();
        row.classList.add("drop-" + zone);
      });
      row.addEventListener("dragleave", function () { row.classList.remove("drop-above", "drop-below", "drop-into"); });
      row.addEventListener("drop", function (e) {
        e.preventDefault();
        var zone = dropZone(row, e, layerDrag, opts.dragId);
        clearDropMarks();
        if (zone && layerDrag) layerDrop(layerDrag, opts.dragId, zone);
        layerDrag = null;
      });
    }
    // A double-click on the name renames. The first click selects, which redraws the list, so the
    // second lands on a new row and the browser sends no dblclick: spot the pair by layer instead.
    row.addEventListener("click", function (e) {
      var now = Date.now(), key = opts.dragId || null;
      if (key && opts.rename && canWrite && lastRowClick.key === key && now - lastRowClick.t < 450 && e.target.closest && e.target.closest(".lname")) {
        lastRowClick = { key: null, t: 0 };
        startRename();
        return;
      }
      lastRowClick = { key: key, t: now };
      opts.pick(e);
    });
    row.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opts.pick(); }
      else if (opts.expandable && e.key === "ArrowRight" && !opts.open) { e.preventDefault(); opts.toggle(); }
      else if (opts.expandable && e.key === "ArrowLeft" && opts.open) { e.preventDefault(); opts.toggle(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        var sib = e.key === "ArrowDown" ? row.nextElementSibling : row.previousElementSibling;
        if (sib) sib.focus();
      }
    });
    if (opts.selected) row.dataset.sel = "1";
    return row;
  }
  // ---------- drag a layer to restack it, or into a frame ----------
  var layerDrag = null;
  function clearDropMarks() {
    Array.prototype.forEach.call(layersList.querySelectorAll(".drop-above, .drop-below, .drop-into"), function (r) { r.classList.remove("drop-above", "drop-below", "drop-into"); });
  }
  function isInContainer(childId, frameId) { return descendantsOf(frameId).indexOf(childId) >= 0; }
  function dropZone(row, e, srcId, dstId) {
    var src = els.get(srcId), dst = els.get(dstId);
    if (!src || !dst) return null;
    if (src._isContainer && isInContainer(dstId, srcId)) return null;   // a frame can't go inside itself
    var r = row.getBoundingClientRect(), f = (e.clientY - r.top) / r.height;
    if (dst._isContainer && f > 0.3 && f < 0.7) return "into";
    return f < 0.5 ? "above" : "below";
  }
  function layerDrop(srcId, dstId, zone) {
    var src = els.get(srcId), dst = els.get(dstId);
    if (!src || !dst || srcId === dstId) return;
    if (zone === "into") { setField(srcId, { parent: dstId }); reorderAll(); scheduleLayers(); return; }
    var peers = objectsIn(nodeOf(dst).parentNode)
      .filter(function (c) { return c !== src; })
      .map(zOf).sort(function (a, b) { return a - b; });
    var dz = zOf(dst), z;
    if (zone === "above") { var hi = peers.filter(function (v) { return v > dz; }); z = hi.length ? (dz + hi[0]) / 2 : dz + 1; }
    else { var lo = peers.filter(function (v) { return v < dz; }); z = lo.length ? (dz + lo[lo.length - 1]) / 2 : dz - 1; }
    var patch = { z: z };
    var host = containerOf(dst), want = host ? host._id : null, have = (src._data && src._data.parent) || null;
    if (want !== have) patch.parent = want;
    setField(srcId, patch);
    reorderAll();
    scheduleLayers();
  }
  function pickFromLayers(id, nodeId) {
    if (canWrite && tool !== "select") setTool("select");
    select(id, nodeId);
  }
  function renderLayers() {
    layersQueued = false;
    if (layersEl.hidden) return;
    if (layersList.querySelector(".lrename")) { scheduleLayers(); return; }   // someone's typing a name: redraw after
    var focusedKey = document.activeElement && document.activeElement.closest && document.activeElement.closest(".lrow") ? document.activeElement.dataset.key : null;
    var frag = document.createDocumentFragment();
    var all = topLevelEls();
    var tops = all.filter(function (el) { return !containerOf(el); });
    function objRow(el, level) {
      var id = el._id, k = kindOf(el);
      var kids = el._isContainer ? all.filter(function (c) { return containerOf(c) === el; }) : null;
      if (kids && isFlexFrame(el)) kids.reverse();
      var canOpen = !!(kids && kids.length);
      var open = canOpen && expanded.has(id);
      var row = layerRow({
        level: level, name: objName(el), icon: objIcon(el), expandable: canOpen, open: open, react: k === "board",
        selected: (selectedId === id && selectedNode === null) || multi.indexOf(id) >= 0,
        hidden: !!(el._data && el._data.hidden), locked: !!(el._data && el._data.locked),
        onHide: function () { toggleFlag([id], "hidden"); }, onLock: function () { toggleFlag([id], "locked"); },
        rename: function (v) { renameObj(el, v); }, dragId: id,
        toggle: function () { if (expanded.has(id)) expanded.delete(id); else expanded.add(id); renderLayers(); },
        pick: function (ev) {
          if (ev && ev.shiftKey && canWrite) { if (tool !== "select") setTool("select"); toggleSelected(id); }
          else pickFromLayers(id);
        }
      });
      row.dataset.key = id;
      frag.appendChild(row);
      if (!open) return;
      if (kids) { rowsFor(kids, level + 1); return; }
      addNodeRows(el, id, level + 1);
    }
    function rowsFor(list, level) {
      var done = new Set();
      list.forEach(function (el) {
        if (done.has(el._id)) return;
        var g = el._data && el._data.group;
        var members = g ? list.filter(function (m) { return m._data && m._data.group === g; }) : [];
        if (members.length > 1) {
          members.forEach(function (m) { done.add(m._id); });
          var key = "g:" + g, gOpen = expanded.has(key), mids = members.map(function (m) { return m._id; });
          var grow = layerRow({
            level: level, name: "Group", icon: "group", expandable: true, open: gOpen,
            selected: multi.length === mids.length && mids.every(function (i) { return multi.indexOf(i) >= 0; }),
            hidden: members.every(function (m) { return m._data.hidden; }), locked: members.every(function (m) { return m._data.locked; }),
            onHide: function () { toggleFlag(mids, "hidden"); }, onLock: function () { toggleFlag(mids, "locked"); },
            toggle: function () { if (expanded.has(key)) expanded.delete(key); else expanded.add(key); renderLayers(); },
            pick: function () { if (canWrite && tool !== "select") setTool("select"); setMulti(mids); }
          });
          grow.dataset.key = key;
          frag.appendChild(grow);
          if (gOpen) members.forEach(function (m) { objRow(m, level + 1); });
          return;
        }
        done.add(el._id);
        objRow(el, level);
      });
    }
    function addNodeRows(el, id, startLevel) {
      (function addKids(pid, level) {
        nodeKids(el, pid).forEach(function (n) {
          var key = id + ":" + n.i;
          var kidOpen = nodeHasKids(el, n.i) && expanded.has(key);
          var r = layerRow({
            level: level, inner: true, name: layerName(el, n), icon: n.t === "box" && nodeHasKids(el, n.i) ? "frame" : n.t,
            expandable: nodeHasKids(el, n.i), open: kidOpen,
            selected: selectedId === id && selectedNode === n.i,
            toggle: function () { if (expanded.has(key)) expanded.delete(key); else expanded.add(key); renderLayers(); },
            pick: function () { pickFromLayers(id, n.i); }
          });
          r.dataset.key = key;
          frag.appendChild(r);
          if (kidOpen) addKids(n.i, level + 1);
        });
      })(-1, startLevel);
    }
    rowsFor(tops, 0);
    layersList.textContent = "";
    if (!tops.length) {
      var empty = document.createElement("div");
      empty.className = "lempty";
      empty.textContent = "Nothing on the canvas yet";
      layersList.appendChild(empty);
    } else {
      layersList.appendChild(frag);
    }
    var selRow = layersList.querySelector('[data-sel="1"]');
    if (selRow) selRow.scrollIntoView({ block: "nearest" });
    if (focusedKey) {
      var again = layersList.querySelector('[data-key="' + CSS.escape(focusedKey) + '"]');
      if (again) again.focus();
    }
  }
  function scheduleLayers() {
    scheduleComps();
    if (layersQueued) return;
    layersQueued = true;
    requestAnimationFrame(renderLayers);
  }
  // Selecting an object nested in frames or groups opens the layer tree down to it
  function revealObject(id, ownGroup) {
    var el = els.get(id);
    if (!el) return;
    if (ownGroup && el._data && el._data.group) expanded.add("g:" + el._data.group);
    for (var c = containerOf(el), guard = 0; c && guard++ < 64; c = containerOf(c)) {
      expanded.add(c._id);
      if (c._data && c._data.group) expanded.add("g:" + c._data.group);
    }
  }
  // Selecting something deep inside a frame opens the tree down to it
  function revealInLayers(id, nodeId) {
    var el = els.get(id);
    if (!el || nodeId == null || !el._byId) return;
    expanded.add(id);
    for (var cur = parentOf(el, nodeId), guard = 0; cur !== -1 && guard++ < 3000; cur = parentOf(el, cur)) expanded.add(id + ":" + cur);
  }
  function setLayersOpen(open, initial) {
    var left0 = surfaceRect().left;
    var hadFocus = layersEl.contains(document.activeElement) || pagebar.contains(document.activeElement);
    layersEl.hidden = !open;
    pagebar.hidden = open;
    closePageMenu();
    var shift = left0 - surfaceRect().left;   // the canvas starts after the sidebar: keep the drawing still on screen
    // Saved views remember the sidebar's state too (older ones were saved for the layout the page opens with)
    if (shift && typeof cam === "object" && cam && !(initial && cam.legacy)) { cam.x += shift; applyCamera(); }
    try { localStorage.setItem(LAYERS_KEY, open ? "1" : "0"); } catch (e) {}
    if (open) renderLayers();
    renderPages();
    if (hadFocus && !initial) (open ? layersToggle : pbOpen).focus();
    schedulePlaced(); schedulePeers();
  }
  layersToggle.addEventListener("click", function () { setLayersOpen(false); });
  pbOpen.addEventListener("click", function () { setLayersOpen(true); });

  var propsPane = document.getElementById("props-pane");

  // ---------- properties panel ----------
  var propsHead = document.getElementById("props-head");
  var propsBody = document.getElementById("props-body");
  var propsQueued = false, propsSig = "", propsFields = [], layoutExtras = null;
  var tokenFamilies = null;   // [{ name, colors: [{ name, hex }] }] from the copied design system
  function loadTokens(ds) {
    fetchJSON(ds.tokens).then(function (d) {
      var c = d && d.tokens && d.tokens.color;
      if (d && d.color && Array.isArray(d.color.tokens)) {
        // Claude Design format: [{ name: "gwb-color-brand-600", value: { refresh: "#...", legacy: "#..." } }]
        var theme = Array.isArray(d.color.themes) && d.color.themes[0] && d.color.themes[0].id;
        c = {};
        d.color.tokens.slice(0, 3000).forEach(function (t) {
          if (!t || typeof t.name !== "string") return;
          var v = t.value && typeof t.value === "object" ? t.value[theme] : t.value;
          var m = /^(?:[a-z]+-)?color-([a-z]+)-(\d+)$/.exec(t.name);
          if (m && typeof v === "string") c["--color-" + m[1] + "-" + m[2]] = v;
        });
      }
      if (!c || typeof c !== "object") return;
      var fams = {}, seen = {};
      Object.keys(c).slice(0, 2000).forEach(function (name) {
        var m = /^--color-([a-z]+)-(\d+)$/.exec(name), v = c[name];
        if (!m || typeof v !== "string" || !HEX.test(v)) return;
        var key = m[1] + v.toLowerCase();
        if (seen[key]) return;
        seen[key] = 1;
        (fams[m[1]] = fams[m[1]] || []).push({ name: name, hex: v.toLowerCase(), step: +m[2] });
      });
      tokenFamilies = Object.keys(fams).map(function (f) {
        return { name: f, colors: fams[f].sort(function (a, b) { return a.step - b.step; }) };
      });
      tokenFamilies.title = ds.title;
      propsSig = "";
      scheduleProps();
    });
  }
  function scheduleProps() {
    if (propsQueued) return;
    propsQueued = true;
    requestAnimationFrame(renderProps);
  }
  function rgbToHex(v) {
    if (typeof v !== "string") return "";
    if (HEX.test(v)) return v.toLowerCase();
    var m = /^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(v.trim());
    if (!m) return "";
    var a = m[4] === undefined ? 1 : /%$/.test(m[4]) ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    if (a === 0) return "";
    var hx = "#" + [m[1], m[2], m[3]].map(function (x) { return ("0" + Math.min(255, +x).toString(16)).slice(-2); }).join("");
    return a < 1 ? hx + ("0" + Math.round(a * 255).toString(16)).slice(-2) : hx;
  }
  function normHex(v) {
    v = String(v || "").trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3,4}$/.test(v)) v = v.replace(/(.)/g, "$1$1");
    if (/^[0-9a-fA-F]{8}$/.test(v) && /ff$/i.test(v)) v = v.slice(0, 6);
    return /^[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?$/.test(v) ? "#" + v.toLowerCase() : null;
  }
  function round1(v) { return Math.round(v * 10) / 10; }
  // ----- field builders -----
  function pSec(title) {
    var sec = document.createElement("div");
    sec.className = "psec";
    if (title) { var t = document.createElement("div"); t.className = "ptitle"; t.textContent = title; sec.appendChild(t); }
    propsBody.appendChild(sec);
    return sec;
  }
  // Components: what a main component, an instance or a layer inside one offers
  function compButton(row, label, run, primary) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pbtn" + (primary ? " comp" : ""); b.textContent = label; b.disabled = !canWrite && label !== "Go to main";
    b.addEventListener("click", run);
    row.appendChild(b);
    return b;
  }
  function componentSection(el) {
    if (variantSection(el)) { ownerPropSection(el._id); return; }
    if (isMain(el)) {
      var sec = pSec("Main component");
      var n = instancesOf(el._id).length;
      var info = document.createElement("div"); info.className = "ovrow";
      var it = document.createElement("span"); it.textContent = n ? n + (n === 1 ? " instance" : " instances") : "No instances yet";
      info.appendChild(it); sec.appendChild(info);
      var crow = pRow(sec);
      compButton(crow, "Create instance", function () { placeInstance(el._id); }, true);
      compButton(crow, "Add variant", function () { addVariant(el._id); });
      ownerPropSection(el._id);
      return;
    }
    var root = el._virtual ? instanceRoot(el) : isInstance(el) ? el : null;
    if (!root || !isInstance(root)) return;
    var m = mainRecord(root._rec.instanceOf);
    var sec2 = pSec(el._virtual ? "In instance" : "Instance");
    var head = document.createElement("div"); head.className = "ovrow";
    var msid = m && setOfMain(root._rec.instanceOf), msr = msid && allRecords().recs.get(msid);
    var ht = document.createElement("span"); ht.textContent = el._virtual ? objName(root) : m ? "of " + ((msr && msr.title) || m.title || "Component") : "Its main component was deleted";
    head.appendChild(ht); sec2.appendChild(head);
    var r1b = pRow(sec2);
    if (el._virtual) compButton(r1b, "Select instance", function () { select(root._id); });
    else if (m) compButton(r1b, "Go to main", function () { goToMain(root); });
    if (!el._virtual) compButton(r1b, "Detach", function () { detachInstance(root._id); });
    if (!el._virtual) { instanceVariantRows(sec2, root); instancePropRows(sec2, root); }
  }
  function pRow(sec) { var r = document.createElement("div"); r.className = "prow"; sec.appendChild(r); return r; }
  function pField(row, label) {
    var f = document.createElement("label");
    f.className = "pfield";
    if (label) { var l = document.createElement("span"); l.className = "pfield-l"; l.textContent = label; f.appendChild(l); }
    row.appendChild(f);
    return f;
  }
  function numField(row, label, get, commit, opts) {
    opts = opts || {};
    var f = pField(row, opts.icon ? "" : label);
    if (opts.icon) {   // an icon in place of the text label
      var ic = document.createElement("span"); ic.className = "pfield-l pfield-ic"; ic.setAttribute("aria-hidden", "true");
      ic.innerHTML = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">' + opts.icon + '</svg>';
      f.insertBefore(ic, f.firstChild);
    }
    var inp = document.createElement("input");
    inp.className = "pfield-i"; inp.type = "text"; inp.inputMode = "decimal"; inp.spellcheck = false;
    inp.setAttribute("aria-label", opts.name || label);
    inp.disabled = !canWrite || !!opts.disabled;
    if (opts.disabled) f.classList.add("off");
    f.appendChild(inp);
    var shown = null, fitBtn = null;
    if (opts.fit) {
      fitBtn = document.createElement("button");
      fitBtn.type = "button"; fitBtn.className = "pfield-fit"; fitBtn.textContent = "\u2922"; fitBtn.disabled = !canWrite;
      fitBtn.title = "Hug contents / fixed size"; fitBtn.setAttribute("aria-label", (opts.name || label) + ": hug contents");
      fitBtn.addEventListener("click", function (e) { e.preventDefault(); opts.fit.set(!opts.fit.get()); show(); });
      f.appendChild(fitBtn);
    }
    function show() {
      if (fitBtn) { var on = !!opts.fit.get(); fitBtn.classList.toggle("on", on); fitBtn.setAttribute("aria-pressed", String(on)); if (on && document.activeElement !== inp) { shown = null; inp.value = "Fit"; return; } }
      var v = get(); shown = v; inp.value = v === null || v === undefined || v === "" ? "" : String(round1(v)) + (opts.suffix || ""); if (opts.placeholder) inp.placeholder = opts.placeholder;
    }
    function apply(v) {
      if (!isFinite(v)) { show(); return; }
      if (opts.min !== undefined) v = Math.max(opts.min, v);
      if (opts.max !== undefined) v = Math.min(opts.max, v);
      v = round1(v);
      if (v !== shown) commit(v);
      show();
    }
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); apply(parseFloat(inp.value)); inp.blur(); }
      else if (e.key === "Escape") { e.preventDefault(); show(); inp.blur(); }
      else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        var cur = parseFloat(inp.value); if (!isFinite(cur)) cur = 0;
        apply(cur + (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1) * (opts.step || 1));
        inp.select();
      }
    });
    inp.addEventListener("blur", function () { var v = parseFloat(inp.value); if (inp.value.trim() !== "" && isFinite(v) && round1(v) !== shown) apply(v); else show(); });
    propsFields.push({ input: inp, show: show });
    show();
    return inp;
  }
  // A text's font: a button showing the family, opening a searchable list of IBM Plex Sans (Hyspace's
  // own) and every Google Font. Choosing one sets the text's font-family; the box is measured again
  // for the new font once it has loaded.
  function refitText(el, n) {
    var c = childEl(el, n.i);
    if (!c || n.t !== "text") return;
    var w0 = n.w, h0 = n.h;
    if (!n.fw) { c.style.width = "auto"; c.style.whiteSpace = "pre"; n.w = Math.max(2, Math.ceil(c.offsetWidth)); }
    if (!n.fh) { c.style.height = "auto"; n.h = Math.max(n.lh || 1, Math.ceil(c.offsetHeight)); }
    styleNodeBox(el, n);
    if (n.w === w0 && n.h === h0) return;
    saveFrameNodes(el);
    syncLooseBox(el, n);
    updateSelection();
  }
  var fontPop = null;
  function closeFontPop() {
    if (!fontPop) return;
    fontPop.remove(); fontPop = null;
    document.removeEventListener("pointerdown", fontPopOutside, true);
  }
  function fontPopOutside(e) { if (fontPop && !fontPop.contains(e.target) && !(fontPop._btn && fontPop._btn.contains(e.target))) closeFontPop(); }
  function fontField(row, el, n) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "pfont";
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-label", "Font");
    btn.disabled = !canWrite;
    var label = document.createElement("span"); btn.appendChild(label);
    row.appendChild(btn);
    function current() { return fontName(n.s && n.s["font-family"]) || "IBM Plex Sans"; }
    function show() { label.textContent = current(); btn.title = current(); }
    function choose(name) {
      closeFontPop();
      if (name === current()) return;
      setNodeStyle(el, n, { "font-family": name === "IBM Plex Sans" ? TEXT_FONT : '"' + name + '", sans-serif' });
      refitText(el, n);
      useGoogleFont(name).then(function () { if (el._byId && el._byId[n.i] === n) refitText(el, n); });
      show();
    }
    btn.addEventListener("click", function () {
      if (fontPop && fontPop._btn === btn) { closeFontPop(); return; }
      closeFontPop();
      var all = ["IBM Plex Sans"].concat(GOOGLE_FONTS.filter(function (f) { return f !== "IBM Plex Sans"; }));
      var pop = fontPop = document.createElement("div");
      pop.className = "fontpop"; pop._btn = btn; pop.setAttribute("data-uncommentable", "");
      var search = document.createElement("input");
      search.type = "search"; search.className = "fontpop-search"; search.placeholder = "Search Google Fonts"; search.spellcheck = false;
      search.setAttribute("aria-label", "Search fonts");
      var list = document.createElement("div"); list.className = "fontpop-list"; list.setAttribute("role", "listbox"); list.setAttribute("aria-label", "Fonts");
      pop.appendChild(search); pop.appendChild(list);
      var shown = [], active = 0, cur = current();
      // the font the search names, then fonts it begins, then the rest (each kept in popularity order)
      function rank(f) { var l = f.toLowerCase(), q = search.value.trim().toLowerCase(); return l === q ? 0 : l.indexOf(q) === 0 ? 1 : 2; }
      function render() {
        var q = search.value.trim().toLowerCase();
        var hits = !q ? all : all.filter(function (f) { return f.toLowerCase().indexOf(q) >= 0; })
          .sort(function (a, b) { return rank(a) - rank(b); });
        shown = hits.slice(0, 300);
        active = Math.max(0, q ? 0 : shown.indexOf(cur));
        list.textContent = "";
        if (!shown.length) { var none = document.createElement("div"); none.className = "fontpop-none"; none.textContent = "No font by that name"; list.appendChild(none); return; }
        shown.forEach(function (f, k) {
          var item = document.createElement("div");
          item.className = "fontpop-item" + (f === cur ? " on" : "") + (k === active ? " act" : "");
          item.setAttribute("role", "option"); item.setAttribute("aria-selected", String(f === cur));
          item.textContent = f;
          item.addEventListener("pointerdown", function (e) { e.preventDefault(); });
          item.addEventListener("click", function () { choose(f); });
          item.addEventListener("pointermove", function () { if (active !== k) { active = k; mark(); } });
          list.appendChild(item);
        });
        mark(true);
      }
      function mark(scroll) {
        Array.prototype.forEach.call(list.children, function (c, k) { c.classList.toggle("act", k === active); });
        var a = list.children[active];
        if (scroll && a && a.scrollIntoView) a.scrollIntoView({ block: "nearest" });
      }
      search.addEventListener("input", render);
      search.addEventListener("keydown", function (e) {
        e.stopPropagation();
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); active = Math.max(0, Math.min(shown.length - 1, active + (e.key === "ArrowDown" ? 1 : -1))); mark(true); }
        else if (e.key === "Enter") { e.preventDefault(); if (shown[active]) choose(shown[active]); }
        else if (e.key === "Escape") { e.preventDefault(); closeFontPop(); btn.focus(); }
      });
      document.body.appendChild(pop);
      var r = btn.getBoundingClientRect();
      pop.style.left = Math.round(Math.min(r.left, innerWidth - 248)) + "px";
      pop.style.top = Math.round(Math.min(r.bottom + 4, innerHeight - 340)) + "px";
      pop.style.width = Math.max(240, Math.round(r.width)) + "px";
      render();
      document.addEventListener("pointerdown", fontPopOutside, true);
      search.focus();
    });
    propsFields.push({ input: btn, show: show });
    show();
    return btn;
  }
  // A text's line height: pixels ("24"), a percentage of its font size ("150%"), or Auto (130%, a new
  // text's own). Kept in pixels (n.lh), which follow the font size when that changes. A text whose
  // height follows its lines grows or shrinks with them; one with a fixed box keeps it.
  var AUTO_LINE = 1.3;
  function lineHeightField(row, el, n) {
    var f = pField(row, "Line");
    var inp = document.createElement("input");
    inp.className = "pfield-i"; inp.type = "text"; inp.spellcheck = false;
    inp.setAttribute("aria-label", "Line height");
    inp.title = "Line height: pixels, a percentage of the font size (150%), or Auto";
    inp.disabled = !canWrite;
    f.appendChild(inp);
    function fontSize() { return parseFloat(n.s && n.s["font-size"]) || 16; }
    function show() { inp.placeholder = "Auto"; inp.value = n.lh > 0 ? String(round1(n.lh)) : ""; }
    function apply() {
      var raw = inp.value.trim(), v;
      if (!raw || /^auto$/i.test(raw)) v = fontSize() * AUTO_LINE;
      else {
        var x = parseFloat(raw);
        if (!isFinite(x) || x <= 0) { show(); return; }
        v = /%\s*$/.test(raw) ? fontSize() * x / 100 : x;
      }
      v = r1(Math.min(2000, Math.max(1, v)));
      var old = n.lh > 0 ? n.lh : n.h;
      if (v !== old) {
        if (!n.fh && old > 0) n.h = r1(n.h * v / old);   // the same lines, each the new height
        n.lh = v;
        setNodeStyle(el, n, {});
      }
      show();
    }
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); apply(); inp.blur(); }
      else if (e.key === "Escape") { e.preventDefault(); show(); inp.blur(); }
    });
    inp.addEventListener("blur", function () { if (inp.value.trim() !== (n.lh > 0 ? String(round1(n.lh)) : "")) apply(); });
    propsFields.push({ input: inp, show: show });
    show();
    return inp;
  }
  // ---------- colour picker ----------
  // c = { r, g, b (0-255), a (0-1) }
  function colorParse(v) {
    if (typeof v !== "string" || !v) return null;
    var h = normHex(v);
    if (h) {
      var n = parseInt(h.slice(1, 7), 16);
      return { r: n >> 16 & 255, g: n >> 8 & 255, b: n & 255, a: h.length === 9 ? parseInt(h.slice(7), 16) / 255 : 1 };
    }
    var hx = rgbToHex(v);
    return hx ? colorParse(hx) : null;
  }
  function hex2(n) { return ("0" + Math.round(Math.min(255, Math.max(0, n))).toString(16)).slice(-2); }
  function colorHex6(c) { return "#" + hex2(c.r) + hex2(c.g) + hex2(c.b); }
  function colorOut(c) { var a = Math.round(c.a * 255); return colorHex6(c) + (a >= 255 ? "" : hex2(a)); }
  function colorCss(c) { return "rgba(" + Math.round(c.r) + ", " + Math.round(c.g) + ", " + Math.round(c.b) + ", " + (Math.round(c.a * 1000) / 1000) + ")"; }
  function rgbToHsv(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: (h * 60 + 360) % 360, s: mx ? d / mx : 0, v: mx };
  }
  function hsvToRgb(h, s, v) {
    var k = function (n) { var t = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(t, 4 - t, 1)); };
    return { r: k(5) * 255, g: k(3) * 255, b: k(1) * 255 };
  }
  function rgbToHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, s = 0;
    if (d) s = d / (1 - Math.abs(2 * l - 1));
    return { h: rgbToHsv(c).h, s: s, l: l };
  }
  function hslToRgb(h, s, l) {
    var a = s * Math.min(l, 1 - l), k = function (n) { var t = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(t - 3, 9 - t, 1)); };
    return { r: k(0) * 255, g: k(8) * 255, b: k(4) * 255 };
  }
  // any CSS colour the browser understands (names, rgb(), hsl(), oklch()...)
  var cssProbe = null;
  function parseCssColor(text) {
    text = String(text || "").trim();
    if (!text) return null;
    var h = normHex(text);
    if (h) return colorParse(h);
    try {
      cssProbe = cssProbe || document.createElement("canvas").getContext("2d");
      cssProbe.fillStyle = "#010203"; cssProbe.fillStyle = text;
      var a = cssProbe.fillStyle;
      if (a === "#010203" && !/^#?010203$/i.test(text)) { cssProbe.fillStyle = "#040506"; cssProbe.fillStyle = text; if (cssProbe.fillStyle === "#040506") return null; a = cssProbe.fillStyle; }
      return colorParse(a);
    } catch (e) { return null; }
  }
  function pageColors() {
    var seen = {}, out = [];
    function add(v) { var c = colorParse(v); if (!c) return; var k = colorOut(c); if (!seen[k]) { seen[k] = 1; out.push(k); } }
    els.forEach(function (el) {
      var d = el._data || {};
      add(d.fill); add(d.stroke); add(d.color);
      if (d.style) { add(d.style["background-color"]); add(d.style.color); add(d.style["border-top-color"]); }
      (el._nodes || []).forEach(function (n) { if (n.s) { add(n.s.color); add(n.s["background-color"]); } });
    });
    return out.slice(0, 24);
  }
  var CP_FORMAT_KEY = "hyspace.colorFormat", CP_SRC_KEY = "hyspace.swatchSource";
  var cp = null;   // the open picker
  function closeColorPicker() {
    if (!cp) return;
    var g = cp; cp = null;
    g.el.remove();
    if (g.held) { holdStep = false; var st = openStep; setTimeout(function () { if (openStep === st) openStep = null; }, 0); }
    document.removeEventListener("pointerdown", g.outside, true);
    window.removeEventListener("keydown", g.keys, true);
  }
  function openColorPicker(anchor, o) {
    if (cp && cp.anchor === anchor) { closeColorPicker(); return; }
    closeColorPicker();
    var c0 = colorParse(o.get() || "") || colorParse(o.fallback || "#ffffff");
    var hsv = rgbToHsv(c0), alpha = c0.a, fmt = "hex";
    try { fmt = localStorage.getItem(CP_FORMAT_KEY) || "hex"; } catch (e) {}
    var el = document.createElement("div");
    el.className = "cpick"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Color picker");
    el.innerHTML =
      '<div class="cp-sv" tabindex="0" aria-label="Saturation and brightness"><div class="cp-sv-w"></div><div class="cp-sv-b"></div><div class="cp-knob"></div></div>' +
      '<div class="cp-row">' +
      '<div class="cp-sliders"><div class="cp-hue" tabindex="0" aria-label="Hue"><div class="cp-thumb"></div></div><div class="cp-alpha" tabindex="0" aria-label="Opacity"><div class="cp-alpha-fill"></div><div class="cp-thumb"></div></div></div></div>' +
      '<div class="cp-row cp-inputs"><button type="button" class="cp-eye picon" aria-label="Pick a color from the screen" title="Eyedropper"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 22 1-1h3l9-9"></path><path d="M3 21v-3l9-9"></path><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4z"></path></svg></button><select class="cp-fmt" aria-label="Color format"><option value="hex">Hex</option><option value="rgb">RGB</option><option value="hsl">HSL</option><option value="hsb">HSB</option><option value="css">CSS</option></select><div class="cp-vals"></div><label class="cp-a"><input type="text" inputmode="numeric" aria-label="Opacity (%)"><span>%</span></label></div>' +
      '<div class="cp-sep"></div><select class="cp-src" aria-label="Swatches"></select><div class="cp-swatches"></div>';
    document.body.appendChild(el);
    var sv = el.querySelector(".cp-sv"), knob = el.querySelector(".cp-knob"), hue = el.querySelector(".cp-hue"), al = el.querySelector(".cp-alpha");
    var vals = el.querySelector(".cp-vals"), fmtSel = el.querySelector(".cp-fmt"), aIn = el.querySelector(".cp-a input"), eye = el.querySelector(".cp-eye");
    fmtSel.value = fmt;
    var g = { el: el, anchor: anchor, held: false, timer: 0, pending: null };
    cp = g;
    function rgb() { var r = hsvToRgb(hsv.h, hsv.s, hsv.v); r.a = alpha; return r; }
    // dragging keeps one undo step; the canvas updates as you go
    function send(final) {
      var v = colorOut(rgb());
      if (!g.held) { g.held = true; openStep = null; holdStep = true; }
      g.pending = v;
      if (final) { clearTimeout(g.timer); g.timer = 0; if (g.pending !== o.get()) o.set(g.pending); return; }
      if (g.timer) return;
      g.timer = setTimeout(function () { g.timer = 0; if (cp === g && g.pending !== o.get()) o.set(g.pending); }, 60);
    }
    function paint(skipInputs) {
      var c = rgb(), pure = hsvToRgb(hsv.h, 1, 1);
      sv.style.background = "rgb(" + Math.round(pure.r) + "," + Math.round(pure.g) + "," + Math.round(pure.b) + ")";
      knob.style.left = (hsv.s * 100) + "%"; knob.style.top = ((1 - hsv.v) * 100) + "%";
      knob.style.background = colorHex6(c);
      hue.querySelector(".cp-thumb").style.left = (hsv.h / 360 * 100) + "%";
      hue.querySelector(".cp-thumb").style.background = "rgb(" + Math.round(pure.r) + "," + Math.round(pure.g) + "," + Math.round(pure.b) + ")";
      al.querySelector(".cp-alpha-fill").style.background = "linear-gradient(to right, transparent, " + colorHex6(c) + ")";
      al.querySelector(".cp-thumb").style.left = (alpha * 100) + "%";
      al.querySelector(".cp-thumb").style.background = colorCss(c);
      if (!skipInputs) { fillInputs(); aIn.value = String(Math.round(alpha * 100)); }
    }
    function input(label, val, onCommit, wide) {
      var i = document.createElement("input");
      i.type = "text"; i.spellcheck = false; i.value = val; i.className = wide ? "cp-in wide" : "cp-in";
      i.setAttribute("aria-label", label);
      if (!wide) i.inputMode = "decimal";
      var go = function () { onCommit(i.value); };
      i.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); go(); } });
      i.addEventListener("blur", go);
      vals.appendChild(i);
      return i;
    }
    function setRgb(r, gg, b) {
      var n = rgbToHsv({ r: r, g: gg, b: b });
      hsv = { h: n.s ? n.h : hsv.h, s: n.s, v: n.v };
      paint(); send(true);
    }
    function fillInputs() {
      if (vals.contains(document.activeElement)) return;   // don't fight typing
      vals.textContent = "";
      var c = rgb(), clamp = function (v, lo, hi) { v = parseFloat(v); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : null; };
      if (fmt === "hex") input("Hex", colorHex6(c).slice(1).toUpperCase(), function (v) { var x = colorParse(normHex(v) || ""); if (x) { if (normHex(v).length === 9) alpha = x.a; setRgb(x.r, x.g, x.b); } else paint(); }, true);
      else if (fmt === "rgb") {
        var parts = [Math.round(c.r), Math.round(c.g), Math.round(c.b)];
        ["R", "G", "B"].forEach(function (L, k) { input(L, String(parts[k]), function (v) { var n = clamp(v, 0, 255); if (n === null) return paint(); var q = rgb(); var a3 = [q.r, q.g, q.b]; a3[k] = n; setRgb(a3[0], a3[1], a3[2]); }); });
      } else if (fmt === "hsl") {
        var hl = rgbToHsl(c), hp = [Math.round(hsv.h), Math.round(hl.s * 100), Math.round(hl.l * 100)];
        ["H", "S", "L"].forEach(function (L, k) { input(L, String(hp[k]), function (v) { var n = clamp(v, 0, k ? 100 : 360); if (n === null) return paint(); var q = rgbToHsl(rgb()), t = [hsv.h, q.s * 100, q.l * 100]; t[k] = n; var r = hslToRgb(t[0] % 360, t[1] / 100, t[2] / 100); var nh = rgbToHsv(r); hsv = { h: t[0] % 360, s: nh.s, v: nh.v }; paint(); send(true); }); });
      } else if (fmt === "hsb") {
        var bp = [Math.round(hsv.h), Math.round(hsv.s * 100), Math.round(hsv.v * 100)];
        ["H", "S", "B"].forEach(function (L, k) { input(L, String(bp[k]), function (v) { var n = clamp(v, 0, k ? 100 : 360); if (n === null) return paint(); if (k === 0) hsv.h = n % 360; else if (k === 1) hsv.s = n / 100; else hsv.v = n / 100; paint(); send(true); }); });
      } else {
        input("CSS color", alpha < 1 ? colorCss(c) : colorHex6(c), function (v) { var x = parseCssColor(v); if (!x) return paint(); alpha = x.a; setRgb(x.r, x.g, x.b); }, true);
      }
    }
    function dragger(area, onMove) {
      area.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        e.preventDefault(); area.focus();
        try { area.setPointerCapture(e.pointerId); } catch (err) {}
        var move = function (ev) { var r = area.getBoundingClientRect(); onMove(Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height))); paint(); send(false); };
        var up = function (ev) { area.removeEventListener("pointermove", move); area.removeEventListener("pointerup", up); area.removeEventListener("pointercancel", up); send(true); };
        area.addEventListener("pointermove", move); area.addEventListener("pointerup", up); area.addEventListener("pointercancel", up);
        move(e);
      });
    }
    dragger(sv, function (x, y) { hsv.s = x; hsv.v = 1 - y; });
    dragger(hue, function (x) { hsv.h = Math.min(359.9, x * 360); });
    dragger(al, function (x) { alpha = Math.round(x * 100) / 100; });
    function keyNudge(area, fn) {
      area.addEventListener("keydown", function (e) {
        var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!k) return;
        e.preventDefault(); fn(k[0] * (e.shiftKey ? 10 : 1), k[1] * (e.shiftKey ? 10 : 1)); paint(); send(true);
      });
    }
    keyNudge(sv, function (dx, dy) { hsv.s = Math.min(1, Math.max(0, hsv.s + dx / 100)); hsv.v = Math.min(1, Math.max(0, hsv.v - dy / 100)); });
    keyNudge(hue, function (dx) { hsv.h = (hsv.h + dx + 360) % 360; });
    keyNudge(al, function (dx) { alpha = Math.min(1, Math.max(0, Math.round(alpha * 100 + dx) / 100)); });
    fmtSel.addEventListener("change", function () { fmt = fmtSel.value; try { localStorage.setItem(CP_FORMAT_KEY, fmt); } catch (e) {} vals.textContent = ""; fillInputs(); });
    var aGo = function () { var n = parseFloat(aIn.value); if (isFinite(n)) { alpha = Math.min(1, Math.max(0, n / 100)); paint(); send(true); } else paint(); };
    aIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); aGo(); } });
    aIn.addEventListener("blur", aGo);
    if (window.EyeDropper) {
      eye.addEventListener("click", function () {
        new window.EyeDropper().open().then(function (res) { var x = colorParse(res.sRGBHex); if (x) setRgb(x.r, x.g, x.b); }).catch(function () {});
      });
    } else eye.hidden = true;
    // Swatches: colours on this page, or the copied design system's tokens
    var swb = el.querySelector(".cp-swatches"), src = el.querySelector(".cp-src");
    var pcs = pageColors(), hasDs = !!(tokenFamilies && tokenFamilies.length);
    [["page", "On this page"]].concat(hasDs ? [["ds", tokenFamilies.title || "Design system"]] : []).forEach(function (opt) {
      var op = document.createElement("option"); op.value = opt[0]; op.textContent = opt[1]; src.appendChild(op);
    });
    var srcPick = "page";
    try { srcPick = localStorage.getItem(CP_SRC_KEY) || "page"; } catch (e) {}
    if (srcPick === "ds" && !hasDs) srcPick = "page";
    src.value = srcPick;
    function swatch(parent, v, label) {
      var x = colorParse(v), b = document.createElement("button");
      b.type = "button"; b.className = "cp-sw"; b.title = label; b.setAttribute("aria-label", label);
      var i = document.createElement("span"); i.style.background = colorCss(x); b.appendChild(i);
      b.addEventListener("click", function () { alpha = x.a; setRgb(x.r, x.g, x.b); });
      parent.appendChild(b);
    }
    function showSwatches() {
      swb.textContent = "";
      swb.classList.toggle("ds", src.value === "ds");
      if (src.value === "ds") {
        tokenFamilies.forEach(function (fam) {
          var line = document.createElement("div"); line.className = "cp-fam";
          var nm = document.createElement("span"); nm.textContent = fam.name; line.appendChild(nm);
          var row = document.createElement("div"); row.className = "cp-fam-sw"; line.appendChild(row);
          fam.colors.forEach(function (c) { swatch(row, c.hex, c.name + "  " + c.hex.toUpperCase()); });
          swb.appendChild(line);
        });
        return;
      }
      if (o.none) {
        var nb = document.createElement("button"); nb.type = "button"; nb.className = "cp-sw none"; nb.title = "None"; nb.setAttribute("aria-label", "No color");
        nb.addEventListener("click", function () { o.set(o.none); closeColorPicker(); });
        swb.appendChild(nb);
      }
      pcs.forEach(function (v) { swatch(swb, v, v.toUpperCase()); });
    }
    src.addEventListener("change", function () { try { localStorage.setItem(CP_SRC_KEY, src.value); } catch (e) {} showSwatches(); place(); });
    showSwatches();
    if (!hasDs && !pcs.length && !o.none) { src.hidden = true; el.querySelector(".cp-sep").hidden = true; }
    paint();
    // beside the properties panel, level with the field
    function place() {
      var ar = anchor.getBoundingClientRect(), w = el.offsetWidth, hgt = el.offsetHeight;
      var pane = document.getElementById("props-pane").getBoundingClientRect();
      var left = Math.max(8, Math.min(pane.left - w - 8, window.innerWidth - w - 8));
      el.style.left = left + "px";
      el.style.top = Math.max(8, Math.min(ar.top - 12, window.innerHeight - hgt - 8)) + "px";
    }
    place();
    g.outside = function (e) { if (!el.contains(e.target) && !anchor.contains(e.target)) closeColorPicker(); };
    g.keys = function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeColorPicker(); anchor.focus(); } };
    document.addEventListener("pointerdown", g.outside, true);
    window.addEventListener("keydown", g.keys, true);
    sv.focus();
  }
  function colorField(sec, label, get, commit, opts) {
    opts = opts || {};
    var row = pRow(sec);
    var f = pField(row, label === "Color" ? "" : label);   // a plain colour needs no label; From / To do
    f.classList.add("pcolor");
    var sw = document.createElement("button");
    sw.type = "button"; sw.className = "pswatch2"; sw.disabled = !canWrite;
    sw.setAttribute("aria-label", label + ": open color picker");
    sw.setAttribute("aria-haspopup", "dialog");
    var chip = document.createElement("span"); sw.appendChild(chip);
    var inp = document.createElement("input");
    inp.className = "pfield-i"; inp.type = "text"; inp.spellcheck = false; inp.maxLength = 9;
    inp.setAttribute("aria-label", label + " hex");
    inp.placeholder = opts.placeholder || "None";
    inp.disabled = !canWrite;
    var op = document.createElement("input");
    op.className = "pfield-i pcolor-op"; op.type = "text"; op.inputMode = "numeric"; op.spellcheck = false; op.maxLength = 4;
    op.setAttribute("aria-label", label + " opacity (%)");
    op.disabled = !canWrite;
    var pct = document.createElement("span"); pct.className = "pfield-l"; pct.textContent = "%";
    f.appendChild(sw); f.appendChild(inp); f.appendChild(op); f.appendChild(pct);
    function show() {
      var v = get() || "", c = colorParse(v);
      inp.value = c ? colorHex6(c).slice(1).toUpperCase() : "";
      op.value = c ? String(Math.round(c.a * 100)) : "";
      op.placeholder = c ? "" : "100";
      chip.style.background = c ? colorCss(c) : "transparent";
      sw.classList.toggle("empty", !c);
    }
    function current() { return colorParse(get() || "") || colorParse(opts.fallback || "#ffffff"); }
    function apply(v) { if (v && v !== get()) commit(v); show(); }
    function applyHex() {
      var h = normHex(inp.value), c = h && colorParse(h);
      if (!c) { show(); return; }
      var cur = colorParse(get() || "");
      if (h.length === 7 && cur) c.a = cur.a;   // typing 6 digits keeps the opacity
      apply(colorOut(c));
    }
    function applyOp() {
      var n = parseFloat(op.value);
      if (!isFinite(n)) { show(); return; }
      var c = current(); c.a = Math.min(1, Math.max(0, n / 100));
      apply(colorOut(c));
    }
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); applyHex(); inp.blur(); }
      else if (e.key === "Escape") { e.preventDefault(); show(); inp.blur(); }
    });
    inp.addEventListener("blur", applyHex);
    op.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); applyOp(); op.blur(); }
      else if (e.key === "Escape") { e.preventDefault(); show(); op.blur(); }
      else if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); op.value = String(Math.min(100, Math.max(0, (parseFloat(op.value) || 0) + (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1)))); applyOp(); }
    });
    op.addEventListener("blur", applyOp);
    sw.addEventListener("click", function () {
      openColorPicker(sw, { get: get, set: function (v) { commit(v); show(); }, none: opts.none, fallback: opts.fallback });
    });
    propsFields.push({ input: inp, show: show });
    propsFields.push({ input: op, show: show });
    show();
    if (opts.off) f.classList.add("off");
    row._field = f;
    return row;
  }
  // ----- small icon buttons for the Fill, Stroke and Effects sections -----
  var PANEL_ICONS = {
    plus: '<path d="M12 5v14M5 12h14"></path>',
    minus: '<path d="M5 12h14"></path>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle>',
    eyeoff: '<path d="M4 4l16 16"></path><path d="M9.9 5.7A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.7 3.5M6.6 6.6A16.6 16.6 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.3 9.3 0 0 0 4.4-1.1"></path><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"></path>',
    solid: '<rect x="4" y="6" width="16" height="12" rx="2.5" fill="currentColor" fill-opacity=".35"></rect>',
    gradient: '<defs><linearGradient id="pgrad" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".55"></stop><stop offset="1" stop-color="currentColor" stop-opacity=".05"></stop></linearGradient></defs><rect x="4" y="6" width="16" height="12" rx="2.5" fill="url(#pgrad)"></rect>',
    image: '<rect x="4" y="6" width="16" height="12" rx="2.5"></rect><path d="M4.5 16.5l4.5-4.5 3.5 3.5 2.5-2.5 4.5 4"></path><circle cx="15.5" cy="9.5" r="1.2"></circle>'
  };
  function panelIcon(row, key, label, onClick) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "picon"; b.title = label; b.setAttribute("aria-label", label);
    b.disabled = !canWrite;
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PANEL_ICONS[key] + '</svg>';
    b.addEventListener("click", onClick);
    row.appendChild(b);
    return b;
  }
  // A section whose header has a + (Figma-style): empty until something is added
  function pSecAdd(title, addLabel, onAdd) {
    var sec = document.createElement("div");
    sec.className = "psec";
    var hd = document.createElement("div"); hd.className = "ptitle-row";
    var t = document.createElement("div"); t.className = "ptitle"; t.textContent = title; hd.appendChild(t);
    if (onAdd) panelIcon(hd, "plus", addLabel, onAdd);
    sec.appendChild(hd);
    propsBody.appendChild(sec);
    return sec;
  }
  function eyeBtn(row, label, hidden, onToggle) {
    var b = panelIcon(row, hidden ? "eyeoff" : "eye", (hidden ? "Show " : "Hide ") + label, onToggle);
    b.setAttribute("aria-pressed", String(!hidden));
    b.classList.add("peye");
    return b;
  }
  function rebuildProps() { propsSig = ""; scheduleProps(); }
  // filled bars beside a guide line, like Figma's alignment icons
  var ALIGN_ICONS = {
    left: '<rect x="3" y="3" width="1.8" height="18" rx="0.9"></rect><rect x="7" y="6" width="12" height="4.5" rx="1.5"></rect><rect x="7" y="13.5" width="7" height="4.5" rx="1.5"></rect>',
    hcenter: '<rect x="11.1" y="3" width="1.8" height="18" rx="0.9"></rect><rect x="5" y="6" width="14" height="4.5" rx="1.5"></rect><rect x="8" y="13.5" width="8" height="4.5" rx="1.5"></rect>',
    right: '<rect x="19.2" y="3" width="1.8" height="18" rx="0.9"></rect><rect x="5" y="6" width="12" height="4.5" rx="1.5"></rect><rect x="10" y="13.5" width="7" height="4.5" rx="1.5"></rect>',
    top: '<rect x="3" y="3" width="18" height="1.8" rx="0.9"></rect><rect x="6" y="7" width="4.5" height="12" rx="1.5"></rect><rect x="13.5" y="7" width="4.5" height="7" rx="1.5"></rect>',
    vcenter: '<rect x="3" y="11.1" width="18" height="1.8" rx="0.9"></rect><rect x="6" y="5" width="4.5" height="14" rx="1.5"></rect><rect x="13.5" y="8" width="4.5" height="8" rx="1.5"></rect>',
    bottom: '<rect x="3" y="19.2" width="18" height="1.8" rx="0.9"></rect><rect x="6" y="5" width="4.5" height="12" rx="1.5"></rect><rect x="13.5" y="10" width="4.5" height="7" rx="1.5"></rect>',
    dh: '<rect x="3" y="3" width="1.8" height="18" rx="0.9"></rect><rect x="19.2" y="3" width="1.8" height="18" rx="0.9"></rect><rect x="9.75" y="6" width="4.5" height="12" rx="1.5"></rect>',
    dv: '<rect x="3" y="3" width="18" height="1.8" rx="0.9"></rect><rect x="3" y="19.2" width="18" height="1.8" rx="0.9"></rect><rect x="6" y="9.75" width="12" height="4.5" rx="1.5"></rect>'
  };
  function iconBtn(row, key, label, onClick, disabled) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "picon"; b.title = label; b.setAttribute("aria-label", label);
    b.disabled = !canWrite || !!disabled;
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ALIGN_ICONS[key] + '</svg>';
    b.addEventListener("click", onClick);
    row.appendChild(b);
  }
  function alignSection(count, host) {   // host: put the buttons there (the Layout section) instead of a section of their own
    var sec = host || pSec(count > 1 ? "Align" : "Align in frame");
    var row = pRow(sec); row.classList.add("palign");
    [["left", "Align left (⌥A)"], ["hcenter", "Align horizontal centers (⌥H)"], ["right", "Align right (⌥D)"],
     ["top", "Align top (⌥W)"], ["vcenter", "Align vertical centers (⌥V)"], ["bottom", "Align bottom (⌥S)"]].forEach(function (a) {
      iconBtn(row, a[0], a[1], function () { align(a[0]); });
    });
    if (count > 1) {
      iconBtn(row, "dh", "Distribute horizontal spacing (⌥⇧H)", function () { distribute("h"); }, count < 3);
      iconBtn(row, "dv", "Distribute vertical spacing (⌥⇧V)", function () { distribute("v"); }, count < 3);
    }
  }
  function toggleBtn(row, label, get, commit) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "ptoggle"; b.textContent = label; b.disabled = !canWrite;
    function show() { b.setAttribute("aria-pressed", String(!!get())); }
    b.addEventListener("click", function () { commit(!get()); show(); });
    row.appendChild(b);
    propsFields.push({ input: b, show: show });
    show();
  }
  // Fill: solid, gradient or image, with show/hide and remove (rect, ellipse, frame)
  function hasFillOf(el) {
    var d = el._data, st = boxStyleOf(d);
    return d.fill !== "none" || !!st["background-color"] || !!(st["background-image"] && st["background-image"] !== "none");
  }
  function fillSection(el, dflt) {
    var d = el._data, has = hasFillOf(el);
    var sec = pSecAdd("Fill", "Add fill", has ? null : function () {
      commitLook(el, { fill: dflt, fillType: null, fillHidden: null, gradient: null, fillImage: null, fillFit: null }); rebuildProps();
    });
    if (!has) return;
    var type = d.fillType === "gradient" && gradientOf(d) ? "gradient" : d.fillType === "image" && ASSET_ID.test(d.fillImage || "") ? "image" : "solid";
    var row = pRow(sec);
    var seg = document.createElement("div"); seg.className = "pseg picons"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Fill type");
    [["solid", "Solid"], ["gradient", "Linear gradient"], ["image", "Image"]].forEach(function (t) {
      var b = panelIcon(seg, t[0], t[1], function () { if (t[0] !== type) setFillType(t[0]); });
      b.setAttribute("aria-pressed", String(t[0] === type));
      if (t[0] === "image" && !assets) { b.disabled = true; b.title = "Images can't be stored in this view"; }
    });
    row.appendChild(seg);
    var sp = document.createElement("div"); sp.style.flex = "1 1 auto"; row.appendChild(sp);
    eyeBtn(row, "fill", !!d.fillHidden, function () { commitLook(el, { fillHidden: d.fillHidden ? null : true }); rebuildProps(); });
    panelIcon(row, "minus", "Remove fill", function () {
      commitLook(el, { fill: "none", fillType: null, fillHidden: null, gradient: null, fillImage: null, fillFit: null, style: styleWithout(el._data, BG_KEYS) }); rebuildProps();
    });
    var off = !!d.fillHidden;
    function setFillType(t) {
      if (t === "solid") { commitLook(el, { fillType: null, fill: HEX.test(d.fill || "") ? d.fill : dflt }); rebuildProps(); return; }
      if (t === "gradient") {
        var base = colorParse(fillOf(el) || dflt) || colorParse(dflt);
        var from = colorOut(base), endC = Object.assign({}, base, { a: 0 });
        commitLook(el, { fillType: "gradient", gradient: gradientOf(d) || { from: from, to: colorOut(endC), angle: 180 }, style: styleWithout(el._data, BG_KEYS) });
        rebuildProps(); return;
      }
      pickFillImage();
    }
    function pickFillImage() {
      if (!assets) return;
      var fi = document.createElement("input");
      fi.type = "file"; fi.accept = "image/*";
      fi.addEventListener("change", function () {
        var file = fi.files && fi.files[0];
        if (!file || !/^image\//.test(file.type)) return;
        setStatus("saving", "Uploading image…");
        upload(file, 0).then(function (res) {
          if (res && res.url && /^(https:|\/|blob:)/.test(res.url)) fillImageUrls[res.id] = res.url;
          commitLook(el, { fillType: "image", fillImage: res.id, fillFit: d.fillFit || "cover", style: styleWithout(el._data, BG_KEYS) });
          rebuildProps();
        }).catch(function (err) { setStatus("error", describe(err)); });
      });
      fi.click();
    }
    if (type === "solid") {
      // no fill of its own yet: show the color it's drawn with (the theme's default)
      var shown = function () { var f = fillOf(el); if (f || el._data.fillHidden) return f; var cs = getComputedStyle(el).backgroundColor; return /^rgba?\(/.test(cs) && !/,\s*0\)$/.test(cs) ? rgbToHex(cs) : ""; };
      colorField(sec, "Color", shown, function (v) { commitLook(el, { fill: v, fillType: null, style: styleWithout(el._data, BG_KEYS) }); },
        { placeholder: fillHint(el, "Default"), fallback: dflt, off: off });
    } else if (type === "gradient") {
      var setG = function (patch) { commitLook(el, { gradient: Object.assign({}, gradientOf(el._data), patch) }); };
      colorField(sec, "From", function () { var g = gradientOf(el._data); return g ? g.from : ""; }, function (v) { setG({ from: v }); }, { fallback: dflt, off: off });
      colorField(sec, "To", function () { var g = gradientOf(el._data); return g ? g.to : ""; }, function (v) { setG({ to: v }); }, { fallback: "#ffffff", off: off });
      var gr = pRow(sec);
      numField(gr, "Angle", function () { var g = gradientOf(el._data); return g ? g.angle : 180; }, function (v) { setG({ angle: ((Math.round(v) % 360) + 360) % 360 }); }, { min: -360, max: 720, name: "Gradient angle (degrees)" });
      var flip = document.createElement("button");
      flip.type = "button"; flip.className = "ptoggle"; flip.textContent = "Swap"; flip.disabled = !canWrite;
      flip.addEventListener("click", function () { var g = gradientOf(el._data); if (g) { setG({ from: g.to, to: g.from }); rebuildProps(); } });
      gr.appendChild(flip);
    } else {
      var ir = pRow(sec);
      selectField(ir, "Fit", [["cover", "Fill"], ["contain", "Fit"], ["tile", "Tile"]], function () { return FILL_FITS[d.fillFit] ? d.fillFit : "cover"; }, function (v) { commitLook(el, { fillFit: v }); });
      var rb = document.createElement("button");
      rb.type = "button"; rb.className = "ptoggle"; rb.textContent = "Replace"; rb.disabled = !canWrite || !assets;
      rb.addEventListener("click", pickFillImage);
      ir.appendChild(rb);
    }
  }
  // Stroke: colour, width and a dashed toggle, with show/hide and remove (rect, ellipse, frame)
  function strokeSection(el) {
    var d = el._data, has = HEX.test(d.stroke || "") || hasBorders(boxStyleOf(d));
    var sec = pSecAdd("Stroke", "Add stroke", has ? null : function () {
      commitLook(el, { stroke: "#1b1b1b", strokeWidth: 1, dash: null, strokeHidden: null }); rebuildProps();
    });
    if (!has) return;
    // a stroke set here replaces any exact borders the object carried
    function setStroke(patch) {
      var b = borderOf(el), st = boxStyleOf(el._data);
      if (b === false) {   // sides differ: start from the first side that has a border
        var sd = SIDES.find(function (x) { return stylePx(st, "border-" + x + "-width") > 0 && st["border-" + x + "-style"] && st["border-" + x + "-style"] !== "none"; });
        b = { width: stylePx(st, "border-" + sd + "-width"), color: rgbToHex(st["border-" + sd + "-color"] || ""), dashed: st["border-" + sd + "-style"] === "dashed" };
      }
      if (b && !HEX.test(el._data.stroke || "")) patch = Object.assign({ stroke: b.color || "#1b1b1b", strokeWidth: b.width || 1, dash: b.dashed || null }, patch);
      patch.style = styleWithout(el._data, BORDER_KEYS);
      commitLook(el, patch);
    }
    var off = !!d.strokeHidden;
    var hd = sec.querySelector(".ptitle-row");
    var hsp = document.createElement("div"); hsp.style.flex = "1 1 auto"; hd.insertBefore(hsp, hd.children[1] || null);
    eyeBtn(hd, "stroke", off, function () { commitLook(el, { strokeHidden: off ? null : true }); rebuildProps(); });
    panelIcon(hd, "minus", "Remove stroke", function () { commitLook(el, { stroke: null, strokeHidden: null, dash: null, style: styleWithout(el._data, BORDER_KEYS) }); rebuildProps(); });
    colorField(sec, "Color", function () { var b = borderOf(el); return HEX.test(el._data.stroke || "") ? el._data.stroke : b && b.color || ""; }, function (v) { setStroke({ stroke: v }); }, { placeholder: borderOf(el) === false ? "Mixed" : "None", fallback: "#1b1b1b", off: off });
    var row = pRow(sec);
    numField(row, "Width", function () { var b = borderOf(el); return b === false ? "" : HEX.test(el._data.stroke || "") || !b ? strokeW(el._data) : b.width; }, function (v) { setStroke({ strokeWidth: v }); }, { min: 0.5, max: 200, step: 0.5, name: "Stroke width", placeholder: "Mixed" });
    toggleBtn(row, "Dashed", function () { var b = borderOf(el); return HEX.test(el._data.stroke || "") || !b ? el._data.dash : b.dashed; }, function (v) { setStroke({ dash: v || null }); });
  }
  function segControl(sec, items) {   // items: [label, isOn(), onPick()]
    var wrap = document.createElement("div"); wrap.className = "pseg"; wrap.setAttribute("role", "group");
    var btns = items.map(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = it[0]; b.disabled = !canWrite;
      b.addEventListener("click", function () { if (!it[1]()) it[2](); show(); });
      wrap.appendChild(b);
      return b;
    });
    function show() { btns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(!!items[i][1]())); }); }
    sec.appendChild(wrap);
    propsFields.push({ input: btns[0], show: show });
    show();
  }
  function selectField(row, label, opts, get, commit) {   // opts: [[value, text]]
    var f = pField(row, label); f.classList.add("wide");
    var sel = document.createElement("select");
    sel.className = "pfield-i"; sel.disabled = !canWrite; sel.setAttribute("aria-label", label);
    opts.forEach(function (o) { var op = document.createElement("option"); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
    sel.addEventListener("change", function () { commit(sel.value); });
    f.appendChild(sel);
    function show() { sel.value = get(); }
    propsFields.push({ input: sel, show: show });
    show();
  }
  function checkField(sec, label, get, commit) {
    var l = document.createElement("label"); l.className = "pcheck";
    var c = document.createElement("input"); c.type = "checkbox"; c.disabled = !canWrite;
    var t = document.createElement("span"); t.textContent = label;
    l.appendChild(c); l.appendChild(t);
    c.addEventListener("change", function () { commit(c.checked); });
    function show() { c.checked = !!get(); }
    sec.appendChild(l);
    propsFields.push({ input: c, show: show });
    show();
  }
  function setLayout(el, patch) {
    var L = Object.assign({}, el._data.layout || {}, patch);
    setField(el._id, { layout: L });
    reorderAll(); updateSelection(); scheduleLayers();
  }
  function setSize(el, axis, v) {
    var sz = Object.assign({}, sizeOf(el)); sz[axis] = v;
    setField(el._id, { size: sz });
    reorderAll(); updateSelection();
  }
  // 3 × 3 grid: where a flex frame's children sit. Columns are horizontal, rows vertical, whatever the direction.
  var GRID_POS = ["start", "center", "end"];
  function alignGrid(sec, el, L) {
    var row = document.createElement("div"); row.className = "pgrid-row"; sec.appendChild(row);
    var grid = document.createElement("div"); grid.className = "pgrid";
    grid.setAttribute("role", "group"); grid.setAttribute("aria-label", "Align children");
    row.appendChild(grid);
    var V_NAMES = ["Top", "Middle", "Bottom"], H_NAMES = ["left", "center", "right"], cells = [];
    for (var gy = 0; gy < 3; gy++) for (var gx = 0; gx < 3; gx++) (function (gx, gy) {
      var b = document.createElement("button");
      b.type = "button"; b.disabled = !canWrite;
      b.title = gx === 1 && gy === 1 ? "Center" : V_NAMES[gy] + " " + H_NAMES[gx];
      b.setAttribute("aria-label", b.title);
      b.addEventListener("click", function () {
        var isRow = L().dir === "row";
        setLayout(el, { justify: GRID_POS[isRow ? gx : gy], align: GRID_POS[isRow ? gy : gx] });
        show();
      });
      grid.appendChild(b);
      cells.push({ b: b, x: gx, y: gy });
    })(gx, gy);
    // three bars showing how the children line up (stacked for a column, side by side for a row)
    function bars(isRow, cross, stretch) {
      var lens = [10, 6, 8], out = "";
      lens.forEach(function (len, i) {
        if (stretch) len = 12;
        var o = cross === 0 ? 2 : cross === 2 ? 14 - len : (16 - len) / 2, t = 4 + i * 4;
        out += isRow ? '<line x1="' + t + '" y1="' + o + '" x2="' + t + '" y2="' + (o + len) + '"/>' : '<line x1="' + o + '" y1="' + t + '" x2="' + (o + len) + '" y2="' + t + '"/>';
      });
      return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' + out + '</svg>';
    }
    var DOT = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>';
    function show() {
      var Lc = L(), isRow = Lc.dir === "row", j = Lc.justify || "start", a = Lc.align || "start";
      var aPos = a === "baseline" ? "start" : a;
      cells.forEach(function (c) {
        var main = isRow ? c.x : c.y, cross = isRow ? c.y : c.x;
        var onMain = j === "between" || GRID_POS[main] === j, onCross = a === "stretch" || GRID_POS[cross] === aPos;
        var on = onMain && onCross, exact = on && j !== "between" && a !== "stretch";
        c.b.className = on ? (exact ? "on" : "soft") : "";
        c.b.setAttribute("aria-pressed", String(exact));
        c.b.innerHTML = on ? bars(isRow, a === "stretch" ? 0 : cross, a === "stretch") : DOT;
      });
    }
    var side = document.createElement("div"); side.className = "pgrid-side"; row.appendChild(side);
    checkField(side, "Space between", function () { return L().justify === "between"; }, function (v) { setLayout(el, { justify: v ? "between" : "start" }); show(); });
    selectField(side, "Items", [["pos", "Aligned"], ["stretch", "Stretch"], ["baseline", "Baseline"]],
      function () { var a = L().align; return a === "stretch" || a === "baseline" ? a : "pos"; },
      function (v) { setLayout(el, { align: v === "pos" ? "start" : v }); show(); });
    propsFields.push({ input: grid, show: show });
    show();
  }
  function flexSection(el, sec) {   // frame layout controls, inside the Layout section
    sec = sec || pSec("Layout");
    var flex = isFlexFrame(el);
    var refresh = function () { propsSig = ""; scheduleProps(); };
    segControl(sec, [
      ["Non-flex", function () { return !isFlexFrame(el); }, function () { select(el._id); removeFlex(); refresh(); }],
      ["Flex", function () { return isFlexFrame(el); }, function () { select(el._id); addFlex(); refresh(); }]
    ]);
    var clip = function () { checkField(sec, "Clip content", function () { return el._data.clip !== false; }, function (v) { commitLook(el, { clip: v ? null : false }); scheduleClips(); }); };
    if (!flex) { clip(); return; }
    var L = function () { return el._data.layout || {}; };
    segControl(sec, [
      ["\u2192 Horizontal", function () { return L().dir === "row"; }, function () { setLayout(el, { dir: "row" }); }],
      ["\u2193 Vertical", function () { return L().dir !== "row"; }, function () { setLayout(el, { dir: "column" }); }]
    ]);
    var r2 = pRow(sec);
    numField(r2, "Gap", function () { return num(L().gap); }, function (v) { setLayout(el, { gap: v }); }, { min: 0, max: 2000, name: "Gap" });
    var r3 = pRow(sec);
    numField(r3, "", function () { var p0 = padOf(L()); return p0[1] === p0[3] ? p0[3] : ""; }, function (v) { var p0 = padOf(L()); setLayout(el, { pad: [p0[0], v, p0[2], v] }); }, { min: 0, max: 2000, name: "Horizontal padding", placeholder: "Mixed",
      icon: '<path d="M1.5 2v8M10.5 2v8"/><rect x="4" y="3.5" width="4" height="5" rx="0.8"/>' });
    numField(r3, "", function () { var p0 = padOf(L()); return p0[0] === p0[2] ? p0[0] : ""; }, function (v) { var p0 = padOf(L()); setLayout(el, { pad: [v, p0[1], v, p0[3]] }); }, { min: 0, max: 2000, name: "Vertical padding", placeholder: "Mixed",
      icon: '<path d="M2 1.5h8M2 10.5h8"/><rect x="3.5" y="4" width="5" height="4" rx="0.8"/>' });
    alignGrid(sec, el, L);
    checkField(sec, "Wrap", function () { return L().wrap; }, function (v) { setLayout(el, { wrap: v }); });
    clip();
  }
  // A child of a flex frame can fill the frame along either axis, or sit outside the flow
  function flexChildSection(el, host) {
    if (!isFlexFrame(containerOf(el)) || isPathKind(kindOf(el))) return;
    var sec = host || pSec("In flex frame");
    checkField(sec, "Fill width", function () { return sizeOf(el).w === "fill"; }, function (v) { setSize(el, "w", v ? "fill" : "fixed"); });
    checkField(sec, "Fill height", function () { return sizeOf(el).h === "fill"; }, function (v) { setSize(el, "h", v ? "fill" : "fixed"); });
    checkField(sec, "Absolute position", function () { return !!el._data.absolute; }, function (v) { setField(el._id, { absolute: v || null }); reorderAll(); updateSelection(); });
  }
  function setConstraint(el, axis, v) {
    var c = constraintsOf(el);
    c[axis] = v;
    setField(el._id, { constraints: c.h === "left" && c.v === "top" ? null : c });
    updateSelection();
  }
  function constraintsSection(el, host) {
    var sec = host || pSec("Constraints");
    var row = document.createElement("div"); row.className = "pcon-row"; sec.appendChild(row);
    var fields = document.createElement("div"); fields.className = "pcon-fields"; row.appendChild(fields);
    selectField(fields, "\u2194", CON_H, function () { return constraintsOf(el).h; }, function (v) { setConstraint(el, "h", v); });
    selectField(fields, "\u2195", CON_V, function () { return constraintsOf(el).v; }, function (v) { setConstraint(el, "v", v); });
    // the pin picture: edges pinned in blue; click an edge or the centre to change it
    var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "pcon-pins" + (canWrite ? "" : " ro")); svg.setAttribute("viewBox", "0 0 76 76");
    svg.setAttribute("role", "group"); svg.setAttribute("aria-label", "Pin to frame edges");
    var fr = document.createElementNS(NS, "rect");
    fr.setAttribute("class", "frame"); fr.setAttribute("x", 25); fr.setAttribute("y", 25); fr.setAttribute("width", 26); fr.setAttribute("height", 26); fr.setAttribute("rx", 3);
    svg.appendChild(fr);
    var H = function () { return constraintsOf(el).h; }, V = function () { return constraintsOf(el).v; };
    var pins = [
      { label: "Pin left", line: [8, 38, 19, 38], hit: [2, 30, 22, 16], on: function () { return H() === "left" || H() === "lr"; },
        pick: function () { setConstraint(el, "h", H() === "lr" ? "right" : H() === "right" ? "lr" : "left"); } },
      { label: "Pin right", line: [57, 38, 68, 38], hit: [54, 30, 20, 16], on: function () { return H() === "right" || H() === "lr"; },
        pick: function () { setConstraint(el, "h", H() === "lr" ? "left" : H() === "left" ? "lr" : "right"); } },
      { label: "Pin top", line: [38, 8, 38, 19], hit: [30, 2, 16, 22], on: function () { return V() === "top" || V() === "tb"; },
        pick: function () { setConstraint(el, "v", V() === "tb" ? "bottom" : V() === "bottom" ? "tb" : "top"); } },
      { label: "Pin bottom", line: [38, 57, 38, 68], hit: [30, 54, 16, 20], on: function () { return V() === "bottom" || V() === "tb"; },
        pick: function () { setConstraint(el, "v", V() === "tb" ? "top" : V() === "top" ? "tb" : "bottom"); } },
      { label: "Center horizontally", line: [33, 38, 43, 38], hit: [28, 34, 20, 8], on: function () { return H() === "center"; },
        pick: function () { setConstraint(el, "h", H() === "center" ? "left" : "center"); } },
      { label: "Center vertically", line: [38, 33, 38, 43], hit: [34, 28, 8, 20], on: function () { return V() === "center"; },
        pick: function () { setConstraint(el, "v", V() === "center" ? "top" : "center"); } }
    ];
    pins.forEach(function (p) {
      var g = document.createElementNS(NS, "g"); g.setAttribute("class", "pin");
      var t = document.createElementNS(NS, "title"); t.textContent = p.label; g.appendChild(t);
      var hit = document.createElementNS(NS, "rect"); hit.setAttribute("class", "hit");
      hit.setAttribute("x", p.hit[0]); hit.setAttribute("y", p.hit[1]); hit.setAttribute("width", p.hit[2]); hit.setAttribute("height", p.hit[3]);
      var ln = document.createElementNS(NS, "line");
      ln.setAttribute("x1", p.line[0]); ln.setAttribute("y1", p.line[1]); ln.setAttribute("x2", p.line[2]); ln.setAttribute("y2", p.line[3]);
      g.appendChild(hit); g.appendChild(ln);
      if (canWrite) g.addEventListener("click", function () { p.pick(); show(); });
      p.g = g;
      svg.appendChild(g);
    });
    function show() { pins.forEach(function (p) { p.g.setAttribute("class", "pin" + (p.on() ? " on" : "")); }); }
    row.appendChild(svg);
    propsFields.push({ input: svg, show: show });
    show();
  }
  // Effects: any number of shadows and blurs, each with show/hide and remove (rect, ellipse, frame, image)
  function effectsSection(el) {
    var isImage = kindOf(el) === "image";
    var list = effectsOf(el._data);
    var copied = boxStyleOf(el._data)["box-shadow"];
    copied = copied && copied !== "none" && !isImage ? copied : null;
    function commitFx(next, extra) {
      commitLook(el, Object.assign({ effects: next.length ? next : null, shadow: null }, extra || {}));
    }
    var sec = pSecAdd("Effects", "Add effect", list.length >= 8 ? null : function () {
      commitFx(list.concat([{ type: "drop", x: 0, y: 4, blur: 12, spread: 0, color: "#00000040" }])); rebuildProps();
    });
    if (copied) {   // a shadow that came with a copied element: shown, removable, not editable
      var cr = pRow(sec);
      var lab = document.createElement("div"); lab.className = "pread"; lab.textContent = "Copied shadow"; lab.title = copied; cr.appendChild(lab);
      panelIcon(cr, "minus", "Remove copied shadow", function () { commitLook(el, { style: styleWithout(el._data, ["box-shadow"]) }); rebuildProps(); });
    }
    var types = isImage ? EFFECT_TYPES.filter(function (t) { return t[0] === "drop" || t[0] === "blur"; }) : EFFECT_TYPES;
    list.forEach(function (f, i) {
      var set = function (patch, rebuild) {
        var next = effectsOf(el._data);
        if (!next[i]) return;
        next[i] = Object.assign({}, next[i], patch);
        commitFx(next);
        if (rebuild) rebuildProps();
      };
      var box = document.createElement("div"); box.className = "pfx" + (f.hidden ? " off" : ""); sec.appendChild(box);
      var hr = pRow(box);
      selectField(hr, "", types, function () { return f.type; }, function (v) { set({ type: v }, true); });
      hr.querySelector("select").setAttribute("aria-label", "Effect type");
      eyeBtn(hr, "effect", f.hidden, function () { set({ hidden: f.hidden ? null : true }, true); });
      panelIcon(hr, "minus", "Remove effect", function () { var next = effectsOf(el._data); next.splice(i, 1); commitFx(next); rebuildProps(); });
      if (f.type === "drop" || f.type === "inner") {
        var r1x = pRow(box);
        numField(r1x, "X", function () { return f.x; }, function (v) { f.x = v; set({ x: v }); }, { min: -2000, max: 2000, name: "Shadow X offset" });
        numField(r1x, "Y", function () { return f.y; }, function (v) { f.y = v; set({ y: v }); }, { min: -2000, max: 2000, name: "Shadow Y offset" });
        var r2x = pRow(box);
        numField(r2x, "Blur", function () { return f.blur; }, function (v) { f.blur = v; set({ blur: v }); }, { min: 0, max: 1000, name: "Shadow blur" });
        if (!isImage) numField(r2x, "Spread", function () { return f.spread; }, function (v) { f.spread = v; set({ spread: v }); }, { min: -1000, max: 1000, name: "Shadow spread" });
        colorField(box, "Color", function () { return f.color; }, function (v) { f.color = v; set({ color: v }); }, { fallback: "#000000" });
      } else {
        numField(pRow(box), "Blur", function () { return f.blur; }, function (v) { f.blur = v; set({ blur: v }); }, { min: 0, max: 1000, name: f.type === "blur" ? "Layer blur" : "Background blur" });
      }
    });
  }
  // Plain-control readings of an object's exact CSS ("" = mixed or none)
  function fillOf(el) {
    var st = boxStyleOf(el._data);   // the exact CSS is drawn over the plain fill, so it reads first
    if (st["background-color"]) return rgbToHex(st["background-color"]);
    return HEX.test(el._data.fill || "") ? el._data.fill : "";
  }
  function fillHint(el, dflt) {
    var st = boxStyleOf(el._data);
    return st["background-image"] && st["background-image"] !== "none" ? "Gradient" : dflt;
  }
  function radiusOf(el, dflt) {
    var st = boxStyleOf(el._data);
    var given = RADIUS_KEYS.filter(function (k) { return k in st; });
    if (given.length) {
      if (given.length < 4) return "";
      var v = sameOf(st, RADIUS_KEYS, stylePx);
      return v === undefined ? "" : v;
    }
    return typeof el._data.radius === "number" ? el._data.radius : dflt;
  }
  // The exact borders as one stroke: {width, color, dashed}; null when none, false when sides differ
  function borderOf(el) {
    var st = boxStyleOf(el._data);
    if (!hasBorders(st)) return null;
    var w = sameOf(st, SIDES.map(function (sd) { return "border-" + sd + "-width"; }), stylePx);
    var c = sameOf(st, SIDES.map(function (sd) { return "border-" + sd + "-color"; }), function (x, k) { return x[k] || ""; });
    var y = sameOf(st, SIDES.map(function (sd) { return "border-" + sd + "-style"; }), function (x, k) { return x[k] || ""; });
    if (w === undefined || c === undefined || y === undefined) return false;
    return { width: w, color: rgbToHex(c), dashed: y === "dashed" };
  }
  // Nothing selected: the page's own settings
  function pageSection() {
    var sec = pSec("Page");
    var row = colorField(sec, "Color", function () { var p = pageById(currentPage); return p && p.color || rgbToHex(getComputedStyle(surface).backgroundColor) || ""; }, function (v) { setPageColor(currentPage, v); rebuildProps(); },
      { fallback: "#ecebe6" });
    var p = pageById(currentPage);
    if (p && p.color) panelIcon(row, "minus", "Reset page color", function () { setPageColor(currentPage, null); rebuildProps(); });
  }
  function pEmpty(text) { var d = document.createElement("div"); d.className = "pempty"; d.textContent = text; propsBody.appendChild(d); }
  // ----- edits -----
  function commitLook(el, patch) {
    Object.keys(patch).forEach(function (k) { if (patch[k] === null) delete el._data[k]; else el._data[k] = patch[k]; });
    applyLook(el, el._data);
    saveMove(el._id, patch, 0);
    updateSelection();
  }
  function commitTitle(el, title) {
    el._data.title = title;
    var lab = el.querySelector(".board-label");
    if (lab) lab.textContent = title;
    saveMove(el._id, { title: title }, 0);
    scheduleLayers();
  }
  function nodeBoxWorld(el, n) { return { x: el._box.x + n.x, y: el._box.y + n.y, w: n.w, h: n.h }; }
  function commitGeom(el, node, key, v, lock) {
    var b = node !== null ? nodeBoxWorld(el, el._byId[node]) : boxOf(el);
    if (!b) return;
    if (key === "x" || key === "y") {
      var dx = key === "x" ? v - (node !== null ? b.x - el._box.x : b.x) : 0;
      var dy = key === "y" ? v - (node !== null ? b.y - el._box.y : b.y) : 0;
      if (node !== null) { moveNodeTree(el, node, treeOrigins(el, node, false), dx, dy); saveFrameNodes(el); }
      else saveMove(el._id, placeAt(el, originOf(el), dx, dy), 0);
    } else {
      var nb = { x: b.x, y: b.y, w: b.w, h: b.h };
      nb[key] = Math.max(kindOf(el) === "board" && node === null ? 40 : 1, v);
      if (lock && b.w > 0 && b.h > 0) { if (key === "w") nb.h = r1(nb.w * b.h / b.w); else nb.w = r1(nb.h * b.w / b.h); }
      var it = resizeItem(el._id, node, b);
      if (node === null && el._isContainer) { it.plan = constraintPlan(el); applyPlan(it.plan, b, nb, false); }
      var patch = applyResize(it, nb);
      if (node !== null) saveFrameNodes(el);
      else if (patch) { if (it.kind === "frame") el._nodesKey = JSON.stringify(el._nodes); saveMove(el._id, patch, 0); savePlan(it.plan); }
    }
    updateSelection();
  }
  function setNodeStyle(el, n, map) {
    n.s = n.s && typeof n.s === "object" ? n.s : {};
    Object.keys(map).forEach(function (k) { if (map[k] === null) delete n.s[k]; else n.s[k] = map[k]; });
    buildFrameBody(el);
    saveFrameNodes(el);
    syncLooseBox(el, n);
    updateSelection();
  }
  function frameBgNode(el) {
    var bg = el._nodes && el._nodes.find(function (n) { return n.bg; });
    if (bg || !el._nodes) return bg || null;
    var maxI = el._nodes.reduce(function (m, n) { return Math.max(m, n.i); }, -1);
    bg = { t: "box", i: maxI + 1, p: -1, x: 0, y: 0, w: el._box.w, h: el._box.h, s: {}, bg: 1 };
    el._nodes.unshift(bg);
    return bg;
  }
  var NODE_NAMES = { text: "Text", box: "Box", img: "Image", svg: "Icon", field: "Text field", check: "Checkbox" };
  var RADII = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
  function nodeSections(el, n) {
    var st = function (k) { return n.s && n.s[k]; };
    if (n.t === "text") {
      var ty = pSec("Type");
      fontField(pRow(ty), el, n);
      var r1w = pRow(ty);
      numField(r1w, "Size", function () { return parseFloat(st("font-size")) || 16; }, function (v) {
        // the text's box grows or shrinks with its size
        var old = parseFloat(st("font-size")) || 16, k = v / old;
        if (isFinite(k) && k > 0) { n.w = r1(n.w * k); n.h = r1(n.h * k); if (typeof n.lh === "number") n.lh = r1(n.lh * k); }
        setNodeStyle(el, n, { "font-size": v + "px" });
      }, { min: 1, max: 999, name: "Font size" });
      numField(r1w, "Weight", function () { return parseFloat(st("font-weight")) || 400; }, function (v) { setNodeStyle(el, n, { "font-weight": String(Math.round(v)) }); refitText(el, n); }, { min: 100, max: 900, step: 100, name: "Font weight" });
      var r2w = pRow(ty);
      numField(r2w, "Letter", function () { var v = st("letter-spacing"); return !v || v === "normal" ? 0 : parseFloat(v) || 0; }, function (v) { setNodeStyle(el, n, { "letter-spacing": v + "px" }); refitText(el, n); }, { min: -50, max: 200, step: 0.1, name: "Letter spacing (px)" });
      lineHeightField(r2w, el, n);
      colorField(ty, "Color", function () { return rgbToHex(st("color")); }, function (v) { setNodeStyle(el, n, { color: v }); }, { fallback: "#000000" });
    }
    var ap = pSec("Appearance");
    if (n.t !== "text" && n.t !== "img" && n.t !== "svg") {
      colorField(ap, "Fill", function () { return rgbToHex(st("background-color")); }, function (v) { setNodeStyle(el, n, { "background-color": v }); });
    }
    var ar = pRow(ap);
    if (n.t !== "text") {
      numField(ar, "Radius", function () { return parseFloat(st(RADII[0])) || 0; }, function (v) {
        var m = {}; RADII.forEach(function (k) { m[k] = v + "px"; }); setNodeStyle(el, n, m);
      }, { min: 0, max: 2000, name: "Corner radius" });
    }
    numField(ar, "Opacity", function () { return typeof n.o === "number" ? Math.round(n.o * 100) : 100; }, function (v) {
      if (v >= 100) delete n.o; else n.o = v / 100;
      buildFrameBody(el); saveFrameNodes(el); updateSelection();
    }, { min: 0, max: 100, name: "Opacity (%)" });
  }
  function geomSection(el, node, lockable) {
    var sec = pSec("Layout");
    propsBody.insertBefore(sec, propsBody.firstChild);   // always the first section
    var extras = !isNode && layoutExtras; layoutExtras = null;
    if (extras && extras.align) while (extras.align.firstChild) sec.appendChild(extras.align.firstChild);
    var isNode = node !== null;
    var getB = function () { return isNode ? el._byId[node] : boxOf(el); };
    var lock = { on: !!lockable };
    var r1x = pRow(sec);
    numField(r1x, "X", function () { var b = getB(); return b ? b.x : 0; }, function (v) { commitGeom(el, node, "x", v); });
    numField(r1x, "Y", function () { var b = getB(); return b ? b.y : 0; }, function (v) { commitGeom(el, node, "y", v); });
    var r2x = pRow(sec);
    var hugs = !isNode && isFlexFrame(el);
    function hugOpt(axis) { return hugs ? { get: function () { return sizeOf(el)[axis] === "fit"; }, set: function (v) { setSize(el, axis, v ? "fit" : "fixed"); } } : null; }
    function sizeCommit(axis) { return function (v) { if (hugs && sizeOf(el)[axis] === "fit") setSize(el, axis, "fixed"); commitGeom(el, node, axis, v, lock.on); }; }
    numField(r2x, "W", function () { var b = getB(); return b ? b.w : 0; }, sizeCommit("w"), { min: 1, name: "Width", fit: hugOpt("w") });
    numField(r2x, "H", function () { var b = getB(); return b ? b.h : 0; }, sizeCommit("h"), { min: 1, name: "Height", fit: hugOpt("h") });
    if (!isNode && canRotate(el)) {
      numField(pRow(sec), "Rotation", function () { return Math.round(rotationOf(el) * 10) / 10; }, function (v) {
        var deg = ((v + 180) % 360 + 360) % 360 - 180;
        setField(el._id, { rotation: Math.abs(deg) > 0.001 ? deg : null });
        positionEl(el); updateSelection();
      }, { name: "Rotation (degrees)", suffix: "\u00b0", icon: '<path d="M10.5 10H1.5L8 3"></path><path d="M5 10a3.5 3.5 0 0 0-1.4-2.8"></path>' });
    }
    if (lockable) {
      var lb = document.createElement("button");
      lb.type = "button"; lb.className = "picon"; lb.disabled = !canWrite;
      lb.setAttribute("aria-label", "Lock aspect ratio");
      lb.title = "Lock aspect ratio";
      lb.setAttribute("aria-pressed", "true");
      lb.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M6.5 9.5l3-3"></path><path d="M7 4.5l1-1a2.5 2.5 0 0 1 3.5 3.5l-1 1M9 11.5l-1 1a2.5 2.5 0 0 1-3.5-3.5l1-1"></path></svg>';
      lb.addEventListener("click", function () { lock.on = !lock.on; lb.setAttribute("aria-pressed", String(lock.on)); });
      r2x.appendChild(lb);
    }
    if (extras && extras.cons) while (extras.cons.firstChild) sec.appendChild(extras.cons.firstChild);
    return sec;
  }
  function renderProps() {
    propsQueued = false;
    if (cp && !document.body.contains(cp.anchor)) closeColorPicker();
    var el = selectedId && els.get(selectedId);
    var k = el ? kindOf(el) : null;
    var node = el && selectedNode !== null && el._byId && el._byId[selectedNode] ? selectedNode : null;
    var sig = multi.length ? "multi:" + multi.length : el ? selectedId + ":" + el._uid + ":" + node + ":" + k + ":" + canWrite : "none:" + currentPage + ":" + canWrite;
    if (sig === propsSig) {
      // same selection: refresh values, leaving the field being edited alone
      propsFields.forEach(function (f) { if (document.activeElement !== f.input) f.show(); });
      return;
    }
    propsSig = sig;
    propsFields = [];
    propsBody.textContent = "";
    propsHead.classList.remove("react");
    if (multi.length) {
      propsHead.textContent = multi.length + " selected";
      alignSection(multi.length);
      pEmpty("Drag, resize, nudge or delete them together. \u2318G groups them. Select one object to edit its properties.");
      return;
    }
    if (!el) {
      propsHead.textContent = "Design";
      pageSection();
      return;
    }
    componentSection(el);
    if (node === null) layerPropSection(el);
    // aligning in the frame and constraints go inside the Layout section (geomSection picks them up)
    layoutExtras = null;
    if (node === null && containerOf(el)) {
      if (isFlexFrame(containerOf(el))) { layoutExtras = { cons: document.createElement("div") }; flexChildSection(el, layoutExtras.cons); }
      else { layoutExtras = { align: document.createElement("div") }; alignSection(1, layoutExtras.align); }
    }
    if (node === null && followsConstraints(el)) { layoutExtras = layoutExtras || {}; layoutExtras.cons = layoutExtras.cons || document.createElement("div"); constraintsSection(el, layoutExtras.cons); }
    if (node !== null) {
      var n = el._byId[node];
      propsHead.textContent = NODE_NAMES[n.t] || "Element";
      nodeSections(el, n);
      geomSection(el, node, n.t === "img" || n.t === "svg");
      return;
    }
    if (k === "board") {
      propsHead.textContent = "Code layer";
      propsHead.classList.add("react");
      var s2 = pSec("Code layer");
      var cb = document.createElement("button");
      cb.type = "button"; cb.className = "pbtn"; cb.textContent = "Copy to editable frame";
      cb.disabled = !canWrite;
      cb.addEventListener("click", function () { var bb = el.querySelector(".board-copy"); if (bb) copyBoard(el, bb); });
      pRow(s2).appendChild(cb);
      geomSection(el, null, false);
      return;
    }
    if (k === "frame") {
      if (el._loose) {
        var root = el._nodes && el._nodes.find(function (m) { return m.p === -1; });
        propsHead.textContent = root ? NODE_NAMES[root.t] || "Element" : "Element";
        if (root) nodeSections(el, root);
        geomSection(el, null, root && (root.t === "img" || root.t === "svg"));
        return;
      }
      geomSection(el, null, false);   // an old copy waiting to be converted
      return;
    }
    if (k === "container") {
      propsHead.textContent = isSet(el) ? "Component set" : isMain(el) ? (setOfMain(el._id) ? "Variant" : "Component") : isInstanceData(el._data) ? "Instance" : "Frame";
      var ca = pSec("Appearance");
      var cr = pRow(ca);
      numField(cr, "Radius", function () { return radiusOf(el, 0); }, function (v) { commitLook(el, { radius: v, style: styleWithout(el._data, RADIUS_KEYS) }); }, { min: 0, max: 2000, name: "Corner radius", placeholder: "Mixed" });
      flexSection(el, geomSection(el, null, false));
      fillSection(el, "#ffffff");
      strokeSection(el);
      effectsSection(el);
      return;
    }
    if (k === "rect" || k === "ellipse") {
      propsHead.textContent = k === "rect" ? "Rectangle" : "Ellipse";
      var ra = pSec("Appearance");
      var rr = pRow(ra);
      if (k === "rect") numField(rr, "Radius", function () { return radiusOf(el, 2); }, function (v) { commitLook(el, { radius: v, style: styleWithout(el._data, RADIUS_KEYS) }); }, { min: 0, max: 2000, name: "Corner radius", placeholder: "Mixed" });
      numField(rr, "Opacity", function () { return typeof el._data.opacity === "number" ? Math.round(el._data.opacity * 100) : 100; }, function (v) { commitLook(el, { opacity: v >= 100 ? 1 : v / 100 }); }, { min: 0, max: 100, name: "Opacity (%)" });
      fillSection(el, "#d9d9d9");
      strokeSection(el);
      effectsSection(el);
      geomSection(el, null, k === "ellipse" && false);
      return;
    }
    if (k === "line") {
      propsHead.textContent = el._data.arrow ? "Arrow" : "Line";
      var la = pSec("Appearance");
      colorField(la, "Color", function () { return HEX.test(el._data.color || "") ? el._data.color : ""; }, function (v) { commitLook(el, { color: v }); }, { placeholder: "Default", fallback: "#1b1b1b" });
      var lr = pRow(la);
      numField(lr, "Width", function () { return typeof el._data.width === "number" ? el._data.width : 2; }, function (v) { el._data.width = v; setPathD(el, el._d); commitLook(el, { width: v }); }, { min: 0.5, max: 200, step: 0.5, name: "Line width" });
      toggleBtn(lr, "Arrow", function () { return el._data.arrow; }, function (v) { el._data.arrow = v; setPathD(el, el._d); commitLook(el, { arrow: v || null }); propsSig = ""; scheduleProps(); scheduleLayers(); });
      toggleBtn(lr, "Dashed", function () { return el._data.dash; }, function (v) { commitLook(el, { dash: v || null }); });
      geomSection(el, null, false);
      return;
    }
    if (k === "path") {
      propsHead.textContent = el._data.pen ? "Vector" : "Stroke";
      var pa = pSec("Appearance");
      colorField(pa, "Color", function () { return HEX.test(el._data.color || "") ? el._data.color : ""; }, function (v) { commitLook(el, { color: v }); }, { placeholder: "Default", fallback: "#1b1b1b" });
      numField(pRow(pa), "Width", function () { return typeof el._data.width === "number" ? el._data.width : 3; }, function (v) { commitLook(el, { width: v }); }, { min: 0.5, max: 200, step: 0.5, name: "Stroke width" });
      colorField(pa, "Fill", function () { return HEX.test(el._data.fill || "") ? el._data.fill : ""; }, function (v) { commitLook(el, { fill: HEX.test(v || "") ? v : null }); }, { placeholder: "None", fallback: "#d9d9d9" });
      geomSection(el, null, false);
      return;
    }
    if (k === "image") {
      propsHead.textContent = "Image";
      numField(pRow(pSec("Appearance")), "Opacity", function () { return typeof el._data.opacity === "number" ? Math.round(el._data.opacity * 100) : 100; }, function (v) { commitLook(el, { opacity: v >= 100 ? 1 : v / 100 }); }, { min: 0, max: 100, name: "Opacity (%)" });
      effectsSection(el);
      geomSection(el, null, true);
      return;
    }
    propsHead.textContent = "Object";
  }
  (function () {
    var saved = null;
    try { saved = localStorage.getItem(LAYERS_KEY); } catch (e) {}
    setLayersOpen(saved === null ? window.innerWidth > 720 : saved === "1", true);
  })();

  // ---------- live load ----------
  // Snapshots can arrive many times a second while a big change saves; draw only the latest, once a frame.
  var nextSnap = null;
  function queueRender(snap) {
    var first = !nextSnap;
    nextSnap = snap;
    if (!first) return;
    var run = function () { if (!nextSnap) return; var s = nextSnap; nextSnap = null; render(s); };
    requestAnimationFrame(run);
    setTimeout(run, 120);   // background tabs pause animation frames
  }
  function sameData(a, b) {
    if (!a || !b) return false;
    try { return JSON.stringify(a) === JSON.stringify(b) || JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b)); } catch (e) { return false; }
  }
  function sortKeys(v) {
    if (Array.isArray(v)) return v.map(sortKeys);
    if (v && typeof v === "object") { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = sortKeys(v[k]); }); return o; }
    return v;
  }
  function render(snap) {
    lastSnap = snap;
    if (pagesCol && !pagesReady) return;   // wait to learn the pages before drawing any
    migrateOldCopies(snap);
    var seen = new Set(), listed = new Set();
    snap.docs.forEach(function (doc) {
      if (!doc.exists) return;
      listed.add(doc.id);
      if (gone.has(doc.id)) return;   // deleted here; the database just hasn't caught up
      var data = doc.data();
      if (!data || KINDS.indexOf(data.kind) === -1) return;
      listedOnce.add(doc.id);
      born.delete(doc.id);
      if (pageOfData(data) !== currentPage) return;   // on another page
      seen.add(doc.id);
      var el = els.get(doc.id);
      var isNew = !el;
      if (isNew) { el = makeEl(data); track(doc.id, el); }
      else if (!(moving && (moving.id === doc.id || (moving.skip && moving.skip.has(doc.id)))) && !inflight.get(doc.id) && !sameData(committed.get(doc.id), data)) { applyData(el, data); }   // don't fight a drag or our own unsaved writes; skip what's already drawn
      committed.set(doc.id, data);
      if (isNew || !nodeOf(el).parentNode) boardsLayer.appendChild(nodeOf(el));   // reorderAll puts it in its frame and order
    });
    var pending = snap.metadata && snap.metadata.hasPendingWrites;
    gone.forEach(function (id) { if (!listed.has(id)) gone.delete(id); });
    els.forEach(function (el, id) {
      if (!el._virtual && !seen.has(id) && !pending && !uploadingIds.has(id) && !born.has(id)) { nodeOf(el).remove(); els.delete(id); committed.delete(id); }
    });
    reorderAll();
    scheduleInstances();
    if (draft) boardsLayer.appendChild(nodeOf(draft.el));
    updateSelection();
    scheduleLayers();
    if (fitOnRender) { fitOnRender = false; if (els.size) requestAnimationFrame(function () { if (!(self.HYSPACE_START_VIEW === "width" && fitWidthAtTop())) fitAll(); }); }
    loaded = true;
    updateCount();
    if (statusEl.dataset.state !== "error" || !pending) {
      if (pending) setStatus("saving", "Saving…");
      else if (snap.truncated) setStatus("error", "Canvas is over " + MAX_SHAPES + " objects: some aren't shown");
      else setStatus("saved", "Saved");
    }
  }

  // ---------- comments pinned to canvas positions ----------
  var comments = null;     // customAnchors controller
  var commentMode = false;
  var threadList = [];
  var composerAt = null;   // world point of a composer this page opened
  var placedQueued = false;

  function anchorName(w) { return "canvas" + (currentPage === DEFAULT_PAGE ? "" : "~" + currentPage) + "@" + Math.round(w.x) + "," + Math.round(w.y); }
  function parseAnchor(a) {
    var m = /^canvas(?:~([A-Za-z0-9_-]{1,64}))?@(-?\d+),(-?\d+)$/.exec(a || "");
    return m ? { x: Number(m[2]), y: Number(m[3]), page: pageResolve(m[1] || DEFAULT_PAGE) } : null;
  }
  function schedulePlaced() {
    if (!comments || placedQueued) return;
    placedQueued = true;
    requestAnimationFrame(function () { placedQueued = false; reportPlaced(); });
  }
  function reportPlaced() {
    if (!comments) return;
    var map = {};
    threadList.forEach(function (t) {
      var w = parseAnchor(t.anchor);
      if (!w) return;                       // not ours: leave it in the shell's list
      var d = worldToDoc(w);
      map[t.id] = w.page === currentPage && insideSurface(d) ? d : null;
    });
    if (composerAt) {
      var cd = worldToDoc(composerAt);
      map.composer = insideSurface(cd) ? cd : null;
    }
    try { comments.placed(map); } catch (e) {}
  }
  function startComment(clientX, clientY) {
    if (!comments) return;
    var w = toWorld(clientX, clientY);
    w = { x: Math.round(w.x), y: Math.round(w.y) };
    composerAt = w;
    comments.compose(anchorName(w), worldToDoc(w)).then(function (res) {
      if (!res || !res.opened) composerAt = null;
      schedulePlaced();
    }).catch(function (err) {
      composerAt = null;
      if (err && (err.code === "unavailable" || err.code === "not_granted")) {
        commentBtn.hidden = true;
        if (tool === "comment") setTool(canWrite ? "rect" : "hand");
      }
    });
  }

  async function connectComments() {
    try {
      var api = await window.claude.use("comments");
      if (!api || typeof api.customAnchors !== "function") return;
      comments = await api.customAnchors({
        mode: function (on) {
          commentMode = on;
          if (!on) { threadList = []; composerAt = null; if (tool === "comment") setTool(canWrite ? "rect" : "hand"); }
          updateCursor();
          schedulePlaced();
        },
        threads: function (list) { threadList = list || []; reportPlaced(); },
        reveal: function (id) {
          var t = threadList.find(function (x) { return x.id === id; });
          var w = t && parseAnchor(t.anchor);
          if (w) { if (w.page !== currentPage) switchPage(w.page); centerOn(w); }
        },
        composing: function (open) { if (!open) { composerAt = null; schedulePlaced(); } },
        move: function (id, at) {
          var w = docToWorld(at);
          w = { x: Math.round(w.x), y: Math.round(w.y) };
          return { anchor: anchorName(w), at: worldToDoc(w) };
        }
      });
      commentBtn.hidden = false;
      reportPlaced();
    } catch (e) {
      comments = null;
    }
  }

  // ---------- the published snapshot, for visitors without the database ----------
  // { v: 1, at: ms, pages: { id: pageDoc }, shapes: [{ id, data }] }: drawn read-only, nothing saved
  var snapshotMode = false;   // drawing the published snapshot (signed out): editable, never saved
  var SNAPSHOT_RAW = (function () { var t = document.getElementById("hyspace-snapshot"); return t ? t.textContent.trim() : "null"; })();
  function showSnapshot() {
    var snap = null;
    try { snap = JSON.parse(SNAPSHOT_RAW); } catch (e) { snap = null; }
    if (!snap || snap.v !== 1 || !Array.isArray(snap.shapes)) return false;
    var next = new Map();
    if (snap.pages && typeof snap.pages === "object") Object.keys(snap.pages).forEach(function (id) { var d = snap.pages[id]; if (d && typeof d === "object") next.set(id, d); });
    pageDocs = next;
    rebuildPageList();
    pagesReady = true;
    if (!pageById(currentPage)) currentPage = pageList[0].id;
    applyPageColor();
    fitOnRender = true;   // always open on the whole canvas
    snapshotMode = true;   // tools stay on: edits live only in this tab (nothing can be saved without the database)
    document.body.classList.add("snapshot-view");
    var docs = snap.shapes.filter(function (s) { return s && typeof s.id === "string" && s.data && typeof s.data === "object"; })
      .map(function (s) { return { id: s.id, exists: true, data: function () { return s.data; } }; });
    render({ docs: docs, metadata: { hasPendingWrites: false } });
    setStatus("local", "Your edits won't be saved. Sign in to make your own copy.");
    return true;
  }

  // ---------- duplicates start blank ----------
  // A canvas can ask that copies of it (claude.ai's Duplicate copies the database too) start empty:
  // its database holds meta/canvas = { home: "<its artifact id>", blankCopies: true }. Opened in
  // another artifact by someone who can edit, the copied layers and pages are deleted before the
  // canvas is drawn, and the copy becomes its own home, so this happens once.
  function ownArtifactId() {
    var m = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\./i.exec(location.hostname || "");
    return m ? m[1].toLowerCase() : null;
  }
  async function blankIfCopy(db) {
    var me = ownArtifactId();
    if (!me) return;
    var metaRef = db.collection("meta").doc("canvas");
    var meta = await metaRef.get();
    var v = meta && meta.exists ? meta.data() : null;
    if (!v || typeof v.home !== "string" || v.home.toLowerCase() === me) return;
    if (!v.blankCopies) { await metaRef.set({ home: me }); return; }
    var user = await window.claude.use("user");
    if (user && (await user.can("data.write")) === false) return;   // a viewer of the copy: leave it for its editors
    setStatus("saving", "Starting your copy blank…");
    emptyText.textContent = "Starting your copy blank…";
    for (var round = 0, more = true; more && round < 50; round++) {
      var batch = []; more = false;
      for (var c of ["shapes", "pages"]) {
        var snap = await db.collection(c).limit(500).get();
        if (snap.docs.length >= 500) more = true;
        snap.docs.forEach(function (d) { batch.push(db.collection(c).doc(d.id)); });
      }
      for (var i = 0; i < batch.length; i += 12) await Promise.all(batch.slice(i, i + 12).map(function (r) { return r.delete(); }));
    }
    await metaRef.set({ home: me });
    try { localStorage.removeItem(PAGE_KEY); } catch (e) {}
    currentPage = DEFAULT_PAGE;
  }

  // ---------- connect data, access and comments ----------
  (async function connect() {
    var hasClaude = window.claude && typeof window.claude.use === "function";
    var db = null;
    try { db = hasClaude ? await window.claude.use("db") : await null; } catch (e) { db = null; }   // always wait a tick: the rest of the script defines state this needs
    if (!db) {
      var snapUsed = showSnapshot();
      if (!pageById(currentPage)) currentPage = pageList[0].id;
      renderPages();
      loaded = true;
      if (!snapUsed) setStatus("idle", "Not saving here");
      updateCount();
    } else {
      try { await blankIfCopy(db); } catch (e) { console.warn("Hyspace: couldn't start this copy blank", e); }
      watchPages(db);
      shapes = db.collection("shapes");
      // One query returns at most WINDOW documents: watch the oldest and the newest and merge them,
      // which is everything while the canvas holds MAX_SHAPES or fewer
      var windows = [null, null];
      var mergeWindows = function () {
        if (!windows[0] || !windows[1]) return;
        var byId = new Map();
        windows.forEach(function (w) { w.docs.forEach(function (d) { byId.set(d.id, d); }); });
        queueRender({
          docs: Array.from(byId.values()),
          metadata: { hasPendingWrites: windows.some(function (w) { return w.metadata && w.metadata.hasPendingWrites; }) },
          truncated: windows[0].docs.length >= WINDOW && windows[1].docs.length >= WINDOW && byId.size >= MAX_SHAPES
        });
      };
      var windowError = function (err) {
        loaded = true;
        setStatus("error", describe(err));
        updateCount();
      };
      shapes.orderBy("createdAt", "desc").limit(WINDOW).onSnapshot(function (snap) { windows[1] = snap; mergeWindows(); }, windowError);
      shapes.orderBy("createdAt").limit(WINDOW).onSnapshot(function (snap) { windows[0] = snap; mergeWindows(); }, function (err) {
        loaded = true;
        setStatus("error", describe(err));
        updateCount();
      });
      // Viewers who can read but not save get view-only tools.
      // null means the platform didn't say: keep drawing on and let a refused save decide.
      try {
        var user = await window.claude.use("user");
        var w = user ? await user.can("data.write") : null;
        if (w === false) setViewOnly();
      } catch (e) {}
      canMigrate = true;
      migrateOldCopies(lastSnap);
      // Image uploads: granted only to people who can edit; null hides dropping.
      try { assets = await window.claude.use("assets"); } catch (e) { assets = null; }
      retryBrokenImages();
      updateCount();
    }
    if (hasClaude) { connectComments(); connectRoom(); }
  })();

  // ---------- live presence: other people's cursors ----------
  var room = null, userApi = null;
  var cursorsLayer = document.getElementById("cursors");
  var hereEl = document.getElementById("here");
  var peerEls = new Map();      // peer label -> cursor element
  var names = {};               // user id -> display name (as this viewer sees them)
  var lastPeers = [];
  var peersQueued = false;
  var COLORS = ["#C2410C", "#2563EB", "#0F766E", "#9333EA", "#B45309", "#DB2777", "#4D7C0F", "#0369A1"];
  var TOOL_NAMES = { rect: "Rectangle", pencil: "Pencil", pen: "Pen", board: "Code layer", hand: "Hand", comment: "Comment" };
  function colorFor(peer) {
    var h = 0;
    for (var i = 0; i < peer.length; i++) h = (h * 31 + peer.charCodeAt(i)) >>> 0;
    return COLORS[h % COLORS.length];
  }
  function sharePresence(patch) {
    if (!room) return;
    room.presence(patch).catch(function () {});
  }
  function peerId(p) {
    if (p.by) return p.by;
    var uid = p.presence && p.presence.uid;
    return typeof uid === "string" && uid.length < 200 ? uid : null;
  }
  function schedulePeers() {
    if (!room || peersQueued) return;
    peersQueued = true;
    requestAnimationFrame(function () { peersQueued = false; renderPeers(lastPeers); });
  }
  function makeCursor() {
    var el = document.createElement("div");
    el.className = "cur";
    var svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    var arrow = document.createElementNS(SVG, "path");   // the select tool's arrow
    arrow.setAttribute("d", "M6.48 5.18L18.21 10.47Q21.55 11.96 18.09 13L14.64 14.04Q13.26 14.38 13.04 15.64L12 19.09Q10.96 22.55 9.47 19.21L4.18 7.48Q2.69 3.69 6.48 5.18Z");
    arrow.setAttribute("stroke", "#FFFFFF");
    arrow.setAttribute("stroke-width", "2.6");
    arrow.setAttribute("stroke-linejoin", "round");
    arrow.setAttribute("paint-order", "stroke");
    svg.appendChild(arrow);
    var tag = document.createElement("div");
    tag.className = "cur-tag";
    el.appendChild(svg);
    el.appendChild(tag);
    cursorsLayer.appendChild(el);
    return el;
  }
  function renderPeers(peers) {
    lastPeers = peers || [];
    // Everyone except this tab: other people, and your own other tabs (shown as "You").
    var others = lastPeers.filter(function (p) { return !p.sameTab && p.kind === "viewer"; });
    function displayName(p) {
      if (p.isMe) return "You";
      var id = peerId(p);
      return (id && names[id]) || "Someone";
    }
    var now = Date.now(), live = new Set();
    others.forEach(function (p) {
      var c = p.presence && p.presence.cursor;
      if (pageResolve(p.presence && p.presence.page) !== currentPage) return;   // looking at another page
      if (!c || typeof c.x !== "number" || typeof c.y !== "number" || !isFinite(c.x) || !isFinite(c.y)) return;
      live.add(p.peer);
      var el = peerEls.get(p.peer);
      if (!el) { el = makeCursor(); peerEls.set(p.peer, el); }
      var color = colorFor(p.peer);
      el.querySelector("path").setAttribute("fill", color);
      var tag = el.querySelector(".cur-tag");
      tag.style.background = color;
      var t = TOOL_NAMES[p.presence.tool];
      tag.textContent = displayName(p);
      if (t) { var small = document.createElement("small"); small.textContent = t; tag.appendChild(small); }
      el.style.transform = "translate(" + (cam.x + c.x * cam.s) + "px, " + (cam.y + c.y * cam.s) + "px)";
      el.classList.toggle("idle", now - p.updatedAt > 30000);
    });
    peerEls.forEach(function (el, key) { if (!live.has(key)) { el.remove(); peerEls.delete(key); } });

    var count = others.length;
    hereEl.hidden = count === 0;
    hereEl.textContent = "";
    others.slice(0, 4).forEach(function (p) {
      var dot = document.createElement("i");
      dot.style.background = colorFor(p.peer);
      hereEl.appendChild(dot);
    });
    var people = others.filter(function (p) { return !p.isMe; }).length;
    var tabs = count - people;
    var parts = [];
    if (people) parts.push(people === 1 ? "1 other here" : people + " others here");
    if (tabs) parts.push(tabs === 1 ? "1 other tab of yours" : tabs + " other tabs of yours");
    hereEl.appendChild(document.createTextNode(parts.join(", ")));
    hereEl.title = others.map(displayName).join(", ");

    var missing = others.filter(function (p) { return !p.isMe; }).map(peerId).filter(function (id) { return id && !(id in names); });
    if (missing.length && userApi) {
      missing.forEach(function (id) { names[id] = ""; });   // ask once per id
      userApi.profiles(missing).then(function (ps) {
        missing.forEach(function (id) { names[id] = (ps && ps[id] && ps[id].name) || ""; });
        schedulePeers();
      }).catch(function () {});
    }
  }
  async function connectRoom() {
    try {
      room = await window.claude.use("room");
      if (!room) return;
      try { userApi = await window.claude.use("user"); } catch (e) { userApi = null; }
      var myId = userApi ? await userApi.id() : null;
      sharePresence({ uid: myId, tool: tool, page: currentPage });
      room.onPeers(function (change) { renderPeers(change.peers); }, function () {
        peerEls.forEach(function (el) { el.remove(); });
        peerEls.clear();
        hereEl.hidden = true;
      });
      setInterval(schedulePeers, 5000);   // keeps idle fading current
    } catch (e) {
      room = null;
    }
  }
  surface.addEventListener("pointermove", function (e) {
    if (!room) return;
    var w = toWorld(e.clientX, e.clientY);
    sharePresence({ cursor: { x: Math.round(w.x), y: Math.round(w.y) } });
  });
  surface.addEventListener("pointerleave", function () { sharePresence({ cursor: null }); });
  surface.addEventListener("pointermove", updateHover);
  surface.addEventListener("pointerleave", function () { setHover(null); if (!spacing) paintSpacing(null); });

  // ---------- pen: click for corner points, drag for curves; click the first point to close ----------
  // Points are { x, y, i, o }: i and o are the curve handles into and out of the point (canvas
  // coordinates) or null for a corner. The result is an ordinary path (data.d with L, C and Z), so
  // moving, the Stroke panel, layers and undo treat it like any other; a closed one can be filled.
  var PEN_WIDTH = 2, PEN_CLOSE_PX = 8;
  var pen = null;   // { pts, closed, drag: { i, closing }, hover, ui: { svg, path, next, marks } }
  function penPt(p) { return r1(p.x) + " " + r1(p.y); }
  function penSeg(a, b) { return a.o || b.i ? " C" + penPt(a.o || a) + " " + penPt(b.i || b) + " " + penPt(b) : " L" + penPt(b); }
  function penD(pts, closed) {
    if (!pts.length) return "";
    var d = "M" + penPt(pts[0]);
    for (var k = 1; k < pts.length; k++) d += penSeg(pts[k - 1], pts[k]);
    if (closed && pts.length > 2) d += penSeg(pts[pts.length - 1], pts[0]) + " Z";
    return d;
  }
  // Shift keeps the new point at 45-degree steps from the last one
  function penConstrain(w, e) {
    if (!pen || !e.shiftKey || !pen.pts.length) return w;
    var a = pen.pts[pen.pts.length - 1], dx = w.x - a.x, dy = w.y - a.y, len = Math.hypot(dx, dy);
    var ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
    return { x: a.x + Math.cos(ang) * len, y: a.y + Math.sin(ang) * len };
  }
  function penNearFirst(w) {
    if (!pen || pen.pts.length < 3) return false;
    var f = pen.pts[0];
    return Math.hypot(w.x - f.x, w.y - f.y) * cam.s <= PEN_CLOSE_PX;
  }
  function penUi() {
    var svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "pathwrap pen-ui");
    var path = document.createElementNS(SVG, "path"); path.setAttribute("class", "pen-path");
    var next = document.createElementNS(SVG, "path"); next.setAttribute("class", "pen-next");
    var marks = document.createElementNS(SVG, "g");
    svg.appendChild(path); svg.appendChild(next); svg.appendChild(marks);
    boardsLayer.appendChild(svg);
    return { svg: svg, path: path, next: next, marks: marks };
  }
  function penRender() {
    if (!pen) return;
    var u = pen.ui, pts = pen.pts, inv = 1 / cam.s;
    u.path.setAttribute("d", penD(pts, pen.closed));
    u.path.style.strokeWidth = String(PEN_WIDTH);
    var last = pts[pts.length - 1];
    u.next.setAttribute("d", !pen.drag && pen.hover && last ? "M" + penPt(last) + penSeg(last, { x: pen.hover.x, y: pen.hover.y }) : "");
    u.marks.textContent = "";
    function add(tag, attrs, cls) { var n = document.createElementNS(SVG, tag); Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); }); if (cls) n.setAttribute("class", cls); u.marks.appendChild(n); }
    // handles of the last point (the one being shaped) and of the first when it's being closed onto
    [pts.length - 1, pen.closed ? 0 : -1].forEach(function (k) {
      var a = pts[k]; if (!a) return;
      [a.i, a.o].forEach(function (h) { if (!h) return; add("line", { x1: a.x, y1: a.y, x2: h.x, y2: h.y }, "pen-handle"); add("circle", { cx: h.x, cy: h.y, r: 3 * inv }, "pen-knob"); });
    });
    var hot = pen.hover && penNearFirst(pen.hover);
    pts.forEach(function (a, k) { add("rect", { x: a.x - 3.5 * inv, y: a.y - 3.5 * inv, width: 7 * inv, height: 7 * inv }, "pen-pt" + (k === 0 ? " first" + (hot ? " hot" : "") : "")); });
  }
  function penDown(e) {
    e.preventDefault();
    var w = toWorld(e.clientX, e.clientY);
    if (!pen) { pen = { pts: [], closed: false, drag: null, hover: null, ui: penUi() }; select(null); }
    if (penNearFirst(w)) { pen.closed = true; pen.drag = { i: 0, closing: true }; penRender(); return; }
    // a press back on the last point drags a new outgoing handle for it (its incoming one stays)
    var last = pen.pts[pen.pts.length - 1];
    if (last && Math.hypot(w.x - last.x, w.y - last.y) * cam.s <= PEN_CLOSE_PX) { last.o = null; pen.drag = { i: pen.pts.length - 1, outOnly: true }; penRender(); return; }
    w = penConstrain(w, e);
    pen.pts.push({ x: r1(w.x), y: r1(w.y), i: null, o: null });
    pen.drag = { i: pen.pts.length - 1 };
    penRender();
  }
  function penMove(e) {
    if (!pen || tool !== "pen") return;
    var w = toWorld(e.clientX, e.clientY);
    if (pen.drag && (e.buttons & 1)) {
      // dragging shapes the point's curve: the handle follows the pointer, the other mirrors it
      var a = pen.pts[pen.drag.i];
      if (Math.hypot(w.x - a.x, w.y - a.y) * cam.s > 2) {
        var o = { x: r1(w.x), y: r1(w.y) }, mi = { x: r1(2 * a.x - w.x), y: r1(2 * a.y - w.y) };
        // Alt (or a press back on the last point) shapes the outgoing handle alone: a cusp
        if (pen.drag.closing) { a.i = mi; if (!a.o) a.o = o; }
        else if (pen.drag.outOnly || e.altKey) a.o = o;
        else { a.o = o; a.i = pen.pts.length > 1 ? mi : null; }
      }
    } else pen.hover = penConstrain(w, e);
    penRender();
  }
  function penUp() {
    if (!pen || !pen.drag) return;
    var closing = pen.drag.closing;
    pen.drag = null;
    if (closing) penFinish(); else penRender();
  }
  function penKeys(e) {
    if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); penFinish(); return true; }
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
      pen.pts.pop(); pen.closed = false;
      if (!pen.pts.length) penCancel(); else penRender();
      return true;
    }
    return false;
  }
  function penCancel() { if (pen) { pen.ui.svg.remove(); pen = null; } }
  function penFinish() {
    if (!pen) return;
    var pts = pen.pts, closed = pen.closed && pts.length > 2;
    penCancel();
    if (pts.length < 2) return;
    var data = { kind: "path", pen: true, d: penD(pts, closed), width: PEN_WIDTH, createdAt: Date.now() };
    if (closed) data.closed = true;
    var el = makeEl(data);
    boardsLayer.appendChild(nodeOf(el));
    // drawn inside a frame: it belongs to that frame
    var nb = boxOf(el), host = nb && containerAt(nb.x + nb.w / 2, nb.y + nb.h / 2);
    if (host) { data.parent = host._id; el._data = Object.assign({}, data); }
    var id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    track(id, el);
    reorderAll();
    updateCount();
    if (shapes) save(id, data, 0); else recordChange(id, JSON.parse(JSON.stringify(data)));
    setTool("select");
    select(id);
  }
  // ---------- editing a vector's points (double-click it, or Enter) ----------
  // Drag a point to move it with its handles; drag a handle to reshape the curve (the opposite handle
  // mirrors it; hold Alt to move one alone). Double-click a point to turn a corner into a curve or a
  // curve into a corner. Backspace deletes the selected point. Click away, Enter or Esc to finish.
  // Points live in the path's own coordinates; on the canvas they sit at that plus its offset (dx, dy).
  function isVector(el) { return !!(el && kindOf(el) === "path" && el._data && el._data.pen); }
  // Read points back from a pen path (M, L, C and Z, as penD writes them)
  function vectorPoints(d) {
    var nums = function (str) { return (str.match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number); };
    var cmds = String(d || "").match(/[MLCZ][^MLCZ]*/g) || [], pts = [], closed = false;
    cmds.forEach(function (c) {
      var t = c[0], n = nums(c.slice(1));
      if (t === "M" && n.length >= 2) pts.push({ x: n[0], y: n[1], i: null, o: null });
      else if (t === "L" && n.length >= 2) pts.push({ x: n[0], y: n[1], i: null, o: null });
      else if (t === "C" && n.length >= 6 && pts.length) {
        pts[pts.length - 1].o = { x: n[0], y: n[1] };
        pts.push({ x: n[4], y: n[5], i: { x: n[2], y: n[3] }, o: null });
      } else if (t === "Z") closed = true;
    });
    // a closed path ends back on its first point: fold that last copy into it
    if (closed && pts.length > 2) {
      var f = pts[0], l = pts[pts.length - 1];
      if (Math.abs(f.x - l.x) < 0.05 && Math.abs(f.y - l.y) < 0.05) { f.i = l.i; pts.pop(); }
    }
    return { pts: pts, closed: closed };
  }
  var vedit = null;   // { el, pts, closed, sel, drag: { kind: "pt"|"in"|"out", i, sx, sy, orig }, ui }
  function vectorEdit(el) {
    if (!isVector(el) || !canWrite) return;
    var v = vectorPoints(el._d || el._data.d);
    if (v.pts.length < 2) return;
    select(null);
    vedit = { el: el, pts: v.pts, closed: v.closed, sel: -1, drag: null, ui: penUi() };
    vedit.ui.svg.classList.add("vedit");
    hintEl.textContent = "Editing points: drag points or handles (Alt moves one handle). Double-click a point for corner or curve; Backspace deletes it; Enter or Esc to finish";
    veditRender();
  }
  function vectorEditEnd() {
    if (!vedit) return;
    var el = vedit.el;
    vedit.ui.svg.remove(); vedit = null;
    hintEl.textContent = HINTS[tool];
    if (els.get(el._id) === el) select(el._id);
  }
  function veditOff() { var el = vedit.el; return { x: el._dx || 0, y: el._dy || 0 }; }
  function veditRender() {
    if (!vedit) return;
    var u = vedit.ui, o = veditOff(), inv = 1 / cam.s, pts = vedit.pts;
    u.svg.style.transform = "translate(" + o.x + "px," + o.y + "px)";
    u.path.setAttribute("d", penD(pts, vedit.closed));
    u.path.setAttribute("class", "pen-next");   // the outline, thin and blue
    u.next.setAttribute("d", "");
    u.marks.textContent = "";
    function add(tag, attrs, cls) { var n = document.createElementNS(SVG, tag); Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); }); n.setAttribute("class", cls); u.marks.appendChild(n); }
    // handles of the selected point and its neighbours, as Figma shows them
    var show = {};
    if (vedit.sel >= 0) [vedit.sel - 1, vedit.sel, vedit.sel + 1].forEach(function (k) { if (vedit.closed) k = (k + pts.length) % pts.length; if (k >= 0 && k < pts.length) show[k] = true; });
    pts.forEach(function (a, k) {
      if (!show[k]) return;
      [a.i, a.o].forEach(function (h) { if (!h) return; add("line", { x1: a.x, y1: a.y, x2: h.x, y2: h.y }, "pen-handle"); add("circle", { cx: h.x, cy: h.y, r: 3.5 * inv }, "pen-knob"); });
    });
    pts.forEach(function (a, k) { add("rect", { x: a.x - 3.5 * inv, y: a.y - 3.5 * inv, width: 7 * inv, height: 7 * inv }, "pen-pt" + (k === vedit.sel ? " sel" : "")); });
  }
  // What's under the pointer: a handle of a shown point first, then a point
  function veditHit(cx, cy) {
    var w = toWorld(cx, cy), o = veditOff(), x = w.x - o.x, y = w.y - o.y, tol = 7 / cam.s, pts = vedit.pts;
    var near = function (p) { return p && Math.hypot(p.x - x, p.y - y) <= tol; };
    if (vedit.sel >= 0) {
      var cand = [vedit.sel - 1, vedit.sel, vedit.sel + 1].map(function (k) { return vedit.closed ? (k + pts.length) % pts.length : k; });
      for (var c = 0; c < cand.length; c++) {
        var a = pts[cand[c]]; if (!a) continue;
        if (near(a.i)) return { kind: "in", i: cand[c] };
        if (near(a.o)) return { kind: "out", i: cand[c] };
      }
    }
    for (var k = pts.length - 1; k >= 0; k--) if (near(pts[k])) return { kind: "pt", i: k };
    return null;
  }
  function veditDown(e) {
    var hit = veditHit(e.clientX, e.clientY);
    if (!hit) {
      // on the vector itself: stay, just drop the point selection; anywhere else: finish
      var id = hitTest(e.clientX, e.clientY);
      if (id === vedit.el._id) { vedit.sel = -1; veditRender(); e.preventDefault(); return true; }
      vectorEditEnd();
      return false;   // the press goes on to select or draw as usual
    }
    e.preventDefault();
    if (hit.kind === "pt") vedit.sel = hit.i;
    var a = vedit.pts[hit.i];
    vedit.drag = { kind: hit.kind, i: hit.i, sx: e.clientX, sy: e.clientY, moved: false, orig: JSON.parse(JSON.stringify(a)) };
    veditRender();
    return true;
  }
  function veditMove(e) {
    if (!vedit || !vedit.drag || !(e.buttons & 1)) return;
    var d = vedit.drag, a = vedit.pts[d.i], g = d.orig;
    var dx = (e.clientX - d.sx) / cam.s, dy = (e.clientY - d.sy) / cam.s;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 2) return;
    d.moved = true;
    var mv = function (p) { return p ? { x: r1(p.x + dx), y: r1(p.y + dy) } : null; };
    if (d.kind === "pt") { a.x = r1(g.x + dx); a.y = r1(g.y + dy); a.i = mv(g.i); a.o = mv(g.o); }
    else {
      var h = { x: r1(g[d.kind === "in" ? "i" : "o"].x + dx), y: r1(g[d.kind === "in" ? "i" : "o"].y + dy) };
      var other = d.kind === "in" ? "o" : "i";
      a[d.kind === "in" ? "i" : "o"] = h;
      if (!e.altKey && g[other]) a[other] = { x: r1(2 * a.x - h.x), y: r1(2 * a.y - h.y) };   // mirrored, as a smooth point
      else if (g[other]) a[other] = g[other];
    }
    veditApply(false);
  }
  function veditUp() {
    if (!vedit || !vedit.drag) return;
    var moved = vedit.drag.moved;
    vedit.drag = null;
    if (moved) veditApply(true);
  }
  // Show the edited shape; on commit, save it (one undo step)
  function veditApply(commit) {
    var el = vedit.el, d = penD(vedit.pts, vedit.closed);
    setPathD(el, d);
    el._data.d = d;
    veditRender();
    if (commit) { saveMove(el._id, { d: d }, 0); scheduleLayers(); }
  }
  function veditDouble(e) {
    var hit = veditHit(e.clientX, e.clientY);
    if (!hit || hit.kind !== "pt") return;
    var pts = vedit.pts, k = hit.i, a = pts[k];
    if (a.i || a.o) { a.i = null; a.o = null; }   // a curve becomes a corner
    else {
      // a corner becomes a curve: handles along the line between its neighbours, a third of the way to each
      var n = pts.length, pv = pts[vedit.closed ? (k - 1 + n) % n : Math.max(0, k - 1)], nx = pts[vedit.closed ? (k + 1) % n : Math.min(n - 1, k + 1)];
      var tx = nx.x - pv.x, ty = nx.y - pv.y, tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      var li = Math.hypot(a.x - pv.x, a.y - pv.y) / 3, lo = Math.hypot(nx.x - a.x, nx.y - a.y) / 3;
      if (pv !== a) a.i = { x: r1(a.x - tx * li), y: r1(a.y - ty * li) };
      if (nx !== a) a.o = { x: r1(a.x + tx * lo), y: r1(a.y + ty * lo) };
    }
    vedit.sel = k;
    veditApply(true);
  }
  function veditKeys(e) {
    if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); vectorEditEnd(); return true; }
    if ((e.key === "Backspace" || e.key === "Delete") && vedit.sel >= 0) {
      e.preventDefault();
      if (vedit.pts.length <= 2) return true;   // a vector keeps at least two points
      vedit.pts.splice(vedit.sel, 1);
      if (vedit.closed && vedit.pts.length < 3) vedit.closed = false;
      vedit.sel = Math.min(vedit.sel, vedit.pts.length - 1);
      veditApply(true);
      return true;
    }
    return false;
  }
  surface.addEventListener("pointermove", veditMove);
  surface.addEventListener("pointerup", veditUp);

  surface.addEventListener("pointermove", penMove);
  surface.addEventListener("pointerup", penUp);
  surface.addEventListener("pointerleave", function () { if (pen && !pen.drag) { pen.hover = null; penRender(); } });

  // ---------- pointer input: draw, pan, pinch, comment ----------
  var pointers = new Map();   // pointerId -> {x, y} client coords
  var panning = null;         // { startX, startY, cam }
  var pinch = null;           // { dist, midX, midY, cam }
  var press = null;           // possible comment click: { x, y, id }

  function cancelDraft() {
    clearDropTarget();
    if (draft) { nodeOf(draft.el).remove(); draft = null; updateCount(); updateSelection(); }
  }
  function local(e) { var r = surfaceRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

  // ---------- artboards: double-click to use one, Esc or click outside to leave ----------
  // Whether each code layer's name and all three tools fit across it at this zoom; when they don't,
  // it shows just play (see .tools-compact). Widths are in canvas units: the name's full width, and
  // the tools' 58 screen pixels (three 18px buttons and gaps) plus a gap before them.
  var boardToolsQueued = false;
  function fitBoardTools() {
    boardToolsQueued = false;
    var inv = 1 / cam.s;
    els.forEach(function (el) {
      if (!el._isBoard || !el._box || !el.classList.contains("react")) return;
      var lab = el.querySelector(":scope > .board-label");
      if (!lab) return;
      el.classList.toggle("tools-compact", lab.scrollWidth + 64 * inv > el._box.w);
    });
  }
  function scheduleBoardTools() { if (boardToolsQueued) return; boardToolsQueued = true; requestAnimationFrame(fitBoardTools); }
  var liveBoard = null;
  function playLabel(el, on) {
    var b = el && el._playBtn;
    if (!b) return;
    var t = on ? "Stop the prototype" : "Play the prototype";
    b.title = t; b.setAttribute("aria-label", t);
  }
  // A code layer's prototype over the whole window, running; Esc or Close leaves
  var previewEl = null;
  function closePreview() {
    if (!previewEl) return;
    previewEl.remove(); previewEl = null;
    window.removeEventListener("keydown", previewKeys, true);
  }
  function previewKeys(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closePreview(); } }
  function previewBoard(el) {
    closePreview();
    setLive(null);
    var data = el._data || {}, title = typeof data.title === "string" && data.title ? data.title : "Code layer";
    previewEl = document.createElement("div");
    previewEl.className = "board-preview"; previewEl.setAttribute("role", "dialog"); previewEl.setAttribute("aria-label", "Prototype preview");
    previewEl.setAttribute("data-uncommentable", "");
    var bar = document.createElement("div"); bar.className = "board-preview-bar";
    var name = document.createElement("span"); name.textContent = title;
    var close = document.createElement("button"); close.type = "button"; close.innerHTML = "Close<kbd>Esc</kbd>";
    close.addEventListener("click", closePreview);
    bar.appendChild(name); bar.appendChild(close);
    var f = document.createElement("iframe");
    f.title = title;
    if (typeof data.src === "string" && BOARD_PAGE.test(data.src)) {
      f.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin");
      f.addEventListener("load", function () { try { f.contentWindow.addEventListener("keydown", previewKeys, true); } catch (e) {} });
      f.src = data.src;
    } else {
      f.setAttribute("sandbox", "allow-scripts allow-forms");
      f.srcdoc = boardDoc(title);
    }
    previewEl.appendChild(bar); previewEl.appendChild(f);
    document.body.appendChild(previewEl);
    window.addEventListener("keydown", previewKeys, true);
    try { f.focus(); } catch (e) {}
  }
  function setLive(el) {
    if (liveBoard === el) return;
    if (liveBoard) { liveBoard.classList.remove("live"); playBoard(liveBoard, false); playLabel(liveBoard, false); }
    liveBoard = el;
    if (el) {
      el.classList.add("live");
      playLabel(el, true);
      playBoard(el, true);
      hintEl.textContent = "Using " + (el.querySelector(".board-label").textContent || "the code layer") + ". Press Esc or click outside to leave";
      var f = el.querySelector("iframe");
      if (f) { try { f.focus(); } catch (e) {} }
    } else {
      hintEl.textContent = !canWrite && tool === "hand" ? "View only: drag to move around, scroll or pinch to zoom" : HINTS[tool];
    }
  }
  function boardAt(clientX, clientY) {
    var w = toWorld(clientX, clientY), hit = null;
    els.forEach(function (el) {
      var b = el._isBoard && !el._isFrame && !el._isContainer && el._box;
      if (b && w.x >= b.x && w.x <= b.x + b.w && w.y >= b.y && w.y <= b.y + b.h) hit = el;  // last = topmost
    });
    return hit;
  }
  window.addEventListener("message", function (e) {
    if (!liveBoard || !e.data || e.data.sketchpad !== "escape") return;
    var f = liveBoard.querySelector("iframe");
    if (f && e.source === f.contentWindow) setLive(null);
  });
  // ---------- rename a frame or code layer from its name on the canvas (double-click the name) ----------
  function labelAt(cx, cy) {
    var hit = null;
    els.forEach(function (el) {
      if (!el._isBoard || nodeOf(el).style.display === "none") return;
      var lab = el.querySelector(":scope > .board-label");
      if (!lab) return;
      var r = lab.getBoundingClientRect();
      if (r.width > 0 && cx >= r.left - 2 && cx <= r.right + 2 && cy >= r.top - 3 && cy <= r.bottom + 3) hit = el;   // last drawn = topmost
    });
    return hit;
  }
  function renameOnCanvas(el) {
    var lab = el.querySelector(":scope > .board-label");
    if (!lab) return;
    var r = lab.getBoundingClientRect(), before = lab.textContent;
    var inp = document.createElement("input");
    inp.className = "label-rename"; inp.value = before; inp.maxLength = 80; inp.spellcheck = false;
    inp.setAttribute("aria-label", "Name");
    inp.style.left = Math.round(r.left - 5) + "px";
    inp.style.top = Math.round(r.top + r.height / 2 - 11) + "px";
    inp.style.width = Math.max(120, Math.round(r.width + 48)) + "px";
    document.body.appendChild(inp);
    lab.style.visibility = "hidden";
    inp.focus(); inp.select();
    var done = false;
    function finish(save) {
      if (done) return; done = true;
      var v = inp.value.trim().slice(0, 80);
      inp.remove(); lab.style.visibility = "";
      if (save && v && v !== before) renameObj(el, v);
    }
    inp.addEventListener("keydown", function (ev) {
      ev.stopPropagation();
      if (ev.key === "Enter") { ev.preventDefault(); finish(true); }
      else if (ev.key === "Escape") { ev.preventDefault(); finish(false); }
    });
    inp.addEventListener("blur", function () { finish(true); });
    inp.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });
  }

  surface.addEventListener("dblclick", function (e) {
    if (e.target.closest && (e.target.closest(".board-tools") || e.target.closest(".rail") || e.target.closest(".picker") || e.target.closest(".zoom") || e.target.closest(".pagebar") || e.target.closest(".pagemenu"))) return;
    if (tool === "select" && canWrite) {
      var named = labelAt(e.clientX, e.clientY);
      if (named) { e.preventDefault(); renameOnCanvas(named); return; }
      var vid = hitTest(e.clientX, e.clientY), vel = vid && els.get(vid);
      if (isVector(vel) && !vel._virtual) { e.preventDefault(); vedit ? veditDouble(e) : vectorEdit(vel); return; }
    }
    if (tool === "select" && canWrite) {
      var cid = hitTest(e.clientX, e.clientY), cel = cid && els.get(cid);
      if (cel && kindOf(cel) === "image") { e.preventDefault(); enterCrop(cel); return; }
    }
    // Double-click an instance (or a layer in it) to select the layer under the pointer
    if (tool === "select") {
      var iid = hitTest(e.clientX, e.clientY), iel = iid && els.get(iid), cur0 = selectedId && els.get(selectedId);
      if (iel && iel._virtual && selectedId !== iid && cur0 && (cur0._id === iel._virtual.root || (cur0._virtual && cur0._virtual.root === iel._virtual.root))) { e.preventDefault(); select(iid); return; }
    }
    // Double-click a copied frame to step inside and select the element under the pointer
    if (tool === "select" && canWrite) {
      var fid = hitTest(e.clientX, e.clientY), fel = fid && els.get(fid);
      if (fel && groupOf(fid).length > 1 && multi.indexOf(fid) >= 0 && !(fel._isFrame && !fel._loose)) { e.preventDefault(); select(fid); return; }
      var lroot = fel && fel._loose && fel._nodes && fel._nodes.find(function (m) { return m.p === -1; });
      if (lroot && lroot.t === "text") { e.preventDefault(); editText(fel, lroot.i, false); return; }
    }
    var b = boardAt(e.clientX, e.clientY);
    if (b) { e.preventDefault(); setLive(b); }
  });
  function nextBoardTitle() {
    var n = 0;
    els.forEach(function (el) { if (el._isBoard) n++; });
    return "Code " + (n + 1);
  }

  surface.addEventListener("pointerdown", function (e) {
    if (e.target.closest && (e.target.closest(".zoom") || e.target.closest(".pagebar") || e.target.closest(".pagemenu") || e.target.closest(".rail") || e.target.closest(".picker") || e.target.closest(".board-tools") || e.target.closest(".editing"))) return;
    if (editingText) { finishText(); if (tool !== "text") return; }
    if (liveBoard) setLive(null);
    try { surface.setPointerCapture(e.pointerId); } catch (err) {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2) {
      cancelDraft(); press = null; panning = null; cancelResize();
      endMarquee(); clearGuides();
      if (moving) {
        if (moving.group) moving.group.forEach(function (g) { placeAt(g.el, g.orig, 0, 0); });
        else if (moving.node != null) { moveNodeTree(moving.el, moving.node, moving.origs, 0, 0); moving.el._body.classList.remove("dragging"); }
        else { if (moving.ghost) { moving.ghost.remove(); clearDropTarget(); } placeAt(moving.el, moving.orig, 0, 0); }
        moving = null; updateSelection();
      }
      var pts = Array.from(pointers.values()), r = surfaceRect();
      pinch = {
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
        midX: (pts[0].x + pts[1].x) / 2 - r.left, midY: (pts[0].y + pts[1].y) / 2 - r.top,
        cam: { x: cam.x, y: cam.y, s: cam.s }
      };
      return;
    }
    if (pointers.size > 2) return;

    var wantsPan = e.button === 1 || spaceHeld || tool === "hand";
    if (wantsPan) {
      panning = { startX: e.clientX, startY: e.clientY, cam: { x: cam.x, y: cam.y, s: cam.s } };
      updateCursor();
      return;
    }
    if (e.button !== 0) return;
    if (tool === "comment" || commentMode) {
      // a click pins a comment; a drag pans instead
      press = { x: e.clientX, y: e.clientY, id: e.pointerId };
      panning = { startX: e.clientX, startY: e.clientY, cam: { x: cam.x, y: cam.y, s: cam.s }, deferred: true };
      return;
    }
    if (!canWrite) return;
    if (tool === "pen") { penDown(e); return; }
    if (vedit && veditDown(e)) return;
    if (tool === "select") {
      var hdir = handleAt(e.clientX, e.clientY);
      if (hdir && startResize(hdir, e)) { setHover(null); return; }
      if (!hdir && rotateZoneAt(e.clientX, e.clientY) && startRotate(e)) { setHover(null); return; }
      var szn = !hdir && spacingAt(e.clientX, e.clientY);
      if (szn && startSpacing(szn, e)) { setHover(null); return; }
      var hitId = pickInInstance(hitTest(e.clientX, e.clientY));
      var hel = hitId && els.get(hitId);
      if (e.shiftKey && hitId) {
        var tg = groupOf(hitId), cur = selectedIds();
        setMulti(tg.every(function (i) { return cur.indexOf(i) >= 0; }) ? cur.filter(function (i) { return tg.indexOf(i) < 0; }) : cur.concat(tg));
        updateCursor(); return;
      }
      // clicking any member of a group selects the whole group
      if (hitId && multi.indexOf(hitId) < 0) {
        var gm = groupOf(hitId);
        if (gm.length > 1) setMulti(gm);
      }
      if (hitId && multi.indexOf(hitId) >= 0) {
        // drag the whole selection (and whatever is inside selected frames)
        var gids = withChildren(multi.filter(function (id) { var g = els.get(id); return g && !g._virtual; })).filter(function (id) { var g = els.get(id); return g && !g._data.locked; });
        moving = { group: gids.map(function (id) { var g = els.get(id); return { id: id, el: g, orig: originOf(g), patch: null }; }),
          sx: e.clientX, sy: e.clientY, moved: false, box0: unionBox(multi), skip: new Set(gids), dup: e.altKey };
        updateCursor();
        return;
      }
      if (hitId) {
        select(hitId);
        var mel = els.get(hitId);
        if (mel._virtual) { updateCursor(); return; }   // a layer inside an instance stays where its main puts it
        if (mel._isContainer && childrenOf(hitId).length) {
          // a frame moves with everything inside it
          var fids = withChildren([hitId]);
          moving = { group: fids.map(function (id) { var g = els.get(id); return { id: id, el: g, orig: originOf(g), patch: null }; }),
            sx: e.clientX, sy: e.clientY, moved: false, box0: copyBox(boxOf(mel)), skip: new Set(fids) };
        } else {
          moving = { id: hitId, el: mel, sx: e.clientX, sy: e.clientY, orig: originOf(mel), moved: false, patch: null, box0: copyBox(boxOf(mel)), skip: new Set([hitId]) };
        }
        moving.dup = e.altKey;
      } else {
        // dragging empty canvas sweeps a selection rectangle (Shift adds to the selection)
        var base = e.shiftKey ? selectedIds() : [];
        if (!e.shiftKey) select(null);
        var w0 = toWorld(e.clientX, e.clientY);
        marquee = { x0: w0.x, y0: w0.y, sx: e.clientX, sy: e.clientY, base: base, moved: false };
      }
      updateCursor();
      return;
    }
    if (tool === "text") {
      e.preventDefault();
      try { surface.releasePointerCapture(e.pointerId); } catch (err) {}
      pointers.delete(e.pointerId);
      var tw = toWorld(e.clientX, e.clientY);
      // clicking existing text with the Text tool edits it
      var tid = hitTest(e.clientX, e.clientY), tel = tid && els.get(tid);
      var troot = tel && tel._loose && tel._nodes && tel._nodes.find(function (m) { return m.p === -1; });
      if (troot && troot.t === "text") editText(tel, troot.i, false);
      else startText(tw);
      return;
    }
    var p = toWorld(e.clientX, e.clientY);
    p = { x: r1(p.x), y: r1(p.y) };
    if (tool === "rect" || tool === "ellipse") {
      var rect = makeEl(Object.assign({ kind: tool }, rectBox(p.x, p.y, p.x, p.y)));
      boardsLayer.appendChild(nodeOf(rect));
      draft = { kind: tool, el: rect, x0: p.x, y0: p.y, x1: p.x, y1: p.y };
    } else if (tool === "line" || tool === "arrow") {
      var ln = makeEl({ kind: "line", d: "M" + p.x + " " + p.y + " L" + p.x + " " + p.y, arrow: tool === "arrow", width: 2 });
      boardsLayer.appendChild(nodeOf(ln));
      draft = { kind: "line", arrow: tool === "arrow", el: ln, x0: p.x, y0: p.y, x1: p.x, y1: p.y };
    } else if (tool === "container") {
      var cdraft = makeContainer(Object.assign({ kind: "container", title: "" }, rectBox(p.x, p.y, p.x, p.y)));
      cdraft.classList.add("draft");
      boardsLayer.appendChild(cdraft);
      draft = { kind: "container", el: cdraft, x0: p.x, y0: p.y, x1: p.x, y1: p.y };
    } else if (tool === "board") {
      var frameDraft = document.createElement("div");
      frameDraft.className = "board draft";
      boardsLayer.appendChild(frameDraft);
      draft = { kind: "board", el: frameDraft, x0: p.x, y0: p.y, x1: p.x, y1: p.y };
      applyData(frameDraft, Object.assign({ kind: "board" }, rectBox(p.x, p.y, p.x, p.y)));
    } else if (tool === "pencil") {
      var path = makeEl({ kind: "path", d: "M" + p.x + " " + p.y + " l0.01 0" });
      boardsLayer.appendChild(nodeOf(path));
      draft = { kind: "path", el: path, points: [p] };
      path.setAttribute("d", pathD(draft.points));
    }
    updateCount();
  });

  // pressing or letting go of Shift mid-drag re-applies the move at the same pointer spot
  var lastMoveEv = null, onSurfaceMove = null;
  function reapplyShift(e) {
    if (e.key !== "Shift" || !moving || !moving.moved || !lastMoveEv) return;
    var m = lastMoveEv;
    onSurfaceMove({ pointerId: m.pointerId, clientX: m.clientX, clientY: m.clientY, shiftKey: e.type === "keydown", metaKey: m.metaKey, ctrlKey: m.ctrlKey, altKey: m.altKey, buttons: m.buttons, type: "pointermove" });
  }
  window.addEventListener("keydown", reapplyShift);
  window.addEventListener("keyup", reapplyShift);
  surface.addEventListener("pointermove", onSurfaceMove = function (e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (moving) lastMoveEv = { pointerId: e.pointerId, clientX: e.clientX, clientY: e.clientY, metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey, buttons: e.buttons };

    if (pinch && pointers.size >= 2) {
      var pts = Array.from(pointers.values()), r = surfaceRect();
      var dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      var midX = (pts[0].x + pts[1].x) / 2 - r.left, midY = (pts[0].y + pts[1].y) / 2 - r.top;
      var ns = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, pinch.cam.s * dist / pinch.dist));
      var wx = (pinch.midX - pinch.cam.x) / pinch.cam.s, wy = (pinch.midY - pinch.cam.y) / pinch.cam.s;
      cam = { x: midX - wx * ns, y: midY - wy * ns, s: ns };
      applyCamera();
      return;
    }
    if (rotating) { moveRotate(e); return; }
    if (spacing) { moveSpacing(e); return; }
    if (resizing) {
      var rdx = (e.clientX - resizing.sx) / cam.s, rdy = (e.clientY - resizing.sy) / cam.s;
      var rrot = resizing.items.length === 1 && resizing.items[0].node === null && canRotate(resizing.items[0].el) ? rotationOf(resizing.items[0].el) : 0;
      if (rrot) { var lr = rotPoint(rdx, rdy, 0, 0, -rrot); rdx = lr.x; rdy = lr.y; }
      if (!resizing.changed && Math.hypot(rdx * cam.s, rdy * cam.s) < 2) return;
      if (!resizing.changed) resizing.items.forEach(function (it) { if (it.node !== null) treeOrigins(it.el, it.node, true); });   // drops old scroll clipping
      resizing.changed = true;
      var gb = resizedBox(resizing, rdx, rdy, e.shiftKey || resizing.lockAspect);
      if (rrot) {
        // keep the corner (or edge) opposite the handle where it was on screen
        var d0 = resizing.dir, b0 = resizing.b0;
        var ax = function (b) { return d0.indexOf("w") >= 0 ? b.x + b.w : d0.indexOf("e") >= 0 ? b.x : b.x + b.w / 2; };
        var ay = function (b) { return d0.indexOf("n") >= 0 ? b.y + b.h : d0.indexOf("s") >= 0 ? b.y : b.y + b.h / 2; };
        var A0 = rotPoint(ax(b0), ay(b0), b0.x + b0.w / 2, b0.y + b0.h / 2, rrot);
        var A1 = rotPoint(ax(gb), ay(gb), gb.x + gb.w / 2, gb.y + gb.h / 2, rrot);
        gb = { x: r1(gb.x + A0.x - A1.x), y: r1(gb.y + A0.y - A1.y), w: gb.w, h: gb.h };
      } else if (!(e.shiftKey || resizing.lockAspect) && resizing.items.every(function (it) { return it.node === null; })) {
        gb = snapResize(gb, resizing.dir, new Set(resizing.items.map(function (it) { return it.id; })), e.metaKey || e.ctrlKey);
      }
      var free = e.metaKey || e.ctrlKey;   // hold Cmd/Ctrl to resize without moving what's inside
      resizing.items.forEach(function (it) {
        var nb = resizing.items.length === 1 ? gb : mapBox(it.b0, resizing.b0, gb);
        applyPlan(it.plan, it.b0, nb, free);
        it.patch = applyResize(it, nb);
      });
      updateSelection();
      return;
    }
    if (marquee) {
      if (!marquee.moved && Math.hypot(e.clientX - marquee.sx, e.clientY - marquee.sy) < 3) return;
      marquee.moved = true;
      var mw = toWorld(e.clientX, e.clientY), mb = rectBox(marquee.x0, marquee.y0, mw.x, mw.y);
      drawRect(marqueeEl, mb, 0);
      var hits = [];
      els.forEach(function (o, oid) {
        if (o._data && (o._data.hidden || o._data.locked)) return;
        var ob = o.isConnected && boxOf(o);
        if (!ob) return;
        // frames are only taken when the sweep covers them; their contents are taken by touch
        if (o._isContainer ? (ob.x >= mb.x && ob.y >= mb.y && ob.x + ob.w <= mb.x + mb.w && ob.y + ob.h <= mb.y + mb.h)
            : (ob.x <= mb.x + mb.w && ob.x + ob.w >= mb.x && ob.y <= mb.y + mb.h && ob.y + ob.h >= mb.y)) {
          groupOf(oid).forEach(function (g) { if (hits.indexOf(g) < 0) hits.push(g); });
        }
      });
      setMulti(marquee.base.concat(hits));
      return;
    }
    if (moving && moving.dup && !moving.moved && moving.node == null && Math.hypot(e.clientX - moving.sx, e.clientY - moving.sy) >= 3) startDupDrag();
    if (moving && moving.group) {
      var gdx = e.clientX - moving.sx, gdy = e.clientY - moving.sy;
      if (!moving.moved && Math.hypot(gdx, gdy) < 3) return;
      if (!moving.moved) {
        moving.moved = true; updateCursor();
        moving.group.forEach(function (g) { var f = isFlexItem(g.el); g.el._dragging = true; if (f) positionEl(g.el); });
      }
      var gs = dragMove(moving.box0, gdx / cam.s, gdy / cam.s, moving.skip, e);
      moving.group.forEach(function (g) { g.patch = placeAt(g.el, g.orig, gs.dx, gs.dy); });
      liveRehost(moving.group.map(function (g) { return g.el; }));
      updateSelection();
      return;
    }
    if (moving) {
      var mdx = e.clientX - moving.sx, mdy = e.clientY - moving.sy;
      if (!moving.moved && Math.hypot(mdx, mdy) < 3) return;
      if (!moving.moved) {
        moving.moved = true;
        if (moving.node != null) {
          // a moved element is no longer clipped by its old scroll container
          treeOrigins(moving.el, moving.node, true);   // drops old scroll clipping
          moving.el._body.classList.add("dragging");
        }
        updateCursor();
      }
      if (moving.node != null) {
        var nm = e.shiftKey ? lockAxis(mdx / cam.s, mdy / cam.s) : { dx: mdx / cam.s, dy: mdy / cam.s };
        moveNodeTree(moving.el, moving.node, moving.origs, nm.dx, nm.dy);
        updateSelection();
        return;
      }
      if (moving.ghost === undefined) moving.ghost = moving.box0 && isFlexItem(moving.el) ? makeGhost(moving.el) : null;
      if (moving.ghost) {
        var gm = dragMove(moving.box0, mdx / cam.s, mdy / cam.s, moving.skip, e);
        moving.gdx = gm.dx; moving.gdy = gm.dy;
        var gb = { x: r1(moving.box0.x + gm.dx), y: r1(moving.box0.y + gm.dy), w: moving.box0.w, h: moving.box0.h };
        placeGhost(moving.ghost, gb);
        ghostTarget(moving.el, gb);
        drawRect(selEl, gb, 0);
        handleEls.forEach(function (h) { h.setAttribute("visibility", "hidden"); });
        sizeTag.hidden = true;
        return;
      }
      if (!moving.el._dragging) { var fi = isFlexItem(moving.el); moving.el._dragging = true; if (fi) positionEl(moving.el); }
      var ms = dragMove(moving.box0, mdx / cam.s, mdy / cam.s, moving.skip, e);
      moving.patch = placeAt(moving.el, moving.orig, ms.dx, ms.dy);
      liveRehost([moving.el]);
      updateSelection();
      return;
    }
    if (panning) {
      var dx = e.clientX - panning.startX, dy = e.clientY - panning.startY;
      if (panning.deferred) {
        if (Math.hypot(dx, dy) < 5) return;
        panning.deferred = false; press = null; updateCursor();
      }
      cam = { x: panning.cam.x + dx, y: panning.cam.y + dy, s: cam.s };
      applyCamera();
      return;
    }
    if (!draft) return;
    var p = toWorld(e.clientX, e.clientY);
    p = { x: r1(p.x), y: r1(p.y) };
    if (draft.kind === "line") {
      var lx = p.x, ly = p.y;
      if (e.shiftKey) {   // snap to 45 degrees
        var ang = Math.round(Math.atan2(ly - draft.y0, lx - draft.x0) / (Math.PI / 4)) * (Math.PI / 4), len = Math.hypot(lx - draft.x0, ly - draft.y0);
        lx = r1(draft.x0 + len * Math.cos(ang)); ly = r1(draft.y0 + len * Math.sin(ang));
      }
      draft.x1 = lx; draft.y1 = ly;
      draft.el._data.arrow = draft.arrow;
      setPathD(draft.el, "M" + draft.x0 + " " + draft.y0 + " L" + lx + " " + ly);
      draft.box = rectBox(draft.x0, draft.y0, lx, ly);
      paintDraftBox();
    } else if (draft.kind === "rect" || draft.kind === "ellipse" || draft.kind === "board" || draft.kind === "container") {
      var ex = p.x, ey = p.y;
      if (e.shiftKey && draft.kind !== "board") {   // square / circle
        var side = Math.max(Math.abs(ex - draft.x0), Math.abs(ey - draft.y0));
        ex = draft.x0 + (ex < draft.x0 ? -side : side); ey = draft.y0 + (ey < draft.y0 ? -side : side);
      }
      draft.x1 = ex; draft.y1 = ey;
      var dbx = rectBox(draft.x0, draft.y0, ex, ey);
      applyData(draft.el, Object.assign({ kind: draft.kind, title: draft.kind === "container" ? "" : undefined }, dbx));
      draft.box = dbx;
      paintDraftBox();
      if (draft.kind !== "board") showDropTarget(containerAt(dbx.x + dbx.w / 2, dbx.y + dbx.h / 2, new Set([draft.el._id])));
    } else {
      var last = draft.points[draft.points.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) < 1.5 / cam.s) return;
      draft.points.push(p);
      draft.el.setAttribute("d", pathD(draft.points));
    }
  });

  function finishDraft() {
    clearDropTarget();
    if (!draft) return;
    var d = draft;
    draft = null;
    if (d.kind === "board") {
      d.el.remove();
      var bw = Math.abs(d.x1 - d.x0), bh = Math.abs(d.y1 - d.y0);
      // a click (or tiny drag) makes a default-size frame at that spot
      var box = bw * cam.s < 8 && bh * cam.s < 8
        ? { x: r1(d.x0), y: r1(d.y0), w: template.w, h: template.h }
        : rectBox(d.x0, d.y0, d.x1, d.y1);
      box.w = Math.max(160, box.w); box.h = Math.max(120, box.h);
      var bdata = Object.assign({ kind: "board", title: template.src ? template.title : nextBoardTitle(), createdAt: Date.now() }, box);
      if (template.src) bdata.src = template.src;
      var bhost = containerAt(box.x + box.w / 2, box.y + box.h / 2);
      if (bhost) bdata.parent = bhost._id;
      var bel = makeBoard(bdata);
      boardsLayer.appendChild(bel);
      var bid = shapes ? shapes.doc().id : "local-" + (++localSeq);
      track(bid, bel);
      reorderAll();
      updateCount();
      if (shapes) save(bid, bdata, 0); else recordChange(bid, JSON.parse(JSON.stringify(bdata)));
      setTool("select");
      select(bid);
      return;
    }
    if (d.kind === "container") {
      d.el.remove();
      var cw = Math.abs(d.x1 - d.x0), ch = Math.abs(d.y1 - d.y0);
      var cbox = cw * cam.s < 8 && ch * cam.s < 8 ? { x: r1(d.x0), y: r1(d.y0), w: 360, h: 240 } : rectBox(d.x0, d.y0, d.x1, d.y1);
      var nFrames = 0;
      els.forEach(function (o) { if (o._isContainer) nFrames++; });
      var cdata = Object.assign({ kind: "container", title: "Frame " + (nFrames + 1), fill: "#ffffff", createdAt: Date.now() }, cbox);
      var chost = containerAt(cbox.x + cbox.w / 2, cbox.y + cbox.h / 2);   // drawn inside a frame: nested in it
      if (chost) cdata.parent = chost._id;
      var cel = makeContainer(cdata);
      boardsLayer.appendChild(cel);
      var cid = shapes ? shapes.doc().id : "local-" + (++localSeq);
      track(cid, cel);
      reorderAll();
      updateCount();
      if (shapes) save(cid, cdata, 0); else recordChange(cid, JSON.parse(JSON.stringify(cdata)));
      setTool("select");
      select(cid);
      return;
    }
    var tiny = Math.abs(d.x1 - d.x0) * cam.s < 4 && Math.abs(d.y1 - d.y0) * cam.s < 4;
    if ((d.kind === "rect" || d.kind === "ellipse" || d.kind === "line") && tiny) {
      nodeOf(d.el).remove();
      updateCount();
      updateSelection();
      return;
    }
    var data = d.kind === "rect" || d.kind === "ellipse"
      ? Object.assign({ kind: d.kind, createdAt: Date.now() }, rectBox(d.x0, d.y0, d.x1, d.y1))
      : d.kind === "line"
      ? { kind: "line", d: "M" + d.x0 + " " + d.y0 + " L" + d.x1 + " " + d.y1, arrow: !!d.arrow, width: 2, createdAt: Date.now() }
      : { kind: "path", d: thinned(d.points), createdAt: Date.now() };
    if (d.kind === "path") setPathD(d.el, data.d);
    // drawn inside a frame: it belongs to that frame
    var nb = boxOf(d.el), host = nb && containerAt(nb.x + nb.w / 2, nb.y + nb.h / 2);
    if (host) data.parent = host._id;
    d.el._data = Object.assign({}, data);
    var id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    track(id, d.el);
    reorderAll();
    updateCount();
    if (shapes) save(id, data, 0); else recordChange(id, JSON.parse(JSON.stringify(data)));
    if (d.kind === "path") { updateSelection(); return; }   // the pencil stays on for the next stroke
    setTool("select");
    select(id);
  }

  function endMarquee() {
    if (!marquee) return;
    marquee = null;
    marqueeEl.setAttribute("visibility", "hidden");
  }
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pinch) { if (pointers.size < 2) pinch = null; return; }
    if (press && press.id === e.pointerId && e.type === "pointerup") {
      var click = press; press = null; panning = null; updateCursor();
      startComment(click.x, click.y);
      return;
    }
    press = null;
    if (rotating) { endRotate(e.type === "pointercancel"); return; }
    if (spacing) { endSpacing(e.type === "pointercancel"); return; }
    if (marquee) { endMarquee(); updateCursor(); return; }
    if (moving && moving.group) {
      var mg = moving;
      moving = null;
      clearGuides();
      endRehost(mg.group.map(function (g) { return g.el; }));
      if (mg.moved) mg.group.forEach(function (g) {
        if (e.type === "pointercancel") placeAt(g.el, g.orig, 0, 0);
        else if (g.patch) saveMove(g.id, g.patch, 0);
      });
      mg.group.forEach(function (g) { g.el._dragging = false; });
      if (mg.moved && e.type !== "pointercancel") adoptAfterMove(mg.group.map(function (g) { return g.id; }));
      else reorderAll();
      if (mg.duped) {
        holdStep = false;
        var held = openStep;
        setTimeout(function () { if (openStep === held) openStep = null; }, 0);
        if (e.type === "pointercancel") undo();   // a cancelled Option-drag leaves no copy behind
      }
      updateSelection();
      updateCursor();
      return;
    }
    if (resizing) {
      var rz = resizing;
      if (e.type === "pointercancel") { cancelResize(); updateCursor(); return; }
      resizing = null;
      clearGuides();
      if (rz.changed) rz.items.forEach(function (it) {
        if (it.node !== null) saveFrameNodes(it.el);
        else if (it.patch) {
          if (it.kind === "frame") it.el._nodesKey = JSON.stringify(it.el._nodes);
          saveMove(it.id, it.patch, 0);
          savePlan(it.plan);
        }
      });
      updateSelection();
      updateCursor();
      return;
    }
    if (moving && moving.node != null) {
      var mn = moving;
      moving = null;
      mn.el._body.classList.remove("dragging");
      if (mn.moved) {
        if (e.type === "pointercancel") {
          moveNodeTree(mn.el, mn.node, mn.origs, 0, 0);
        } else {
          var wp = toWorld(e.clientX, e.clientY), fb = mn.el._box;
          var outside = wp.x < fb.x || wp.x > fb.x + fb.w || wp.y < fb.y || wp.y > fb.y + fb.h;
          if (outside) detachNode(mn.el, mn.node);
          else saveFrameNodes(mn.el);
        }
      }
      updateSelection();
      updateCursor();
      return;
    }
    if (moving) {
      var m = moving;
      moving = null;
      clearGuides();
      endRehost([m.el]);
      m.el._dragging = false;
      if (m.ghost) {
        m.ghost.remove();
        if (m.moved && e.type !== "pointercancel" && (m.gdx || m.gdy)) {
          var gp = placeAt(m.el, m.orig, m.gdx, m.gdy);
          saveMove(m.id, gp, 0);
          adoptAfterMove([m.id]);
        }
        updateSelection();
        updateCursor();
        return;
      }
      if (m.moved && m.patch) {
        if (e.type === "pointercancel") { placeAt(m.el, m.orig, 0, 0); reorderAll(); updateSelection(); }
        else { saveMove(m.id, m.patch, 0); adoptAfterMove([m.id]); }
      } else if (m.moved) reorderAll();
      updateSelection();
      updateCursor();
      return;
    }
    if (panning) { panning = null; updateCursor(); return; }
    if (e.type === "pointercancel") cancelDraft(); else finishDraft();
  }
  surface.addEventListener("pointerup", endPointer);
  surface.addEventListener("pointercancel", endPointer);

  // Trackpad/mouse wheel: scroll pans, pinch (ctrlKey) or Ctrl/Cmd+scroll zooms at the cursor.
  surface.addEventListener("wheel", function (e) {
    e.preventDefault();
    var p = local(e);
    if (e.ctrlKey || e.metaKey) {
      zoomAt(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0025) * (e.ctrlKey && !e.metaKey ? 4 : 1)), p.x, p.y);
    } else {
      var k = e.deltaMode === 1 ? 16 : 1;
      var dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      var dy = e.shiftKey && !e.deltaX ? 0 : e.deltaY;
      cam = { x: cam.x - dx * k, y: cam.y - dy * k, s: cam.s };
      applyCamera();
    }
  }, { passive: false });

  // ---------- images: drop or paste to add ----------
  var IMAGE_TYPES = { "image/png": 1, "image/jpeg": 1, "image/gif": 1, "image/webp": 1, "image/svg+xml": 1 };
  var MAX_IMAGE_SIDE = 1200;   // canvas units for the longer side when an image lands

  function uploadError(err) {
    var code = err && err.code;
    if (code === "too_large") return "Image too large (20 MB max, 2 MB for SVG)";
    if (code === "unsupported_type") return "That file type isn't supported";
    if (code === "quota_or_state") return "Image storage is full";
    if (code === "rate_limited") return "Too many uploads, try again shortly";
    if (code === "upstream_auth") return "Sign in again to upload";
    return "Couldn't upload image";
  }
  function naturalSize(url) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve({ w: img.naturalWidth || 400, h: img.naturalHeight || 300 }); };
      img.onerror = function () { resolve({ w: 400, h: 300 }); };
      img.src = url;
    });
  }
  // An image whose /_blob/ path won't load here: ask the asset store for this view's own URL for it
  var assetUrls = null;   // promise of { id: url }
  var brokenImages = new Set();
  function assetUrlMap(fresh) {
    if (!assets) return Promise.resolve(null);
    if (!assetUrls || fresh) {
      assetUrls = assets.list().then(function (r) {
        var m = {};
        ((r && r.assets) || []).forEach(function (a) { if (a && a.id && a.url) m[a.id] = a.url; });
        return m;
      }).catch(function () { assetUrls = null; return null; });
    }
    return assetUrls;
  }
  function imageFailed(el) {
    var id = el.dataset.asset;
    if (!id || el.src.indexOf("blob:") === 0) return;
    brokenImages.add(el);
    if (el._tried === el.getAttribute("src")) { markBroken(el); return; }
    el._tried = el.getAttribute("src");
    assetUrlMap(false).then(function (m) {
      var u = m && m[id];
      if (u && u !== el.getAttribute("src")) el.src = u; else markBroken(el);
    });
  }
  function markBroken(el) {
    el.classList.add("broken");
    if (statusEl.dataset.state !== "error") setStatus("error", "Some images couldn't load");
  }
  function retryBrokenImages() {
    if (!brokenImages.size) return;
    assetUrlMap(true).then(function (m) {
      brokenImages.forEach(function (el) {
        var u = m && m[el.dataset.asset];
        if (u && u !== el.getAttribute("src")) { el._tried = null; el.src = u; }
      });
    });
  }
  function upload(file, attempt) {
    return assets.upload(file).catch(function (err) {
      if (err && err.code === "store_unavailable" && !attempt) {
        return new Promise(function (r) { setTimeout(r, 800); }).then(function () { return upload(file, 1); });
      }
      throw err;
    });
  }
  async function addImage(file, center) {
    var localUrl = URL.createObjectURL(file);
    var size = await naturalSize(localUrl);
    var k = Math.min(1, MAX_IMAGE_SIDE / Math.max(size.w, size.h));
    var w = r1(size.w * k), h = r1(size.h * k);
    var data = { kind: "image", x: r1(center.x - w / 2), y: r1(center.y - h / 2), w: w, h: h };
    var el = makeEl(data);
    el.src = localUrl;
    el.classList.add("uploading");
    boardsLayer.appendChild(el);
    var id = shapes.doc().id;
    track(id, el);
    uploadingIds.add(id);
    updateCount();
    setStatus("saving", "Uploading image…");
    try {
      var res = await upload(file, 0);
      uploadingIds.delete(id);
      data.asset = res.id;
      data.createdAt = Date.now();
      el.dataset.asset = res.id;
      el.classList.remove("uploading");
      var swap = new Image();
      swap.onload = function () { el.src = res.url; URL.revokeObjectURL(localUrl); };
      swap.onerror = function () { el.src = res.url; };   // let the image's own error handling take over
      swap.src = res.url;
      save(id, data, 0);
    } catch (err) {
      uploadingIds.delete(id);
      nodeOf(el).remove(); els.delete(id); URL.revokeObjectURL(localUrl);
      updateCount();
      setStatus("error", uploadError(err));
    }
  }
  function addImages(files, clientX, clientY) {
    var list = Array.prototype.filter.call(files || [], function (f) { return IMAGE_TYPES[f.type]; });
    if (!list.length) {
      if (files && files.length) setStatus("error", "Only PNG, JPEG, GIF, WebP or SVG images");
      return;
    }
    if (!assets || !shapes || !canWrite) {
      setStatus("error", "Only editors can add images");
      return;
    }
    var at = toWorld(clientX, clientY);
    list.forEach(function (f, i) { addImage(f, { x: at.x + i * 32, y: at.y + i * 32 }); });
  }
  function hasFiles(e) {
    return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") !== -1;
  }
  surface.addEventListener("dragover", function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = assets && canWrite ? "copy" : "none";
    surface.classList.add("dropping");
  });
  surface.addEventListener("dragleave", function (e) {
    if (!surface.contains(e.relatedTarget)) surface.classList.remove("dropping");
  });
  surface.addEventListener("drop", function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    surface.classList.remove("dropping");
    addImages(e.dataTransfer.files, e.clientX, e.clientY);
  });
  // An object's full data as it is on screen now (geometry included)
  function liveData(el) {
    var k = kindOf(el), d = JSON.parse(JSON.stringify((!el._virtual && el._rec) || el._data || {}));
    d.kind = k;
    stampPage(d);   // everything drawn is on the page in view
    if (!isPathKind(k) && el._box) { d.x = el._box.x; d.y = el._box.y; d.w = el._box.w; d.h = el._box.h; }
    if (k === "frame") { d.nodes = JSON.parse(JSON.stringify(el._nodes || [])); if (el._fonts) d.fonts = el._fonts; }
    if (isPathKind(k)) { d.d = el._d || el.getAttribute("d") || ""; d.dx = el._dx || 0; d.dy = el._dy || 0; }
    return d;
  }

  // ---------- undo / redo ----------
  // Every create, change and delete goes through save / saveMove / deleteObject, which record
  // the object's data before and after. Changes made in the same moment form one step.
  var committed = new Map();   // id -> the object's data as last saved or received
  var gone = new Set();        // ids deleted here whose deletion the database hasn't confirmed yet
  var born = new Set();        // ids created here that the database hasn't listed back yet
  var undoStack = [], redoStack = [], openStep = null, replaying = false;
  var holdStep = false;   // an Option-drag keeps its copy and its move in one undo step
  var MAX_STEPS = 100;
  function recordChange(id, after) {
    compRecs = null;       // the cached list of records is out of date
    scheduleInstances();   // any change may be to a main component's layers
    if (replaying || String(id).indexOf("draft-") === 0) return;
    var before = committed.has(id) ? committed.get(id) : null;
    committed.set(id, after);
    if (!openStep) {
      openStep = new Map();
      undoStack.push(openStep);
      if (undoStack.length > MAX_STEPS) undoStack.shift();
      redoStack = [];
      var step = openStep;
      setTimeout(function () { if (openStep === step && !holdStep) openStep = null; }, 0);
    }
    var e = openStep.get(id);
    if (e) e.after = after; else openStep.set(id, { before: before, after: after });
  }
  function restore(id, data) {
    var el = els.get(id);
    if (!data) {
      if (el) {
        if (liveBoard === el) setLive(null);
        nodeOf(el).remove(); els.delete(id);
      }
      committed.delete(id);
      gone.add(id);
      if (shapes && String(id).indexOf("local-") !== 0) shapes.doc(id).delete().catch(function (err) { setStatus("error", describe(err)); });
      return false;
    }
    gone.delete(id);
    if (!el) {
      el = makeEl(data);
      boardsLayer.appendChild(nodeOf(el));
      track(id, el);
    } else {
      applyData(el, data);
    }
    committed.set(id, data);
    scheduleInstances();
    if (shapes && String(id).indexOf("local-") !== 0) {
      setStatus("saving", "Saving…");
      if (!listedOnce.has(id)) born.add(id);
      track1(id, shapes.doc(id).set(data)).catch(function (err) { born.delete(id); setStatus("error", describe(err)); });
    }
    return true;
  }
  function replay(from, to, which) {
    if (editingText) finishText();
    if (vedit) vectorEditEnd();   // the points shown would be out of date
    if (!canWrite || !from.length) return;
    openStep = null;
    var step = from.pop();
    replaying = true;
    var keep = [];
    try {
      step.forEach(function (e, id) { if (restore(id, e[which])) keep.push(id); });
    } finally { replaying = false; }
    to.push(step);
    reorderAll();
    updateCount();
    scheduleLayers();
    setMulti(keep);
    propsSig = ""; scheduleProps();   // the panel shows the restored values
  }
  function undo() {
    // while the pen is drawing, undo takes back its last point (each press is a step, as in OpenPencil)
    if (pen) { pen.pts.pop(); pen.closed = false; pen.drag = null; if (!pen.pts.length) penCancel(); else penRender(); return; }
    replay(undoStack, redoStack, "before");
  }
  function redo() { if (pen) return; replay(redoStack, undoStack, "after"); }

  // ---------- copy, cut, paste, duplicate ----------
  var CLIP_MARK = "hyspace-clip:";
  var clipboard = null;        // last copy in this page: { items }
  var pasteRun = { key: "", n: 0 };
  var pendingPaste = null;     // keyboard paste waiting to see whether a paste event brings something
  var KEEP = {
    common: ["kind", "x", "y", "w", "h", "title", "name", "z", "group", "parent", "hidden", "locked", "size", "absolute", "constraints", "rotation", "bind"],
    rect: ["fill", "radius", "opacity", "stroke", "strokeWidth", "dash", "shadow", "style"],
    ellipse: ["fill", "opacity", "stroke", "strokeWidth", "dash", "shadow", "style"],
    path: ["d", "dx", "dy", "color", "width", "dash"], line: ["d", "dx", "dy", "color", "width", "dash", "arrow"],
    image: ["asset", "opacity", "shadow", "crop"],
    board: ["src"], frame: ["loose", "nodes", "fonts", "radius"],
    container: ["fill", "radius", "stroke", "strokeWidth", "dash", "shadow", "clip", "layout", "style", "component", "componentSet", "instanceOf", "overrides", "props", "propValues"]
  };
  function pickFields(d, kind) {
    var out = {};
    KEEP.common.concat(KEEP[kind] || []).forEach(function (k) { if (d[k] !== undefined) out[k] = d[k]; });
    out.kind = kind;
    return out;
  }
  // The selection as plain data, with live geometry
  function serializeSelection() {
    var items = [];
    if (selectedId && selectedNode !== null) {
      var fr = els.get(selectedId), root = fr && fr._byId && fr._byId[selectedNode];
      if (!root) return items;
      var ids = subtree(fr, selectedNode);
      var nodes = JSON.parse(JSON.stringify(fr._nodes.filter(function (n) { return ids.has(n.i); })));
      nodes.forEach(function (n) { n.x = r1(n.x - root.x); n.y = r1(n.y - root.y); if (n.i === root.i) n.p = -1; delete n.bg; });
      var it = { kind: "frame", loose: true, title: nodeLabel(root), x: r1(fr._box.x + root.x), y: r1(fr._box.y + root.y),
        w: Math.max(1, root.w), h: Math.max(1, root.h), nodes: nodes };
      if (fr._fonts && fr._fonts.length) it.fonts = fr._fonts;
      items.push(it);
      return items;
    }
    var picked = selectedIds();
    withChildren(picked).forEach(function (id) {   // frames come with what's inside them
      var el = els.get(id);
      if (!el || (el._virtual && picked.indexOf(id) < 0)) return;
      var it = pickFields(liveData(el), kindOf(el)); it.id = id;
      if (el._virtual) { var pe = els.get(it.parent); if (pe && pe._virtual) delete it.parent; else if (it.parent === el._virtual.root) delete it.parent; }
      items.push(it);
    });
    return items;
  }
  function copySelection(e) {
    var items = serializeSelection();
    if (!items.length) return false;
    clipboard = { items: items };
    pasteRun = { key: "", n: 0 };
    var text = CLIP_MARK + JSON.stringify(clipboard);
    if (e && e.clipboardData) { try { e.clipboardData.setData("text/plain", text); e.preventDefault(); } catch (err) {} }
    return true;
  }
  // Option-drag: copy the selection where it is, then drag the copies (the originals stay put)
  function startDupDrag() {
    var m = moving;
    m.dup = false;
    var items = serializeSelection();
    if (!items.length) return;
    openStep = null;
    holdStep = true;
    pasteItems(items, 0);
    var ids = withChildren(multi.length ? multi : selectedId ? [selectedId] : []).filter(function (id) { var g = els.get(id); return g && !g._data.locked; });
    if (!ids.length) { holdStep = false; return; }
    moving = { group: ids.map(function (id) { var g = els.get(id); return { id: id, el: g, orig: originOf(g), patch: null }; }),
      sx: m.sx, sy: m.sy, moved: false, box0: unionBox(multi.length ? multi : [selectedId]), skip: new Set(ids), duped: true };
  }
  function pasteItems(items, atOffset) {
    if (!canWrite || !Array.isArray(items) || !items.length) return;
    var off = atOffset;
    if (typeof off !== "number") {
      var key = JSON.stringify(items).slice(0, 2000);
      pasteRun = pasteRun.key === key ? { key: key, n: pasteRun.n + 1 } : { key: key, n: 1 };
      off = 20 * pasteRun.n;
    }
    var ids = [], now = Date.now(), groupMap = {}, idMap = {}, keepZ = {};
    items.slice(0, 200).forEach(function (raw) { if (raw && typeof raw.id === "string") idMap[raw.id] = shapes ? shapes.doc().id : "local-" + (++localSeq); });
    // a copied main component pastes as an instance of it, leaving out what's inside it
    var asInst = {}, rawParent = {};
    items.slice(0, 200).forEach(function (raw) {
      if (!raw || typeof raw.id !== "string") return;
      rawParent[raw.id] = raw.parent;
      if (pasteKeepMains) return;   // adding a variant copies the component itself
      if (raw.component && mainRecord(raw.id)) asInst[raw.id] = raw.id;
      else if (raw.componentSet && isSetData(allRecords().recs.get(raw.id))) { var dv = defaultVariant(raw.id); if (dv) asInst[raw.id] = dv; }   // a copied set pastes its default variant
    });
    function insideInst(raw) { for (var p = raw.parent, g = 0; p && g < 64; p = rawParent[p], g++) if (asInst[p]) return true; return false; }
    items.slice(0, 200).forEach(function (raw, i) {
      if (!raw || typeof raw !== "object" || KINDS.indexOf(raw.kind) < 0) return;
      if (insideInst(raw)) return;
      if (asInst[raw.id]) {
        var ipar = raw.parent && idMap[raw.parent] ? idMap[raw.parent] : raw.parent && els.has(raw.parent) && !els.get(raw.parent)._virtual ? raw.parent : null;
        var iid = addInstance(asInst[raw.id], num(raw.x) + off, num(raw.y) + off, ipar, raw.parent && idMap[raw.parent] ? raw.z : undefined, now + i);
        if (iid) ids.push(iid);
        return;
      }
      var d = pickFields(raw, raw.kind);
      // children pasted with their frame stay inside the new copy, in their flow order
      if (d.parent && idMap[d.parent]) { d.parent = idMap[d.parent]; keepZ[i] = true; }
      if (!keepZ[i]) delete d.z;
      if (d.group) { groupMap[d.group] = groupMap[d.group] || "g" + now.toString(36) + Math.random().toString(36).slice(2, 6); d.group = groupMap[d.group]; }
      if (JSON.stringify(d).length > 240000) return;
      if (isPathKind(d.kind)) { d.dx = num(d.dx) + off; d.dy = num(d.dy) + off; }
      else { d.x = r1(num(d.x) + off); d.y = r1(num(d.y) + off); }
      d.createdAt = now + i;
      var el = makeEl(d);
      boardsLayer.appendChild(nodeOf(el));
      var id = (typeof raw.id === "string" && idMap[raw.id]) || (shapes ? shapes.doc().id : "local-" + (++localSeq));
      track(id, el);
      if (shapes) save(id, d, 0); else recordChange(id, JSON.parse(JSON.stringify(d)));
      ids.push(id);
    });
    if (!ids.length) return;
    reorderAll();
    syncInstances();   // draw new instances now, so an Option-drag carries their layers along
    updateCount();
    if (tool !== "select") setTool("select");
    setMulti(ids.filter(function (pid) { var pe = els.get(pid), pc = pe && containerOf(pe); return !(pc && ids.indexOf(pc._id) >= 0); }));
  }
  // Plain text from elsewhere becomes a text object in the middle of the view
  function pasteText(text) {
    if (!canWrite) return;
    text = String(text).replace(/\r/g, "").slice(0, 5000);
    if (!text.trim()) return;
    var r = surfaceRect(), w = toWorld(r.left + r.width / 2, r.top + r.height / 2), size = 24, lh = Math.round(size * 1.3);
    var data = { kind: "frame", loose: true, title: textTitle(text), createdAt: Date.now(), x: r1(w.x), y: r1(w.y), w: 10, h: lh,
      nodes: [{ t: "text", i: 0, p: -1, x: 0, y: 0, w: 10, h: lh, lh: lh, v: text, s: { "font-family": TEXT_FONT, "font-size": size + "px", "font-weight": "400" } }] };
    var el = makeFrame(data);
    boardsLayer.appendChild(el);
    var c = childEl(el, 0), n = el._byId[0];
    if (c) { c.style.height = "auto"; n.w = Math.max(2, Math.ceil(c.offsetWidth)); n.h = Math.max(lh, Math.ceil(c.offsetHeight)); }
    data.w = n.w; data.h = n.h; data.x = r1(w.x - n.w / 2); data.y = r1(w.y - n.h / 2);
    data.nodes = el._nodes;
    applyData(el, data);
    buildFrameBody(el);
    var id = shapes ? shapes.doc().id : "local-" + (++localSeq);
    track(id, el);
    updateCount();
    if (shapes) save(id, data, 0); else recordChange(id, JSON.parse(JSON.stringify(data)));
    if (tool !== "select") setTool("select");
    select(id);
  }
  document.addEventListener("copy", function (e) {
    if (typing(e.target) || editingText) return;
    copySelection(e);
  });
  document.addEventListener("cut", function (e) {
    if (typing(e.target) || editingText || !canWrite) return;
    if (copySelection(e)) deleteSelected();
  });
  window.addEventListener("paste", function (e) {
    if (typing(e.target) || !e.clipboardData) return;
    if (pendingPaste) { clearTimeout(pendingPaste); pendingPaste = null; }
    var files = Array.prototype.filter.call(e.clipboardData.items || [], function (it) { return it.kind === "file"; })
      .map(function (it) { return it.getAsFile(); }).filter(Boolean);
    if (files.length) {
      e.preventDefault();
      var r = surfaceRect();
      addImages(files, r.left + r.width / 2, r.top + r.height / 2);
      return;
    }
    var text = e.clipboardData.getData("text/plain") || "";
    if (text.indexOf(CLIP_MARK) === 0) {
      e.preventDefault();
      var clip = null;
      try { clip = JSON.parse(text.slice(CLIP_MARK.length)); } catch (err) {}
      if (clip && Array.isArray(clip.items)) pasteItems(clip.items);
      return;
    }
    if (text) { e.preventDefault(); pasteText(text); return; }
    if (clipboard) { e.preventDefault(); pasteItems(clipboard.items); }
  });

  // ---------- crop mode: double-click an image ----------
  var crop = null;   // { id, el, full, win, ui, winEl, inner, drag }
  function enterCrop(el) {
    if (!canWrite || !el || kindOf(el) !== "image" || (el._data && el._data.locked) || uploadingIds.has(el._id)) return;
    if (crop) finishCrop(true);
    var b = copyBox(el._box), c = cropOf(el._data) || { x: 0, y: 0, w: 1, h: 1 };
    var full = { w: b.w / c.w, h: b.h / c.h };
    full.x = b.x - c.x * full.w; full.y = b.y - c.y * full.h;
    var ui = document.createElement("div");
    ui.className = "cropui";
    var src = el.currentSrc || el.src;
    var ghost = new Image(); ghost.className = "crop-ghost"; ghost.alt = ""; ghost.draggable = false; ghost.src = src;
    var winEl = document.createElement("div"); winEl.className = "crop-win";
    var clip = document.createElement("div"); clip.className = "crop-clip";
    var inner = new Image(); inner.alt = ""; inner.draggable = false; inner.src = src;
    clip.appendChild(inner);
    winEl.appendChild(clip);
    ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach(function (h) {
      var d = document.createElement("div"); d.className = "crop-h"; d.dataset.h = h;
      d.style.cursor = resizeCursorCss(HANDLE_ANGLE[h]);
      winEl.appendChild(d);
    });
    ui.appendChild(ghost); ui.appendChild(winEl);
    crop = { id: el._id, el: el, full: full, win: b, ui: ui, winEl: winEl, inner: inner, drag: null };
    layoutCrop();
    el.style.visibility = "hidden";
    boardsLayer.appendChild(ui);
    hideSelection();
    ui.addEventListener("pointerdown", cropDown);
    ui.addEventListener("pointermove", cropMove);
    ui.addEventListener("pointerup", cropUp);
    ui.addEventListener("pointercancel", cropUp);
    ui.addEventListener("dblclick", function (e) { e.stopPropagation(); e.preventDefault(); finishCrop(true); });
    ui.addEventListener("contextmenu", function (e) { e.stopPropagation(); e.preventDefault(); });
  }
  function layoutCrop() {
    var f = crop.full, w = crop.win, u = crop.ui.style, ws = crop.winEl.style, is = crop.inner.style;
    u.left = f.x + "px"; u.top = f.y + "px"; u.width = f.w + "px"; u.height = f.h + "px";
    ws.left = (w.x - f.x) + "px"; ws.top = (w.y - f.y) + "px"; ws.width = w.w + "px"; ws.height = w.h + "px";
    is.left = (f.x - w.x) + "px"; is.top = (f.y - w.y) + "px"; is.width = f.w + "px"; is.height = f.h + "px";
  }
  function cropDown(e) {
    if (e.button !== 0) return;
    e.stopPropagation(); e.preventDefault();
    try { crop.ui.setPointerCapture(e.pointerId); } catch (err) {}
    var h = e.target.closest && e.target.closest(".crop-h");
    crop.drag = { mode: h ? h.dataset.h : "move", w0: toWorld(e.clientX, e.clientY), win0: copyBox(crop.win) };
  }
  function cropMove(e) {
    if (!crop || !crop.drag) return;
    e.stopPropagation();
    var d = crop.drag, p = toWorld(e.clientX, e.clientY), dx = p.x - d.w0.x, dy = p.y - d.w0.y;
    var f = crop.full, o = d.win0, min = 8 / cam.s;
    var L = o.x, T = o.y, R = o.x + o.w, B = o.y + o.h;
    if (d.mode === "move") {
      L = Math.min(Math.max(o.x + dx, f.x), f.x + f.w - o.w); T = Math.min(Math.max(o.y + dy, f.y), f.y + f.h - o.h);
      R = L + o.w; B = T + o.h;
    } else {
      if (d.mode.indexOf("w") >= 0) L = Math.min(Math.max(o.x + dx, f.x), R - min);
      if (d.mode.indexOf("e") >= 0) R = Math.max(Math.min(R + dx, f.x + f.w), L + min);
      if (d.mode.indexOf("n") >= 0) T = Math.min(Math.max(o.y + dy, f.y), B - min);
      if (d.mode.indexOf("s") >= 0) B = Math.max(Math.min(B + dy, f.y + f.h), T + min);
    }
    crop.win = { x: L, y: T, w: R - L, h: B - T };
    layoutCrop();
  }
  function cropUp(e) {
    if (!crop || !crop.drag) return;
    e.stopPropagation();
    crop.drag = null;
    try { crop.ui.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  function finishCrop(commit) {
    if (!crop) return;
    var c = crop;
    crop = null;
    c.ui.remove();
    c.el.style.visibility = "";
    if (commit && els.get(c.id) === c.el) {
      var f = c.full, w = c.win, q = function (v) { return Math.round(v * 10000) / 10000; };
      var nc = { x: q((w.x - f.x) / f.w), y: q((w.y - f.y) / f.h), w: q(w.w / f.w), h: q(w.h / f.h) };
      var whole = nc.x <= 0.0001 && nc.y <= 0.0001 && nc.w >= 0.9999 && nc.h >= 0.9999;
      var b = c.el._box, nb = { x: r1(w.x), y: r1(w.y), w: r1(w.w), h: r1(w.h) };
      var same = Math.abs(nb.x - b.x) < 0.05 && Math.abs(nb.y - b.y) < 0.05 && Math.abs(nb.w - b.w) < 0.05 && Math.abs(nb.h - b.h) < 0.05;
      if (!same) {
        setField(c.id, { x: nb.x, y: nb.y, w: nb.w, h: nb.h, crop: whole ? null : nc });
        positionEl(c.el);
      }
    }
    select(c.id);
  }
  window.addEventListener("keydown", function (e) {
    if (!crop) return;
    if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); e.stopPropagation(); finishCrop(e.key === "Enter"); }
  }, true);
  document.addEventListener("pointerdown", function (e) { if (crop && !crop.ui.contains(e.target)) finishCrop(true); }, true);

  // ---------- right-click menu ----------
  var ctxMenu = document.getElementById("ctxmenu");
  var ctxAt = null;   // world point the menu was opened at
  var MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  function keys(k) { return MAC ? k : k.replace(/⌘/g, "Ctrl+").replace(/⇧/g, "Shift+").replace(/⌥/g, "Alt+"); }
  function copyToClipboard() {
    var items = serializeSelection();
    if (!items.length) return false;
    clipboard = { items: items };
    pasteRun = { key: "", n: 0 };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(CLIP_MARK + JSON.stringify(clipboard)).catch(function () {}); } catch (e) {}
    return true;
  }
  function pasteHere() {
    if (!clipboard || !clipboard.items.length || !canWrite) return;
    pasteItems(clipboard.items);
    // move what was just pasted so it's centred where the menu was opened
    var ids = selectedIds(), u = ids.length && unionBox(ids);
    if (!u || !ctxAt) return;
    var dx = r1(ctxAt.x - (u.x + u.w / 2)), dy = r1(ctxAt.y - (u.y + u.h / 2));
    if (!dx && !dy) return;
    withChildren(ids).forEach(function (id) { var el = els.get(id); if (el) saveMove(id, placeAt(el, originOf(el), dx, dy), 0); });
    adoptAfterMove(ids);   // joins whatever frame (or the canvas) is under that point
    updateSelection();
  }
  function duplicateSelection() {
    var dup = serializeSelection();
    if (dup.length && canWrite) { pasteRun = { key: "", n: 0 }; pasteItems(dup); }
  }
  function selectAll() {
    var ids = [];
    els.forEach(function (el, id) { if (!containerOf(el) && !(el._data && el._data.hidden) && !(el._data && el._data.locked)) ids.push(id); });
    if (ids.length) setMulti(ids);
  }
  function zoomToSelection() {
    var ids = selectedIds(), b = ids.length && unionBox(ids);
    if (!b) return;
    var r = surfaceRect(), pad = 64;
    var s = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min((r.width - pad * 2) / Math.max(1, b.w), (r.height - pad * 2) / Math.max(1, b.h))));
    animateTo({ x: r.width / 2 - (b.x + b.w / 2) * s, y: r.height / 2 - (b.y + b.h / 2) * s, s: s });
  }
  function ctxItems() {
    var ids = selectedIds(), has = ids.length > 0, w = canWrite;
    var one = ids.length === 1 && els.get(ids[0]);
    var grouped = has && ids.some(function (id) { var el = els.get(id); return el && el._data && el._data.group; });
    var allHidden = has && ids.every(function (id) { var el = els.get(id); return el && el._data.hidden; });
    var allLocked = has && ids.every(function (id) { var el = els.get(id); return el && el._data.locked; });
    var canPaste = w && !!(clipboard && clipboard.items.length);
    if (!has) return [
      { label: "Paste here", keys: "⌘V", on: canPaste, run: pasteHere },
      { label: "Select all", keys: "⌘A", on: els.size > 0, run: selectAll },
      "-",
      { label: "Zoom to fit", keys: "1", on: true, run: fitAll },
      { label: "Zoom to 100%", keys: "0", on: true, run: function () { document.getElementById("zoom-reset").click(); } },
      "-",
      { label: layersEl.hidden ? "Show sidebar" : "Hide sidebar", keys: "⌘\\", on: true, run: function () { setLayersOpen(layersEl.hidden); } }
    ];
    var list = [
      { label: "Copy", keys: "⌘C", on: true, run: copyToClipboard },
      { label: "Cut", keys: "⌘X", on: w, run: function () { if (copyToClipboard()) deleteSelected(); } },
      { label: "Paste here", keys: "⌘V", on: canPaste, run: pasteHere },
      { label: "Duplicate", keys: "⌘D", on: w, run: duplicateSelection },
      { label: "Delete", keys: "⌫", on: w, run: deleteSelected },
      "-",
      { label: "Zoom to selection", keys: "⇧2", on: true, run: zoomToSelection },
      "-",
      { label: "Group selection", keys: "⌘G", on: w && ids.length > 1, run: groupSelection },
      { label: "Ungroup", keys: "⇧⌘G", on: w && grouped, run: ungroupSelection },
      { label: one && one._isContainer && !isFlexFrame(one) ? "Add flex layout" : "Wrap in flex", keys: "⇧A", on: w && !(one && isFlexFrame(one)), run: addFlex },
      "-",
      { label: "Create component", keys: "⌥⌘K", on: w && !ids.some(function (id) { var e = els.get(id); return e && e._virtual; }) && !(one && (isMain(one) || isInstance(one) || isSet(one))), run: createComponent },
      "-",
      { label: "Bring to front", keys: "⇧⌘]", on: w, run: function () { restack("front"); } },
      { label: "Bring forward", keys: "⌘]", on: w, run: function () { restack("forward"); } },
      { label: "Send backward", keys: "⌘[", on: w, run: function () { restack("backward"); } },
      { label: "Send to back", keys: "⇧⌘[", on: w, run: function () { restack("back"); } },
      "-",
      { label: allHidden ? "Show" : "Hide", keys: "⇧⌘H", on: w, run: function () { toggleFlag(selectedIds(), "hidden"); } },
      { label: allLocked ? "Unlock" : "Lock", keys: "⇧⌘L", on: w, run: function () { toggleFlag(selectedIds(), "locked"); } }
    ];
    // the outermost selected objects (a box selection also picks up what's inside them)
    var outer = ids.filter(function (id) { for (var c = containerOf(els.get(id)); c; c = containerOf(c)) if (ids.indexOf(c._id) >= 0) return false; return true; });
    if (outer.length > 1 && outer.every(function (id) { var e = els.get(id); return isMain(e) && !setOfMain(id); })) list.splice(list.indexOf("-", 12) + 1, 0, { label: "Combine as variants", keys: "", on: w, run: function () { combineAsVariants(outer); } }, "-");
    if (one && (isSet(one) || (isMain(one) && setOfMain(one._id)) || isMain(one))) list.splice(list.indexOf("-", 12) + 1, 0, { label: "Add variant", keys: "", on: w, run: function () { addVariant(one._id); } }, "-");
    if (one && isInstance(one)) {
      var changed = Object.keys(one._rec.overrides || {}).length > 0 || Object.keys(one._rec.propValues || {}).length > 0, inst = one;
      var items = [{ label: "Go to main component", keys: "", on: !!mainRecord(one._rec.instanceOf), run: function () { goToMain(inst); } }];
      if (changed) items.push({ label: "Reset instance", keys: "", on: w, run: function () { resetOverrides(inst); } });
      items.push({ label: "Detach instance", keys: "⌥⌘B", on: w, run: function () { detachInstance(inst._id); } });
      items.push("-");
      list.splice.apply(list, [list.indexOf("-", 12) + 1, 0].concat(items));
    }
    if (one && one._virtual) list.splice(list.indexOf("-", 12) + 1, 0, { label: "Select instance", keys: "", on: true, run: function () { select(one._virtual.root); } });
    if (one && kindOf(one) === "image") list.splice(6, 0, { label: "Crop image", keys: "", on: w && !(one._data && one._data.locked), run: function () { enterCrop(one); } });
    if (one && kindOf(one) === "image" && one.dataset.asset) {
      list.push("-", { label: "Open image in new tab", keys: "", on: true, run: function () { window.open(one.currentSrc || one.src, "_blank", "noopener"); } });
    }
    return list;
  }
  function openCtxMenu(clientX, clientY) {
    ctxMenu.textContent = "";
    var items = ctxItems(), lastSep = true;
    items.forEach(function (it, i) {
      if (it === "-") {
        if (lastSep || i === items.length - 1) return;
        var sep = document.createElement("div"); sep.className = "ctx-sep"; sep.setAttribute("role", "separator");
        ctxMenu.appendChild(sep); lastSep = true; return;
      }
      lastSep = false;
      var b = document.createElement("button");
      b.type = "button"; b.className = "ctx-item"; b.setAttribute("role", "menuitem");
      if (!it.on) b.setAttribute("aria-disabled", "true");
      var t = document.createElement("span"); t.textContent = it.label; b.appendChild(t);
      if (it.keys) { var k = document.createElement("kbd"); k.textContent = keys(it.keys); b.appendChild(k); }
      b.addEventListener("click", function () { if (!it.on) return; closeCtxMenu(); it.run(); });
      ctxMenu.appendChild(b);
    });
    ctxMenu.hidden = false;
    var mw = ctxMenu.offsetWidth, mh = ctxMenu.offsetHeight;
    ctxMenu.style.left = Math.max(8, Math.min(clientX, window.innerWidth - mw - 8)) + "px";
    ctxMenu.style.top = Math.max(8, Math.min(clientY, window.innerHeight - mh - 8)) + "px";
    var first = ctxMenu.querySelector('.ctx-item:not([aria-disabled="true"])');
    if (first) first.focus({ preventScroll: true });
  }
  function closeCtxMenu() { ctxMenu.hidden = true; }
  // ---------- Hyspace menu (the logo), and updating to a newer editor ----------
  // Both are stamped when the page is published (a copy straight from git has neither):
  // HYSPACE_VERSION is the release number, HYSPACE_BUILD the date and commit it was built from
  var HYSPACE_VERSION = "0.0.3";
  var HYSPACE_BUILD = "2026.12.05 (397f712)";
  var appMenu = document.getElementById("appmenu"), appMenuBtn = null;
  var update = { checked: false, found: [], newest: null, busy: false, error: "" };   // found: releases newer than this one, newest last
  function checkForUpdate() {}
  function installUpdate() {}
  function semver(v) { var m = /^(\d+)\.(\d+)\.(\d+)$/.exec(v || ""); return m ? [+m[1], +m[2], +m[3]] : null; }
  function semverNewer(a, b) { for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; }
  function closeAppMenu() {
    if (appMenu.hidden) return;
    appMenu.hidden = true;
    if (appMenuBtn) appMenuBtn.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", appMenuOutside, true);
    window.removeEventListener("keydown", appMenuKeys, true);
  }
  function appMenuOutside(e) { if (!appMenu.contains(e.target) && !(appMenuBtn && appMenuBtn.contains(e.target))) closeAppMenu(); }
  function appMenuKeys(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeAppMenu(); if (appMenuBtn) appMenuBtn.focus(); } }
  function menuSep() { var sep = document.createElement("div"); sep.className = "ctx-sep"; sep.setAttribute("role", "separator"); appMenu.appendChild(sep); }
  function menuItem(label, run, disabled) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "ctx-item"; b.setAttribute("role", "menuitem");
    if (disabled) b.setAttribute("aria-disabled", "true");
    var t = document.createElement("span"); t.textContent = label; b.appendChild(t);
    b.addEventListener("click", function () { if (!disabled) run(); });
    appMenu.appendChild(b);
    return b;
  }
  function renderAppMenu() {
    appMenu.textContent = "";
    var stamped = !!semver(HYSPACE_VERSION);
    var ver = document.createElement("div"); ver.className = "app-ver"; ver.setAttribute("role", "none");
    var nm = document.createElement("b"); nm.textContent = "Hyspace";
    var v = document.createElement("span"); v.textContent = stamped ? "Version " + HYSPACE_VERSION : "Development copy (not stamped)";
    ver.appendChild(nm); ver.appendChild(v);
    if (stamped && HYSPACE_BUILD.indexOf("__") !== 0) { var bd = document.createElement("span"); bd.textContent = "Build " + HYSPACE_BUILD; ver.appendChild(bd); }
    appMenu.appendChild(ver);
    if (stamped && update.newest) {
      menuSep();
      var box = document.createElement("div"); box.className = "app-update"; box.setAttribute("role", "none");
      var h = document.createElement("b"); h.textContent = "Hyspace " + update.newest.version + " is available";
      box.appendChild(h);
      update.found.slice().reverse().slice(0, 4).forEach(function (r) {
        var p = document.createElement("p");
        var vv = document.createElement("strong"); vv.textContent = r.version + " "; p.appendChild(vv);
        p.appendChild(document.createTextNode(String(r.notes || "").slice(0, 600)));
        box.appendChild(p);
      });
      if (update.error) { var er = document.createElement("p"); er.className = "app-err"; er.textContent = update.error; box.appendChild(er); }
      else if (!canWrite || snapshotMode) { var ro = document.createElement("p"); ro.className = "app-err"; ro.textContent = "Only the owner or an editor of this artifact can update it."; box.appendChild(ro); }
      appMenu.appendChild(box);
      var ub = menuItem(update.busy ? "Updating…" : "Update to " + update.newest.version, installUpdate, update.busy || !canWrite || snapshotMode);
      ub.classList.add("app-update-btn");
    }
  }
  function openAppMenu(btn) {
    if (!appMenu.hidden && appMenuBtn === btn) { closeAppMenu(); return; }
    closeAppMenu(); closeCtxMenu();
    appMenuBtn = btn;
    renderAppMenu();
    appMenu.hidden = false;
    var r = btn.getBoundingClientRect();
    appMenu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - appMenu.offsetWidth - 8)) + "px";
    appMenu.style.top = (r.bottom + 6) + "px";
    btn.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", appMenuOutside, true);
    window.addEventListener("keydown", appMenuKeys, true);
  }
  setTimeout(checkForUpdate, 4000);   // after the canvas has loaded
  document.querySelectorAll(".logo-btn").forEach(function (b) { b.addEventListener("click", function () { openAppMenu(b); }); });
  // The edition the hosting page names (self.HYSPACE_EDITION), beside the logo in the sidebar
  (function () {
    var ed = typeof self.HYSPACE_EDITION === "string" ? self.HYSPACE_EDITION.trim().slice(0, 40) : "";
    var logo = ed && document.querySelector(".side-head .logo-btn");
    if (!logo) return;
    var badge = document.createElement("span"); badge.className = "edition"; badge.textContent = ed;
    logo.insertAdjacentElement("afterend", badge);
  })();
  surface.addEventListener("contextmenu", function (e) {
    var t = e.target;
    if (editingText || (t.closest && (t.closest(".rail") || t.closest(".pagebar") || t.closest(".pagemenu") || t.closest(".picker") || t.closest(".editing") || t.closest(".ctxmenu")))) return;
    e.preventDefault();
    if (liveBoard) setLive(null);
    ctxAt = toWorld(e.clientX, e.clientY);
    var hit = tool === "select" || tool === "hand" ? pickInInstance(hitTest(e.clientX, e.clientY)) : null;
    if (hit && selectedIds().indexOf(hit) < 0) {
      var g = groupOf(hit);
      if (g.length > 1) setMulti(g); else select(hit);
    } else if (!hit && tool === "select") {
      select(null);
    }
    openCtxMenu(e.clientX, e.clientY);
  });
  ctxMenu.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  ctxMenu.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(ctxMenu.querySelectorAll('.ctx-item:not([aria-disabled="true"])'));
    var i = items.indexOf(document.activeElement);
    e.stopPropagation();
    if (e.key === "Escape" || e.key === "Tab") { e.preventDefault(); closeCtxMenu(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
  });
  document.addEventListener("pointerdown", function (e) { if (!ctxMenu.hidden && !ctxMenu.contains(e.target)) closeCtxMenu(); }, true);
  surface.addEventListener("wheel", closeCtxMenu, { passive: true });
  window.addEventListener("blur", closeCtxMenu);
  window.addEventListener("resize", closeCtxMenu);

  // ---------- keyboard ----------
  function typing(t) { return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); }
  window.addEventListener("keydown", function (e) {
    if (typing(e.target)) return;
    if (pen && penKeys(e)) return;
    if (vedit && veditKeys(e)) return;
    // ⌥⌘K makes a component, ⌥⌘B detaches an instance (as in Figma)
    if ((e.metaKey || e.ctrlKey) && e.altKey && !e.shiftKey && e.code === "KeyK" && canWrite) { e.preventDefault(); createComponent(); return; }
    if ((e.metaKey || e.ctrlKey) && e.altKey && !e.shiftKey && e.code === "KeyB" && canWrite) { e.preventDefault(); var dEl = selectedId && els.get(selectedId); if (isInstance(dEl)) detachInstance(selectedId); return; }
    if (e.altKey && !e.metaKey && !e.ctrlKey && canWrite && !(e.target && e.target.closest && e.target.closest(".layers-list"))) {
      // Figma's align and distribute shortcuts (by key position, since Option changes the letter on a Mac)
      var ac = { KeyA: "left", KeyD: "right", KeyH: "hcenter", KeyW: "top", KeyS: "bottom", KeyV: "vcenter" }[e.code];
      if (e.shiftKey && (e.code === "KeyH" || e.code === "KeyV")) { e.preventDefault(); distribute(e.code === "KeyH" ? "h" : "v"); return; }
      if (e.shiftKey && e.code === "KeyA") { e.preventDefault(); removeFlex(); return; }
      if (ac && !e.shiftKey) { e.preventDefault(); align(ac); return; }
      return;
    }
    if (e.altKey) return;
    if ((e.key === "Delete" || e.key === "Backspace") && (selectedId || multi.length) && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      deleteSelected();
      return;
    }
    if (e.target && e.target.closest && e.target.closest(".layers-list")) return;   // the layers tree handles its own keys
    if (e.code === "Space" && !e.repeat && !(e.target && e.target.closest && e.target.closest("button"))) {
      spaceHeld = true; updateCursor(); e.preventDefault(); return;
    }
    if (e.key === "Escape" && liveBoard) { setLive(null); return; }
    if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "z" || (e.ctrlKey && e.key.toLowerCase() === "y"))) {
      e.preventDefault();
      if (e.key.toLowerCase() === "y" || e.shiftKey) redo(); else undo();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.code === "Backslash") { e.preventDefault(); setLayersOpen(layersEl.hidden); return; }
    if ((e.metaKey || e.ctrlKey) && (e.code === "BracketRight" || e.code === "BracketLeft") && canWrite) {
      e.preventDefault();
      restack(e.code === "BracketRight" ? (e.shiftKey ? "front" : "forward") : (e.shiftKey ? "back" : "backward"));
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.code === "KeyG" && canWrite) { e.preventDefault(); if (e.shiftKey) ungroupSelection(); else groupSelection(); return; }
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.code === "KeyH" || e.code === "KeyL") && canWrite) {
      e.preventDefault(); toggleFlag(selectedIds(), e.code === "KeyH" ? "hidden" : "locked"); return;
    }
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey) {
      var ck = e.key.toLowerCase();
      if (ck === "c" || ck === "x") {
        // the copy/cut event writes the system clipboard; keep a page copy too in case it doesn't fire
        var snap = serializeSelection();
        if (snap.length) { clipboard = { items: snap }; pasteRun = { key: "", n: 0 }; }
        return;
      }
      if (ck === "v" && canWrite) {
        // if no paste event arrives (some browsers only send it to editable fields), paste the page copy
        pendingPaste = setTimeout(function () { if (pendingPaste && clipboard) pasteItems(clipboard.items); pendingPaste = null; }, 80);
        return;
      }
      if (ck === "a") { e.preventDefault(); selectAll(); return; }
      if (ck === "d" && canWrite) {
        var dup = serializeSelection();
        if (dup.length) { e.preventDefault(); pasteRun = { key: "", n: 0 }; pasteItems(dup); }
        return;
      }
    }
    if (e.key === "Escape" && multi.length) { select(null); return; }
    if (e.key === "Escape" && selectedId) { select(selectedNode !== null ? selectedId : null); return; }
    if (e.metaKey || e.ctrlKey) return;
    if (e.key === "Enter" && selectedId && canWrite && isVector(els.get(selectedId)) && !vedit) { e.preventDefault(); vectorEdit(els.get(selectedId)); return; }
    if (e.key === "Enter" && selectedId && canWrite) {
      var sel = els.get(selectedId);
      var tn = sel && sel._isFrame && (selectedNode !== null ? sel._byId[selectedNode] : sel._loose && sel._nodes.find(function (m) { return m.p === -1; }));
      if (tn && tn.t === "text") { e.preventDefault(); editText(sel, tn.i, false); return; }
    }
    if ((selectedId || multi.length) && canWrite && /^Arrow(Up|Down|Left|Right)$/.test(e.key)) {
      e.preventDefault();
      var step = (e.shiftKey ? 10 : 1);
      nudgeSelected(e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0,
                    e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0);
      return;
    }
    var k = e.key.toLowerCase();
    if (e.shiftKey && e.code === "Digit2") { e.preventDefault(); zoomToSelection(); return; }
    if (k === "a" && e.shiftKey && canWrite) { e.preventDefault(); addFlex(); return; }
    if (k === "l" && canWrite) setTool(e.shiftKey ? "arrow" : "line");
    else if (k === "f" && canWrite) setTool("container");
    else if (k === "o" && canWrite) setTool("ellipse");
    else if (k === "v" && canWrite) setTool("select");
    else if (k === "r" && canWrite) setTool("rect");
    else if (k === "p" && canWrite) setTool(e.shiftKey ? "pencil" : "pen");
    else if (k === "t" && canWrite) setTool("text");
    else if (k === "h") setTool("hand");
    else if (k === "+" || k === "=") zoomCenter(1.25);
    else if (k === "-" || k === "_") zoomCenter(0.8);
    else if (k === "0") document.getElementById("zoom-reset").click();
    else if (k === "1") fitAll();
  });
  window.addEventListener("keyup", function (e) {
    if (e.code === "Space") { spaceHeld = false; updateCursor(); }
  });
  window.addEventListener("blur", function () { spaceHeld = false; updateCursor(); });

  applyCamera();
  updateCursor();
  updateCount();
})();
