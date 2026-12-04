/* Luna-style window + dialog helpers (own implementation; keeps .window so existing z-index/minimize CSS applies). */
window.XP = (function ($) {
  var zTop = 3000;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function front($w) { zTop++; $w.css("z-index", zTop); }
  function titleBar(icon, title, full) {
    return '<div class="xp-tb">' + (icon ? '<img class="xp-ti" src="' + icon + '" alt="">' : "") + '<span class="xp-tt">' + esc(title) + '</span><span class="xp-tc">' +
      (full ? '<button type="button" class="xp-min" title="Minimize"></button><button type="button" class="xp-max" title="Maximize"></button>' : "") +
      '<button type="button" class="xp-x" title="Close"></button></span></div>';
  }
  function createWindow(o) {
    var id = o.id;
    var $w = $('<div class="window xpwin" id="' + id + 'Window" title="' + id + '"></div>').css({
      width: o.width || 600, height: o.height || 420, left: o.left || 160, top: o.top || 50,
    });
    $w.append(titleBar(o.icon, o.title, true));
    $('<div class="xpbody"></div>').append(o.content).appendTo($w);
    $("#page-wrap").append($w);
    var $t = $('<li class="xptab openTab" title="' + id + '" id="open' + id + '"><a>' + esc(o.title) + "</a></li>").appendTo("#openprograms");
    $t.find("a").css("background-image", "url(" + (o.icon || "") + ")");
    function close() { $w.remove(); $t.remove(); if (o.onClose) o.onClose(); }
    function minimize() { $w.addClass("minimized"); $t.removeClass("openTab"); }
    function restore() { $w.removeClass("minimized closedWind"); $t.addClass("openTab"); front($w); }
    function toggleMax() { $w.toggleClass("fullScreen"); }
    $w.on("mousedown", function () { front($w); });
    $w.find(".xp-x").on("click", function () { if (o.beforeClose && o.beforeClose(close) === false) return; close(); });
    $w.find(".xp-min").on("click", minimize);
    $w.find(".xp-max").on("click", toggleMax);
    $w.find(".xp-tb").on("dblclick", toggleMax);
    $t.on("click", function () {
      if ($w.hasClass("minimized")) restore();
      else if (+$w.css("z-index") < zTop) front($w);
      else minimize();
    });
    $w.draggable({ handle: ".xp-tb", cancel: "button" });
    front($w);
    return { el: $w, close: close, restore: restore };
  }
  // o: {title, icon, text | html, buttons:[{label, primary, cb($dialog)}]}; cb returning false keeps it open.
  function dialog(o) {
    var $m = $('<div class="xpmodal"></div>');
    var $d = $('<div class="xpdlg"></div>').appendTo($m);
    $d.append(titleBar(null, o.title || "Outlook Express", false));
    var $b = $('<div class="xpdb"></div>').appendTo($d);
    if (o.icon) $b.append('<img class="xpdi" src="' + o.icon + '" alt="">');
    var $c = $('<div class="xpdc"></div>').appendTo($b);
    if (o.html) $c.append(o.html); else $c.append($("<p></p>").text(o.text || ""));
    var $f = $('<div class="xpdf"></div>').appendTo($d);
    function close() { $m.remove(); }
    (o.buttons || []).forEach(function (bt) {
      $('<button type="button" class="xpbtn"></button>').text(bt.label).toggleClass("def", !!bt.primary)
        .on("click", function () { if (bt.cb && bt.cb($d) === false) return; close(); }).appendTo($f);
    });
    $d.find(".xp-x").on("click", close);
    $("body").append($m);
    $d.find("input:first, button.def").first().trigger("focus");
    return { el: $d, close: close };
  }
  function alert(text, title) { return dialog({ title: title, text: text, buttons: [{ label: "OK", primary: true }] }); }
  function confirm(text, title, yes) {
    return dialog({ title: title, text: text, buttons: [{ label: "Yes", primary: true, cb: yes }, { label: "No" }] });
  }
  function menu($anchor, items, pick) {
    $(".xpmenu").remove();
    var off = $anchor.offset(), $m = $('<div class="xpmenu"></div>').css({ left: off.left, top: off.top + $anchor.outerHeight() });
    function away(e) { if (!$(e.target).closest(".xpmenu").length) { $m.remove(); $(document).off("mousedown", away); } }
    items.forEach(function (it) {
      $('<div class="mi"></div>').html("<b>" + (it.on ? "&bull;" : "") + "</b>" + esc(it.label))
        .on("click", function () { $m.remove(); $(document).off("mousedown", away); pick(it); }).appendTo($m);
    });
    $("body").append($m);
    setTimeout(function () { $(document).on("mousedown", away); }, 0);
  }
  return { apps: {}, menu: menu, esc: esc, createWindow: createWindow, dialog: dialog, alert: alert, confirm: confirm };
})(jQuery);
