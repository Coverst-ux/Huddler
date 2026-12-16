import "./App.css";

type Huddle = {
  channel: string;
  topic: string;
  participants: string[];
};

const demoHuddles: Huddle[] = [
  {
    channel: "general",
    topic: "Working on projects",
    participants: ["Stelle", "Elle", "Vixinity"],
  },
  {
    channel: "locking-in",
    topic: "Grinding YSWS",
    participants: ["Coverst", "HuddleFM"],
  },
];

function App() {
  const totalPeople = demoHuddles.reduce(
    (total, huddle) => total + huddle.participants.length,
    0,
  );
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">H</div>
          <span>Huddle Finder</span>
        </div>

        <div className="workspace">
          <span className="workspace-label">WORKSPACE</span>
          <div className="workspace-name">Hack Club</div>
        </div>

        <nav>
          <button className="nav-item active">Active Huddles</button>
          <button className="nav-item">All Channels</button>
        </nav>

        <div className="sidebar-footer">Personal workspace tool</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Hack Club / Overview</span>
          <div className="connection">
            <span className="status-dot" />
            Demo mode
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">WORKSPACE OVERVIEW</p>
              <h1>Active Huddles</h1>
              <p className="subtitle">
                See who's talking across your workspace.
              </p>
            </div>

            <button className="refresh-button">↻ Refresh</button>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>ACTIVE HUDDLES</span>
              <strong>{demoHuddles.length}</strong>
            </div>
            <div className="stat-card">
              <span>PEOPLE IN HUDDLES</span>
              <strong>{totalPeople}</strong>
            </div>
            <div className="stat-card">
              <span>CHANNELS CHECKED</span>
              <strong>12</strong>
            </div>
          </div>

          <div className="section-heading">
            <h2>Currently happening</h2>
            <span>{demoHuddles.length} sessions</span>
          </div>

          <div className="huddle-list">
            {demoHuddles.map((huddle) => (
              <article className="huddle-card" key={huddle.channel}>
                <div className="huddle-info">
                  <span className="huddle-channel"># {huddle.channel}</span>
                  <h3>{huddle.topic}</h3>
                  <p>{huddle.participants.join(", ")}</p>
                </div>
                <div className="huddle-participants">
                  <strong>{huddle.participants.length}</strong>
                  <span>people</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
