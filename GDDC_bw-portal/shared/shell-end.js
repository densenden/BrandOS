/* shell-end.js — Schließt .bw-main + .bw-shell und schreibt den Footer.
   Verwendung: direkt nach </main>, vor nav.js
*/
document.write(
  '<\/div>'   // .bw-main
  + '<\/div>' // .bw-shell
  + '<footer class="bw-footer"><div class="bw-footer-inner">'
  +   '<div class="bw-footer-links"><a href="#">Impressum<\/a><span class="bw-footer-sep">\xB7<\/span><a href="#">Datenschutz<\/a><span class="bw-footer-sep">\xB7<\/span><a href="#">AGB<\/a><\/div>'
  +   '<div class="bw-footer-meta">'
  +     '<span class="bw-vs-nfd-badge">VS-NfD-geeignet<\/span>'
  +     '<span>v0.1.0-demo<\/span>'
  +     '<span style="display:inline-flex;align-items:center;gap:8px;">'
  +       '<span class="bw-footer-brand-pill"><img src="../shared/logos/Schengen_C.svg" alt="GDDC" style="height:14px;filter:brightness(0) invert(1);"><\/span>'
  +       '<span style="font-size:14px;font-weight:650;color:var(--bw-text);letter-spacing:-.01em;">Academy<\/span>'
  +     '<\/span>'
  +   '<\/div>'
  + '<\/div><\/footer>'
);
