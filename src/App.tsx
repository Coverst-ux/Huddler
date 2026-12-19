import "./App.css";
import { useState, type ReactNode } from "react";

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
  const activeHuddles = demoChannels.filter(
    (channel) => channel.huddle !== null,
  );
  const totalPeople = demoChannels.reduce(
    (total, channel) => total + (channel.huddle?.participants.length ?? 0),
    0,
  );

  const [activeTab, setActiveTab] = useState<"Active Huddles" | "All Channels">(
    "Active Huddles",
  );

  const displayHuddles = activeTab === "Active Huddles" ? activeHuddles : [];

  let huddleContent: ReactNode;

  if (activeTab === "Active Huddles") {
    if (displayHuddles.length === 0) {
      huddleContent = <p>No active huddles right now. Check back later!</p>;
    } else {
      huddleContent = displayHuddles.map((huddle) => (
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
      ));
    }
  } else {
    // Render every workspace channel and allow users to expand each one
    // Active channels display their huddle topic and participants
    // while inactive channels display a status message
    huddleContent = demoChannels.map((channel) => {
      const isExpanded = expandedChannel === channel.name;

      return (
        <div className="huddle-card channel-card" key={channel.name}>
          <button
            className="channel-header"
            onClick={() => setExpandedChannel(isExpanded ? null : channel.name)}
          >
            <span className="huddle-channel"># {channel.name}</span>

            <span
              className={`channel-status ${channel.huddle ? "active" : "inactive"}`}
            >
              {" "}
              {channel.huddle ? "Active" : "Inactive"}
            </span>

            <span className="expand-indicator">
              {isExpanded ? "-" : "+"}
            </span>
          </button>

          {isExpanded && (
            <div className="huddle-info">
              {channel.huddle ? (
                <>
                  <h3>{channel.huddle.topic}</h3>
                  <div className="participant-list">
                    {" "}
                    {channel.huddle.participants.map((participant) => (
                      <span className="participant" key={participant}>
                        {" "}
                        {participant}{" "}
                      </span>
                    ))}{" "}
                  </div>
                </>
              ) : (
                <p>No active huddle.</p>
              )}
            </div>
          )}
        </div>
      );
    });
  }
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
              <h1>{activeTab}</h1>
              <p className="subtitle">
                {activeTab === "Active Huddles"
                  ? "See who's talking across your workspace."
                  : "Browse channels across your workspace."}
              </p>
            </div>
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
              <strong>{demoChannels.length}</strong>
            </div>
          </div>
          <div className="section-heading">
            <h2>Currently happening</h2>
            <span>{demoChannels.length} sessions</span>
          </div>

          <div className="huddle-list">{huddleContent}</div>
        </section>
      </main>
    </div>
  );
}

export default App;
