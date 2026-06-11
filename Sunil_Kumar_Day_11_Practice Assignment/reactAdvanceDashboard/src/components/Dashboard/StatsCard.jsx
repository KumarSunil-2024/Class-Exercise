import React from "react";

const StatsCard = React.memo(({ title, value, lastUpdated }) => {
  console.log("Rendering:", title);

  return (
    <div className="card">
      <h4>{title.toUpperCase()}</h4>
      <p>{value}</p>
      <small>{lastUpdated}</small>
    </div>
  );
});

export default StatsCard;