import { useState } from "react";
import Login        from "./login";
import Home         from "./Home";
import SkincarePage from "./SkincarePage";
import BeautyPage   from "./BeautyPage";

export default function App() {
  const [page,   setPage]   = useState("login");
  const [result, setResult] = useState(null);   // shared AI result
  const [user,   setUser]   = useState(() => {
    // Restore session from localStorage on page refresh
    try { return JSON.parse(localStorage.getItem("ss_user")); }
    catch { return null; }
  });

  const handleLogin = (u) => {
    setUser(u);
    setPage("home");
  };

  const handleLogout = () => {
    localStorage.removeItem("ss_token");
    localStorage.removeItem("ss_user");
    setUser(null);
    setResult(null);
    setPage("login");
  };

  return (
    <>
      {page === "login" && (
        <Login onLogin={handleLogin} />
      )}

      {page === "home" && (
        <Home
          user={user}
          onLogout={handleLogout}
          goToSkincare={() => setPage("skincare")}
          goToBeauty={()   => setPage("beauty")}
        />
      )}

      {page === "skincare" && (
        <SkincarePage
          sharedResult={result}
          setSharedResult={setResult}
          user={user}
          onBack={() => setPage("home")}
          goToBeauty={() => setPage("beauty")}
        />
      )}

      {page === "beauty" && (
        <BeautyPage
          sharedResult={result}
          setSharedResult={setResult}
          user={user}
          onBack={() => setPage("home")}
          goToSkincare={() => setPage("skincare")}
        />
      )}
    </>
  );
}