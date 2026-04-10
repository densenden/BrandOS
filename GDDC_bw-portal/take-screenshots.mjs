import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = __dirname;
const OUT  = path.join(BASE, 'assets/screenshots');

const shots = [
  // Portal
  { id: 'A01_public-landing',      file: 'portal/public-landing.html' },
  { id: 'A02_login',               file: 'portal/login.html' },
  { id: 'A03_dashboard-admin',     file: 'portal/dashboard.html' },
  { id: 'A04_dozenten-liste',      file: 'portal/dozenten-liste.html' },
  { id: 'A05_dozenten-detail',     file: 'portal/dozenten-detail.html' },
  { id: 'A06_dozenten-upload',     file: 'portal/dozenten-upload.html' },
  { id: 'A07_feinkonzepte-kanban', file: 'portal/feinkonzepte-kanban.html' },
  { id: 'A08_feinkonzept-detail',  file: 'portal/feinkonzept-detail.html' },
  { id: 'A09_seminarunterlagen',   file: 'portal/seminarunterlagen.html' },
  { id: 'A10_dozentenhandbuch',    file: 'portal/dozentenhandbuch.html' },
  { id: 'A11_mail-center',         file: 'portal/mail-center.html' },
  { id: 'A12_audit-log',           file: 'portal/audit-log.html' },
  { id: 'A13_rollen-rechte',       file: 'portal/rollen-rechte.html' },
  { id: 'A14_einstellungen-dsgvo', file: 'portal/einstellungen-dsgvo.html' },
  // LMS
  { id: 'B01_lms-login',              file: 'lms/login.html' },
  { id: 'B02_teilnehmer-dashboard',   file: 'lms/teilnehmer-dashboard.html' },
  { id: 'B03_kurskatalog',            file: 'lms/kurskatalog.html' },
  { id: 'B04_kurs-ansicht',           file: 'lms/kurs-ansicht.html' },
  { id: 'B05_lerneinheit-player',     file: 'lms/lerneinheit-player.html' },
  { id: 'B06_interaktive-uebung',     file: 'lms/interaktive-uebung.html' },
  { id: 'B07_pruefungstrainer',       file: 'lms/pruefungstrainer.html' },
  { id: 'B08_zwischentest',           file: 'lms/zwischentest.html' },
  { id: 'B09_abschlusstest',          file: 'lms/abschlusstest.html' },
  { id: 'B10_mein-fortschritt',       file: 'lms/mein-fortschritt.html' },
  { id: 'B11_zertifikate',            file: 'lms/zertifikate.html' },
  { id: 'B12_dozent-gruppen',         file: 'lms/dozent-gruppen.html' },
  { id: 'B13_kursadmin-baukasten',    file: 'lms/kursadmin-baukasten.html' },
  { id: 'B14_supervisor-kpi',         file: 'lms/supervisor-kpi.html' },
  { id: 'B15_dsgvo-center',           file: 'lms/dsgvo-center.html' },
  { id: 'B16_a2-pruefung-lba-hinweis', file: 'lms/a2-pruefung-lba-hinweis.html' },
  // Mail templates
  { id: 'M01_neuer-dozent',           file: 'assets/mails/neuer-dozent.html' },
  { id: 'M02_dozent-geaendert',       file: 'assets/mails/dozent-geaendert.html' },
  { id: 'M03_qualifikationsnachweis', file: 'assets/mails/qualifikationsnachweis-hochgeladen.html' },
  { id: 'M04_zertifikat-ablauf',      file: 'assets/mails/zertifikat-laeuft-ab.html' },
  { id: 'M05_feinkonzept-neu',        file: 'assets/mails/feinkonzept-neu.html' },
  { id: 'M06_feinkonzept-geaendert',  file: 'assets/mails/feinkonzept-geaendert.html' },
  { id: 'M07_feinkonzept-geprueft',   file: 'assets/mails/feinkonzept-geprueft.html' },
  { id: 'M08_feinkonzept-freigabe',   file: 'assets/mails/feinkonzept-freigabe.html' },
  { id: 'M09_dozentenhandbuch-neu',   file: 'assets/mails/dozentenhandbuch-neue-version.html' },
  { id: 'M10_seminarunterlage',       file: 'assets/mails/seminarunterlage-neu.html' },
  { id: 'M11_rollenaenderung',        file: 'assets/mails/rollenaenderung.html' },
  { id: 'M12_login-anomalie',         file: 'assets/mails/login-anomalie.html' },
];

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });

let ok = 0, fail = 0;

for (const s of shots) {
  const url  = `file://${path.join(BASE, s.file)}`;
  const dest = path.join(OUT, `${s.id}.png`);
  try {
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
    await page.screenshot({ path: dest, clip: { x: 0, y: 0, width: 1440, height: 1000 } });
    console.log(`  ✓  ${s.id}.png`);
    ok++;
  } catch (e) {
    console.error(`  ✗  ${s.id}  — ${e.message}`);
    fail++;
  }
}

await browser.close();
console.log(`\nDone: ${ok} ok, ${fail} failed → ${OUT}`);
