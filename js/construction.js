/* Under-construction page: one XP window, a taskbar tab, a clock, and inert desktop icons. */
(function ($) {
  var ICON = "images/apps/xp_webpage_icon_32.png", W = 440, H = 232, win = null, timer = null;
  var MSGS = ["Starting Outlook Express...", "Warming up Command Prompt...", "Tuning Winamp...", "Polishing the desktop..."];
  var HTML = '<div class="uc"><div class="uc-top"><img src="' + ICON + '" alt=""><div><h3>This site is under construction</h3><p>My portfolio is being built as a Windows XP desktop. A few programs are still loading, so please check back soon.</p></div></div>' +
    '<div class="uc-prog"><div class="uc-bar"><i></i></div><p id="ucMsg">' + MSGS[0] + '</p></div><div class="uc-btns"><button type="button" class="xpbtn def" id="ucOk">OK</button></div></div>';
  function openWin() {
    if (win) { win.restore(); return; }
    var w = Math.min(W, $(window).width() - 20);
    win = XP.createWindow({ id: "construction", title: "Site Under Construction", icon: ICON, width: w, height: H,
      left: Math.max(10, ($(window).width() - w) / 2), top: Math.max(10, ($(window).height() - H) / 2 - 40), content: HTML,
      onClose: function () { win = null; clearInterval(timer); } });
    var i = 0, $m = win.el.find("#ucMsg");
    win.el.find("#ucOk").on("click", function () { win.close(); });
    timer = setInterval(function () { i = (i + 1) % MSGS.length; $m.text(MSGS[i]); }, 2400);
  }
  function tick() {
    var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    $("#clock").text(p(d.getHours()) + ":" + p(d.getMinutes()));
  }
  $(function () {
    $("#startbutton a").on("click", function () { XP.alert("The Start menu is still under construction.", "Start"); });
    $("#quick_desktop a").on("click", function () { if (win) win.el.find(".xp-min").trigger("click"); });
    var $uc = $('<li id="uc_icon"><a><span>Under Construction</span></a></li>').appendTo("#main_icons");
    $uc.find("a").css({ "background-image": "url(" + ICON + ")", "background-size": "32px 32px", "background-position": "50% 9px" }).on("dblclick", openWin);
    $("#main_icons li").not($uc).find("a").on("dblclick", function () { XP.alert("This part of the site is still under construction.", $(this).text()); });
    $("#main_icons a").on("click", function () { $("#main_icons a").removeClass("szel"); $(this).addClass("szel"); });
    openWin(); tick(); setInterval(tick, 1000);
    try { $("#main_icons li").draggable(); } catch (e) {}
  });
})(jQuery);
