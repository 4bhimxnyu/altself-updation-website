import { NextAndFromYou, PageHead, PairList } from '../../components/shared';
import { capabilities, proven, stages, testSets } from '../../data/content';

export default function Progress() {
  return (
    <>
      <PageHead title="Four of five stages are built">
        Each stage works end to end on its own. Testing runs across everything that is built, on a real phone with real
        accounts.
      </PageHead>
      <section className="section">
        <ol className="stages">
          {stages.map((s, i) => (
            <li key={s.name} className={s.built ? 'built' : 'ahead'}>
              <span className="stage-n">Stage {i + 1}</span>
              <strong>{s.name}</strong>
              <span className="stage-state">{s.built ? 'Built' : 'Ahead'}</span>
            </li>
          ))}
        </ol>
        <p className="testing-bar">Testing right now, on a real phone with real accounts</p>
        <table className="table">
          <caption>What the app does today</caption>
          <thead>
            <tr>
              <th scope="col">What the architecture asked for</th>
              <th scope="col">Where it stands</th>
            </tr>
          </thead>
          <tbody>
            {capabilities.map(([what, where]) => (
              <tr key={what}>
                <td>{what}</td>
                <td>{where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Proven on real accounts</h2>
          <p>Each test is checked twice: on the screen, and in the server’s own record of what it did.</p>
        </div>
        <PairList items={proven} className="protect three" />
        <table className="table">
          <caption>Written manual tests</caption>
          <thead>
            <tr>
              <th scope="col">What the tests cover</th>
              <th scope="col">Tests</th>
            </tr>
          </thead>
          <tbody>
            {testSets.map(([what, count]) => (
              <tr key={what}>
                <td>{what}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <NextAndFromYou />
    </>
  );
}
