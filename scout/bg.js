// Scout's moving backgrounds: one quiet layer behind the app, each screen with its own style.
// It only draws behind things (it never takes a tap), it is off with the phone's "reduce motion", and Settings has a switch.
(function (g) {
  'use strict';
  function html(style, o) {
    o = o || {}; const W = o.W || 412, H = o.H || 860;
    if (style === 'trails1') return g.SCOUTAI.trails(W, H, 1);
    if (style === 'trails2') return g.SCOUTAI.trails(W, H, 2);
    if (style === 'glow') return '<div class="gridp"></div><div class="glow"></div>';
    if (style === 'flow') {
      const r = o.tl; if (!r) return '';
      let d = ''; for (let i = 0; i < 7; i++) d += '<i class="fd" style="animation-delay:-' + (i * 1.3).toFixed(1) + 's"></i>';
      return '<div class="flowbox" style="top:' + Math.round(r.top) + 'px;height:' + Math.round(r.height) + 'px;--h:' + Math.round(r.height) + 'px">' + d + '</div>';
    }
    return '';
  }
  g.SCOUTBG = { html };
})(typeof self !== 'undefined' ? self : globalThis);
