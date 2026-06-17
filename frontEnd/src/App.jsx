import { BrowserRouter, Route, Routes } from "react-router-dom";

import UserStartModal from "./components/UserStartModal";
import { AccessibilityProvider } from "./context/AccessibilityContext";
import { UserProvider } from "./context/UserContext";
import Home from "./pages/Home";
import Level from "./pages/Level";
import Ranking from "./pages/Ranking";

function App() {
  return (
    <AccessibilityProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nivel/:id" element={<Level />} />
            <Route path="/ranking" element={<Ranking />} />
          </Routes>
          <UserStartModal />
        </BrowserRouter>
      </UserProvider>
    </AccessibilityProvider>
  );
}

export default App;
