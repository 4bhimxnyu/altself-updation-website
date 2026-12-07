import { PageHead, PairList } from '../../components/shared';
import { agentStack, brainLoop, connectors, links, rules } from '../../data/content';

export default function Backend() {
  return (
    <>
      <PageHead title="Models suggest, plain code decides">
        The backend is one brain that reads, decides, asks for approval, acts exactly once and then checks its own work.
      </PageHead>
      <section className="section">
        <div className="section-head">
          <h2>Three rules that hold everywhere</h2>
        </div>
        <PairList items={rules} className="protect three" />
      </section>
      <section className="section">
        <div className="section-head">
          <h2>The loop the brain runs</h2>
          <p>From something changing in an account to a result the person can trust.</p>
        </div>
        <PairList items={brainLoop} ordered className="steps-list" />
      </section>
      <section className="section">
        <table className="table flush">
          <caption>What each connector does</caption>
          <thead>
            <tr>
              <th scope="col">Connector</th>
              <th scope="col">Reads</th>
              <th scope="col">Writes, after approval</th>
            </tr>
          </thead>
          <tbody>
            {connectors.map(([name, reads, writes]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{reads}</td>
                <td>{writes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>A second brain for voice</h2>
          <p>
            Voice works today, and it shares one brain with chat. A spoken question waits behind the same work as a
            typed one, and that delay slows the app. A fast brain for voice is being implemented to remove it, while
            the deeper one works through mail, calendar and memory. Both will follow the same rules and approvals.
          </p>
        </div>
        <div className="voice">
          <div className="voice-box">
            <strong>You speak</strong>
            <span>The voice worker listens</span>
          </div>
          <div className="voice-pair">
            <div className="voice-box strong">
              <strong>Fast brain</strong>
              <span>Answers in the flow of speech</span>
            </div>
            <div className="voice-box strong">
              <strong>Deep brain</strong>
              <span>Mail, calendar and memory</span>
            </div>
          </div>
          <div className="voice-box">
            <strong>AltSelf answers aloud</strong>
            <span>Same rules, same approvals</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>The next brain is built</h2>
          <p>
            It lives on the agent-stack branch and is moving into testing. It adds an agent layer that uses tools, a
            streaming chat layer on the phone and long-term memory.
          </p>
        </div>
        <PairList items={agentStack} className="protect three" />
        <a className="button ghost spaced" href={links.repo} target="_blank" rel="noreferrer">
          Open the agent-stack branch
        </a>
      </section>
    </>
  );
}
