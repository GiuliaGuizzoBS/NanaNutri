import { useState } from "react";
import Home from "./pages/Home";

function App() {

  // true = modo escuro
  const [darkMode, setDarkMode] = useState(true);

  return (
    <Home
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  );
}

export default App;