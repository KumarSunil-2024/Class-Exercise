import React, { useState } from "react";
import StatsCard from "../components/Dashboard/StatsCard";

function Dashboard() {
  const [stats, setStats] = useState([
    { title: "Users", value: 100 },
    { title: "Sales", value: 200 },
  ]);

  const updateUsers = () => {
    setStats((prev) =>
      prev.map((item) =>
        item.title === "Users"
          ? { ...item, value: item.value + 1 }
          : item
      )
    );
  };

  return (
    <div>
      <h2>Pure Component Demo</h2>
      <button onClick={updateUsers}>Simulate Update</button>

      {stats.map((stat) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          lastUpdated={new Date().toLocaleTimeString()}
        />
      ))}
    </div>
  );
}

export default Dashboard;