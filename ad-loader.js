/* Starts the ad code of slots that sit in a template next to a .ad-slot,
   but only for slots that are actually visible at the current screen width.
   (The desktop sidebar slot and the mobile inline slot are never visible together;
   running AdSense code inside a hidden container causes "No slot size for availableWidth=0".) */
(function () {
  'use strict';
  var tpls = document.querySelectorAll('template[data-ad-unit]');
  if (!tpls.length) return;

  function run(frag, slot) {
    var scripts = frag.querySelectorAll('script');
    for (var i = 0; i < scripts.length; i++) {
      var fresh = document.createElement('script');
      for (var a = 0; a < scripts[i].attributes.length; a++) {
        fresh.setAttribute(scripts[i].attributes[a].name, scripts[i].attributes[a].value);
      }
      fresh.text = scripts[i].text;
      scripts[i].parentNode.replaceChild(fresh, scripts[i]);
    }
    slot.appendChild(frag);
  }

  function activate() {
    for (var i = 0; i < tpls.length; i++) {
      var t = tpls[i];
      if (t.getAttribute('data-ad-done')) continue;
      var slot = t.previousElementSibling;
      if (!slot || !slot.getClientRects().length) continue;
      t.setAttribute('data-ad-done', '1');
      run(document.importNode(t.content, true), slot);
    }
  }

  activate();
  if (window.matchMedia) {
    var mq = window.matchMedia('(min-width: 1100px)');
    if (mq.addEventListener) mq.addEventListener('change', activate);
    else if (mq.addListener) mq.addListener(activate);
  }
})();
