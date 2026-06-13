import Link from "next/link";
import { FileCheck, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <FileCheck className="h-6 w-6 text-primary" />
            <span>ComplianceSync</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/login">
              <Button>Get started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container px-4 py-24 md:py-32">
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Automate your{" "}
            <span className="text-primary">FIRC certificate</span> requests
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Track remittances, generate bank request templates, and stay tax
            compliant. Built for Indian freelancers receiving foreign payments.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto">
                Get started free
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign in
              </Button>
            </Link>
          </div>
        </section>

        <section className="mt-24 grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <Zap className="mb-4 h-10 w-10 text-primary" />
            <h3 className="text-lg font-semibold">Request templates</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Generate pre-filled email templates with your remittance details.
              Copy and send to your bank&apos;s forex team in seconds.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <FileCheck className="mb-4 h-10 w-10 text-primary" />
            <h3 className="text-lg font-semibold">Track everything</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Record UTR, date, amount, and purpose code. Never miss the 30-day
              request window.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <Shield className="mb-4 h-10 w-10 text-primary" />
            <h3 className="text-lg font-semibold">Stay compliant</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Store FIRC certificates for income tax, CA audits, and FEMA
              compliance.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container flex flex-col items-center gap-4 px-4 text-center text-sm text-muted-foreground">
          <a
            href="https://justlaunched.fyi/?utm_source=badge&utm_medium=referral&utm_campaign=embed_badge"
            target="_blank"
            rel="noopener"
          >
            <img
              src="https://justlaunched.fyi/badge/justlaunched-badge-dark.svg"
              alt="Launched on JustLaunched"
              width={200}
              height={54}
            />
          </a>
          <p>
            © {new Date().getFullYear()} ComplianceSync. Built for Indian
            freelancers.
          </p>
        </div>
      </footer>
    </div>
  );
}
