import { useState } from "react";

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "settings", label: "Settings" },
  { id: "notifications", label: "Notifications" },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div>
      <div style={{ display: "flex", gap: 8, borderBottom: "2px solid #ddd" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "8px 16px",
              border: "none",
              borderBottom:
                activeTab === tab.id
                  ? "2px solid blue"
                  : "2px solid transparent",
              background: "transparent",
              cursor: "pointer",
              fontWeight: activeTab === tab.id ? "bold" : "normal",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ padding: 16 }}>
        {activeTab === "profile" && <div>Profile content</div>}
        {activeTab === "settings" && <div>Settings content</div>}
        {activeTab === "notifications" && <div>Notifications content</div>}
      </div>
    </div>
  );
}
