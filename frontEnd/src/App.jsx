import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Level from "./pages/Level";

function App() {

  const [darkMode, setDarkMode] = useState(true);

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Home
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />

        <Route
          path="/nivel/:id"
          element={<Level />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;