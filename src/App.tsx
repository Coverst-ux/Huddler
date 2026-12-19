import "./App.css";
import { useState } from "react";

type Huddle = {
  topic: string;
  participants: string[];
};

type Channel = {
  name: string;
  huddle: Huddle | null;
};

const demoChannels: Channel[] = [
  {
    name: "lounge",
    huddle: {
      topic: "Working on projects",
      participants: ["Stelle", "Elle", "Vixinity"],
    },
  },
  {
    name: "lock-in-factory",
    huddle: { topic: "Grinding YSWS", participants: ["Coverst", "HuddleFM"] },
  },
  { name: "phantom", huddle: null },
  { name: "embassy", huddle: null },
  { name: "crossroads", huddle: null },
];

function App() {
  const [expandedChannel, setExpandedChannel] = useState<string | null>(null);
  const activeHuddles = demoChannels.filter((channel) => channel.huddle !== null);
  const totalPeople = demoChannels.reduce(
    (total, channel) => total + (channel.huddle?.participants.length ?? 0),
    0,
  );  

  const [activeTab, setActiveTab] = useState<"Active Huddles" | "All Channels">(
    "Active Huddles",
  );

  const displayHuddles = activeTab === "Active Huddles" ? activeHuddles : [];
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
          <button
            className={`nav-item ${activeTab === "Active Huddles" ? "active" : ""}`}
            onClick={() => setActiveTab("Active Huddles")}
          >
            Active Huddles
          </button>
          <button
            className={`nav-item ${activeTab === "All Channels" ? "active" : ""}`}
            onClick={() => setActiveTab("All Channels")}
          >
            All Channels
          </button>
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
              <strong>{activeHuddles.length}</strong>
            </div>
            <div className="stat-card">
              <span>PEOPLE IN HUDDLES</span>
              <strong>{totalPeople}</strong>
            </div>
            <div className="stat-card">
              <span>CHANNELS CHECKED</span>
              <strong>demoChannels.length</strong>
            </div>
          </div>
          <div className="section-heading">
            <h2>Currently happening</h2>
            <span>{demoChannels.length} sessions</span>
          </div>

          <div className="huddle-list">
            {activeTab === "Active Huddles"
              ? displayHuddles.map((huddle) => (
                  <article className="huddle-card" key={huddle.name}>
                    <div className="huddle-info">
                      <span className="huddle-channel"># {huddle.name}</span>
                      <h3>{huddle.huddle!.topic}</h3>
                      <p>{huddle.huddle!.participants.join(", ")}</p>
                    </div>
                    <div className="huddle-participants">
                      <strong>{huddle.huddle!.participants.length}</strong>
                      <span>people</span>
                    </div>
                  </article>
                ))
              : demoChannels.map((channel) => {
                  const isExpanded = expandedChannel === channel.name;

                  return (
                    <div className="huddle-card channel-card" key={channel.name}>
                      <button
                        className="huddle-channel"
                        onClick={() =>
                          setExpandedChannel(isExpanded ? null : channel.name)
                        }
                      >
                        # {channel.name} {isExpanded ? "−" : "+"}
                      </button>

                      {isExpanded && (
                        <div className="huddle-info">
                          {channel.huddle ? (
                            <>
                              <h3>{channel.huddle.topic}</h3>
                              <p>{channel.huddle.participants.join(", ")}</p>
                            </>
                          ) : (
                            <p>No active huddle.</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
