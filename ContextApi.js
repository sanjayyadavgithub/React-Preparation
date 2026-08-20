import React, { useContext, useState } from "react";

const ThemeContext = React.createContext();

export function ContextApi() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "red" : "black",
          color: theme === "light" ? "black" : "white",
          minHeight: "100vh",
          padding: "30px",
        }}
      >
        <Toolbar />
      </div>
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return <ThemeButton />;
}

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Change to {theme === "light" ? "dark" : "light"} theme
    </button>
  );
}
