import React, { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import WorkoutTracker from "./WorkoutTracker";
import Products from "../features/products/Products";

function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <h2>{theme}</h2>
      <button onClick={toggleTheme}>Toggle Theme</button>

      <WorkoutTracker />

      <Products />
    </div>
  );
}

export default Home;