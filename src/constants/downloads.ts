/**
 * Desktop apps schools download from /downloads.
 *
 * The files are NOT in this repo (too big). They live on the server in
 * ~/htdocs/schola-websites/installers/, which every deploy links in as /installers
 * (see .github/workflows/deploy.yml). To publish a new version:
 *   1. bump the version and build: Exam Centre `npm run dist` (release/ gets the .exe,
 *      .blockmap and latest.yml); Kiosk `npm run release` (release/ gets the .exe and
 *      kiosk-latest.json, signed with the key in ~/.tauri);
 *   2. upload all of those files to that folder. latest.yml and kiosk-latest.json are
 *      what installed apps check to update themselves: upload them LAST, after the .exe;
 *   3. update version, size and sha256 here (sha256sum <file>), then deploy.
 */
export interface DesktopApp {
  id: 'exam-centre' | 'exam-kiosk'
  name: string
  version: string
  file: string
  /** Bytes. */
  size: number
  sha256: string
  releasedAt: string
}

export const EXAM_CENTRE: DesktopApp = {
  id: 'exam-centre',
  name: 'Schola Exam Centre',
  version: '0.1.2',
  file: 'schola-exam-centre-setup-0.1.2.exe',
  size: 124_561_139,
  sha256: 'fe142802b29d697adc774be04e145425881ac402c4e84949cf45740475274dd4',
  releasedAt: '2026-12-14',
}

export const EXAM_KIOSK: DesktopApp = {
  id: 'exam-kiosk',
  name: 'Schola Exam Kiosk',
  version: '0.1.0',
  file: 'schola-exam-kiosk-setup-0.1.0.exe',
  size: 3_807_776,
  sha256: '04d6f8a4134965da702a59ab16f7439358166fbf8719afdc04be9e4c5d96564a',
  releasedAt: '2026-12-13',
}

export const downloadUrl = (app: DesktopApp) => `/installers/${app.file}`
export const megabytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(bytes < 10_000_000 ? 1 : 0)} MB`
