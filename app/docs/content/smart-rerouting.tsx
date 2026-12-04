import DocsCodeBlock from "../DocsCodeBlock";
import DocsCallout from "../DocsCallout";

export const meta = {
  title: "Smart Rerouting",
  description: "How Lacy suggests sending a failed shell command to the agent: the ghost-text suggestion, when it appears, and what it never does.",
};

export default function SmartRerouting() {
  return (
    <article className="doc-article reveal">
      <h1>Smart Rerouting</h1>
      <p className="doc-lead">
        When a valid shell command with natural-language-style arguments fails, Lacy suggests
        sending it to your agent. It shows the suggestion. You decide. Nothing is sent
        automatically.
      </p>

      <section>
        <h2>How it works</h2>
        <p>
          In Auto mode, a line is a reroute candidate when its first word is a real command, it has
          no shell operator, and at least one later bare word is a natural-language marker (like{" "}
          <code>the</code>, <code>sure</code>, <code>my</code>, <code>this</code>). The command
          still runs in your shell first. If it exits with a code from 1 to 127, Lacy shows the
          suggestion on the next empty prompt.
        </p>
        <ul className="doc-list">
          <li><strong>zsh</strong>, ghost text <code>@ make sure the tests pass</code>. Press Right arrow or Tab to accept it, then Enter to send it to the agent.</li>
          <li><strong>Bash</strong>, a hint line <code>? @ make sure the tests pass</code>. Retype it to send it.</li>
          <li><strong>fish</strong>, no suggestion.</li>
        </ul>
      </section>

      <section>
        <h2>Examples</h2>
        <ul className="doc-list">
          <li><code>kill the process on localhost:3000</code> runs in the shell. If it fails, you see <code>@ kill the process on localhost:3000</code>.</li>
          <li><code>make sure the tests pass</code> runs in the shell. If it fails, you see the <code>@</code> suggestion.</li>
          <li><code>echo the quick brown fox</code> succeeds, so nothing is suggested.</li>
          <li><code>ls -la</code> has no natural-language marker, so it is never a candidate.</li>
        </ul>
      </section>

      <section>
        <h2>Send it yourself</h2>
        <p>
          Start any line with <code>@</code> to send it straight to the agent, in any mode. Start
          with <code>!</code> to force the shell.
        </p>
        <DocsCodeBlock lang="bash">
          {`@ make sure the tests pass   # agent
!make sure                    # shell`}
        </DocsCodeBlock>
      </section>

      <DocsCallout type="note">
        <p>
          Only exit codes 1 to 127 produce a suggestion. Exit codes 128 and above (signals, Ctrl+C)
          never do, and Shell mode never does.
        </p>
      </DocsCallout>
    </article>
  );
}
