/* shell-end.js — Schließt .bw-main + .bw-shell und schreibt den Footer.
   Verwendung: direkt nach </main>, vor nav.js
*/
document.write(
  '<\/div>'  // .bw-main
  + '<footer class="bw-footer"><div class="bw-footer-inner">'
  +   '<div class="bw-footer-links"><a href="#">Impressum<\/a><span class="bw-footer-sep">\xB7<\/span><a href="#">Datenschutz<\/a><\/div>'
  +   '<div class="bw-footer-meta"><span class="bw-vs-nfd-badge">VS-NfD-geeignet<\/span><span>v0.1.0-demo<\/span><\/div>'
  + '<\/div><\/footer>'
  + '<\/div>'  // .bw-shell
);
