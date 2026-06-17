import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AccessibilityProvider } from "./context/AccessibilityContext";
import { UserProvider } from "./context/UserContext";
import { useUser } from "./context/useUser";
import Home from "./pages/Home";
import Level from "./pages/Level";
import Ranking from "./pages/Ranking";
import Start from "./pages/Start";

function RequireUser({ children }) {
  const { user, loading } = useUser();

  if (loading) {
    return null;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <AccessibilityProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Start />} />
            <Route
              path="/trilha"
              element={
                <RequireUser>
                  <Home />
                </RequireUser>
              }
            />
            <Route
              path="/nivel/:id"
              element={
                <RequireUser>
                  <Level />
                </RequireUser>
              }
            />
            <Route
              path="/ranking"
              element={
                <RequireUser>
                  <Ranking />
                </RequireUser>
              }
            />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </AccessibilityProvider>
  );
}

export default App;
