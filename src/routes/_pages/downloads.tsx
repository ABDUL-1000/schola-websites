import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { Check, Copy, Download, Lock, Monitor, Network, ServerCog, ShieldAlert, Wifi } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EXAM_CENTRE, EXAM_KIOSK, downloadUrl, megabytes } from '@/constants/downloads'
import type { DesktopApp } from '@/constants/downloads'

const TITLE = 'Downloads: Offline CBT apps | Schola'
const DESCRIPTION =
  'Download the Schola Exam Centre and Schola Exam Kiosk for Windows. Run CBT exams on your school network without internet; results go to Schola when you are back online.'

export const Route = createFileRoute('/_pages/downloads')({
  component: DownloadsPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { name: 'keywords', content: 'Schola Exam Centre, offline CBT, CBT software Nigeria, exam kiosk, computer based test offline' },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
    ],
  }),
})

function DownloadsPage() {
  return (
    <>
      <section className="relative pt-24 pb-10 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight mb-4 sm:mb-6 animate-fade-in-up">Offline CBT for your school</h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed animate-fade-in-up animation-delay-150">
            Write CBT exams on your school network, even with no internet. Results upload to Schola and are marked as soon as the internet is back.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <AppCard
            app={EXAM_CENTRE}
            icon={<ServerCog className="size-7 text-blue-500" />}
            installOn="One school computer (the centre)"
            summary="Downloads your published CBT exams from Schola, runs them on the school network, shows the invigilator who is writing, and uploads the results."
            needs={['Windows 10 or 11, 4 GB RAM or more', 'Internet once to set up and download exams', 'Your school’s Schola email and password']}
          />
          <AppCard
            app={EXAM_KIOSK}
            icon={<Lock className="size-7 text-blue-500" />}
            installOn="Each lab computer students write on"
            summary="Locks the computer to the exam page: full screen, no switching apps, no screenshots. Finds the Exam Centre on the network by itself."
            needs={['Windows 10 or 11', 'Same network as the Exam Centre', 'Optional: students can also use Chrome or Edge']}
          />
        </div>
      </section>

      <section className="py-14 bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-8 text-center">How to set it up</h2>
          <ol className="grid gap-4 md:grid-cols-2">
            <Step n={1} icon={<ServerCog className="size-5" />} title="Install the Exam Centre">
              On one computer, install it and sign in with the school’s Schola email and password. Choose an exam PIN (keep it safe: it can’t be recovered). When
              Windows Firewall asks, allow <strong>Private networks</strong>.
            </Step>
            <Step n={2} icon={<Download className="size-5" />} title="Download exams and print slips">
              While online, pick your published and approved CBT exams. The class lists come with them. Print the PIN slips: each student gets an exam number and
              PIN.
            </Step>
            <Step n={3} icon={<Network className="size-5" />} title="Connect the lab">
              Put the centre and the lab computers on the same router, switch or Wi-Fi. No internet needed. Install the Exam Kiosk on each lab computer; it finds the
              centre automatically.
            </Step>
            <Step n={4} icon={<Monitor className="size-5" />} title="Write the exam">
              Open the exam on the centre. Students sign in with their exam number and PIN. The timer runs on the centre, answers save every few seconds, and a
              student whose computer fails carries on from another one.
            </Step>
            <Step n={5} icon={<Wifi className="size-5" />} title="Results go to Schola">
              Connect the centre to the internet. It uploads by itself; Schola marks each attempt and adds it to the CA scores like any online CBT.
            </Step>
            <Step n={6} icon={<Lock className="size-5" />} title="Closing the kiosk">
              Invigilators press <strong>Ctrl + Shift + F12</strong> on a lab computer and type the exit code shown on the Exam Centre’s Live tab.
            </Step>
          </ol>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 rounded-xl border border-amber-300/60 bg-amber-50 p-5 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
            <ShieldAlert className="size-6 shrink-0 mt-0.5" />
            <div className="space-y-2 text-sm leading-relaxed">
              <p className="font-semibold">If Windows says “Windows protected your PC”</p>
              <p>
                Click <strong>More info</strong>, then <strong>Run anyway</strong>. Windows shows this for new apps it hasn’t seen often. To be sure the file is
                genuine, compare its SHA-256 (shown above) with <code className="rounded bg-black/5 px-1 dark:bg-white/10">certutil -hashfile &lt;file&gt; SHA256</code>.
              </p>
            </div>
          </div>
          <p className="mt-8 text-center text-muted-foreground">
            Need help setting up your lab?{' '}
            <Link to="/contact" className="text-primary font-medium hover:underline">
              Contact us
            </Link>{' '}
            or{' '}
            <Link to="/book-demo" className="text-primary font-medium hover:underline">
              book a demo
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}

function AppCard({ app, icon, installOn, summary, needs }: { app: DesktopApp; icon: React.ReactNode; installOn: string; summary: string; needs: string[] }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard
      .writeText(app.sha256)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      })
      .catch(() => undefined)
  }
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-4 mb-4">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-500/10">{icon}</div>
        <div>
          <h2 className="text-xl font-bold text-foreground">{app.name}</h2>
          <p className="text-sm text-muted-foreground">
            Windows · version {app.version} · {megabytes(app.size)}
          </p>
        </div>
      </div>
      <p className="text-sm font-semibold text-foreground mb-1">Install on: {installOn}</p>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{summary}</p>
      <ul className="space-y-1.5 mb-6">
        {needs.map((n) => (
          <li key={n} className="flex gap-2 text-sm text-muted-foreground">
            <Check className="size-4 shrink-0 mt-0.5 text-blue-500" />
            {n}
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-3">
        <Button size="lg" className="w-full rounded-lg font-semibold" asChild>
          <a href={downloadUrl(app)} download>
            <Download className="size-5 mr-2" />
            Download for Windows
          </a>
        </Button>
        <button type="button" onClick={copy} className="flex w-full items-center gap-2 text-left text-xs text-muted-foreground hover:text-foreground" title="Copy SHA-256">
          {copied ? <Check className="size-3.5 shrink-0" /> : <Copy className="size-3.5 shrink-0" />}
          <span className="truncate font-mono">SHA-256: {app.sha256}</span>
        </button>
      </div>
    </div>
  )
}

function Step({ n, icon, title, children }: { n: number; icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4 rounded-xl border border-border bg-card p-5">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{n}</div>
      <div>
        <h3 className="flex items-center gap-2 font-semibold text-foreground mb-1">
          <span className="text-blue-500">{icon}</span>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
      </div>
    </li>
  )
}
