import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Lacy Shell",
  description:
    "Privacy policy for Lacy Shell. Classification runs locally. A few anonymous install events, opt out with DO_NOT_TRACK=1. Your commands and queries are never collected.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    title: "Privacy Policy | Lacy Shell",
    description:
      "Classification runs locally. A few anonymous install events, opt out with DO_NOT_TRACK=1. Your commands and queries are never collected.",
    url: "/privacy",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Lacy Shell, talk to your terminal with AI" }],
  },
};

export default function PrivacyPolicy() {
  return (
    <>
      <nav className="vs-nav">
        <Link href="/" className="vs-nav-brand">
          <span className="vs-nav-bar" />
          lacy
        </Link>
        <a href="https://github.com/lacymorrow/lacy" className="vs-nav-link">
          GitHub
        </a>
      </nav>
      <main className="vs-main">
        <article className="vs-article">
          <p className="vs-label">legal</p>
          <h1>Privacy Policy</h1>
          <p className="vs-subtitle">Last updated: November 2026</p>

          <section>
            <h2>What Lacy collects</h2>
            <p>
              A few anonymous install events, and nothing else. Lacy sends an
              event to our self-hosted Umami instance when you install it
              (<code>install</code>), when you update it (<code>update</code>),
              and when you uninstall it (<code>uninstall</code>). The first
              time the plugin loads on a machine it also sends one{" "}
              <code>first_load</code> event. Each event carries the same
              payload: how you installed it (curl, brew, npx, or git), the
              Lacy version, your OS, your CPU architecture, and whether you run
              ZSH or Bash. That is the whole payload. Only{" "}
              <code>first_load</code> is limited to once per machine; the other
              three fire each time you run that action.
            </p>
            <p>
              What it never sends: what you type, your commands, your queries,
              your shell history, file names, paths, your IP as an identifier,
              or anything else that could identify you or your work.
            </p>
            <p>
              To send nothing at all, set either variable before the plugin
              loads:
            </p>
            <p>
              <code>export DO_NOT_TRACK=1</code> or{" "}
              <code>export LACY_NO_TELEMETRY=1</code>
            </p>
            <p>
              The code is in <code>lib/core/telemetry.sh</code> if you want to
              read exactly what it does.
            </p>
          </section>

          <section>
            <h2>How routing works</h2>
            <p>
              When you type in your terminal, Lacy classifies your input locally
              as either a shell command or natural language. Shell commands
              execute in your shell as usual. Natural language queries are
              forwarded to whichever AI CLI tool you have configured (Claude
              Code, Gemini CLI, OpenCode, etc.).
            </p>
            <p>
              Classification happens locally, with string matching. Your input
              is not sent anywhere to decide where it goes. Any data sent to an
              AI provider is governed by that provider&rsquo;s privacy policy,
              not ours, because Lacy is routing your input to a tool you already
              installed and configured.
            </p>
            <p>
              Lacy may also start a local helper on{" "}
              <code>127.0.0.1:4096</code> to keep lash or opencode warm, plus a
              per-shell keeper process for Claude Code. These listen on loopback
              only and are not reachable from outside your machine.
            </p>
          </section>

          <section>
            <h2>The website (lacy.sh)</h2>
            <p>
              This website uses{" "}
              <a
                href="https://umami.is"
                target="_blank"
                rel="noopener noreferrer"
              >
                Umami
              </a>{" "}
              for privacy-friendly, cookie-free analytics. Umami is self-hosted,
              does not track personal data, and is GDPR compliant. No cookies
              are set. No personal information is collected or stored.
            </p>
          </section>

          <section>
            <h2>Third-party services</h2>
            <p>
              The install script (<code>curl -fsSL https://lacy.sh/install | bash</code>)
              downloads Lacy from GitHub. GitHub&rsquo;s privacy policy applies
              to that download. After installation the only service Lacy
              contacts is our own analytics endpoint, for the install events
              described above. It never contacts GitHub again, and it never
              contacts an AI provider unless you send it a query.
            </p>
            <p>
              The website loads fonts from Google Fonts. Google&rsquo;s privacy
              policy applies to font delivery.
            </p>
          </section>

          <section>
            <h2>Open source</h2>
            <p>
              Lacy Shell is open source under FSL-1.1-MIT. You can audit
              every line of code at{" "}
              <a
                href="https://github.com/lacymorrow/lacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/lacymorrow/lacy
              </a>
              .
            </p>
          </section>

          <section>
            <h2>Data retention</h2>
            <p>
              The install, update, uninstall, and first_load events are stored in
              our self-hosted Umami instance: install method, Lacy version, OS,
              CPU architecture, and shell. They carry no account, no email, and
              no device id, so there is no row that can be traced back to you,
              and nothing for us to look up or hand over.
            </p>
            <p>
              On your machine, Lacy writes one empty marker file at{" "}
              <code>~/.lacy/.telemetry_sent</code> so the{" "}
              <code>first_load</code> event never fires a second time. Delete
              that file and the next shell sends one more. The install, update,
              and uninstall events do not use that file. Set{" "}
              <code>DO_NOT_TRACK=1</code> and Lacy sends nothing.
            </p>
            <p>
              Nothing else is retained. Lacy keeps no record of your commands
              or queries, in a database or a log file. Your shell history is
              managed by your shell (ZSH or Bash), not by Lacy. If your AI CLI
              tool keeps conversation logs, that is governed by that
              tool&rsquo;s own configuration.
            </p>
          </section>

          <section>
            <h2>Children&rsquo;s privacy</h2>
            <p>
              Lacy Shell has no accounts, no sign-up, and no age gate, and it
              asks for no personal information from anyone, including children
              under 13. The install events described above carry no identifier,
              so we hold nothing about any individual user, child or adult, to
              disclose or delete.
            </p>
          </section>

          <section>
            <h2>Changes to this policy</h2>
            <p>
              If this policy changes, the updated version will be posted here
              with a new &ldquo;last updated&rdquo; date. What Lacy sends is the
              anonymous install, update, uninstall, and first_load events and
              nothing else, so changes should be
              rare. If that ever stops being true, this page changes first.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              Questions about this policy? Open an issue on the{" "}
              <a
                href="https://github.com/lacymorrow/lacy/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lacy issue tracker
              </a>{" "}
              or reach out to{" "}
              <a
                href="https://lacymorrow.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lacy Morrow
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <footer className="vs-footer">
        <hr />
        <div className="vs-cta">
          <p className="vs-links">
            <Link href="/">Home</Link> &middot;{" "}
            <a href="https://github.com/lacymorrow/lacy">Source</a> &middot;{" "}
            <a href="https://github.com/lacymorrow/lacy/issues">Issues</a> &middot;{" "}
            <Link href="/privacy">Privacy</Link>
          </p>
        </div>
      </footer>
    </>
  );
}
