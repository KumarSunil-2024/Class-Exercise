import React, { useState } from "react"
import ThemeContext from "./context/ThemeContext"
import Home from "./components/Home"

function App() {
  const [theme, setTheme] = useState("light")

  const toggleTheme = () =>
    setTheme(prev => (prev === "light" ? "dark" : "light"))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme}>
        <Home />
      </div>
    </ThemeContext.Provider>
  )
}

export default App