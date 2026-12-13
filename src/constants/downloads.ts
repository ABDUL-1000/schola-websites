/**
 * Desktop apps schools download from /downloads.
 *
 * The files are NOT in this repo (too big). They live on the server in
 * ~/htdocs/schola-websites/installers/, which every deploy links in as /installers
 * (see .github/workflows/deploy.yml). To publish a new version:
 *   1. upload the .exe to that folder with the file name below;
 *   2. update version, size and sha256 here (sha256sum <file>), then deploy.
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
  version: '0.1.0',
  file: 'schola-exam-centre-setup-0.1.0.exe',
  size: 122_187_500,
  sha256: 'c8226430ec1a02a511833948a6bb200ba5d8594da09eabd6d76df3738100de25',
  releasedAt: '2026-12-13',
}

export const EXAM_KIOSK: DesktopApp = {
  id: 'exam-kiosk',
  name: 'Schola Exam Kiosk',
  version: '0.1.0',
  file: 'schola-exam-kiosk-setup-0.1.0.exe',
  size: 3_055_603,
  sha256: 'db9a7185eadafdacec8c52e0353bae35cbd5363c30bf7320f75ca6b659ca81b6',
  releasedAt: '2026-12-13',
}

export const downloadUrl = (app: DesktopApp) => `/installers/${app.file}`
export const megabytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(bytes < 10_000_000 ? 1 : 0)} MB`
