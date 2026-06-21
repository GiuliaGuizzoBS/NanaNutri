import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import NanaNutriLogo from "../assets/NanaNutriLogo.png";
import { accessibilityThemes } from "../context/accessibilityConfig";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";
import Navbar from "./Navbar";

export default function Header() {
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, styles } = useAccessibility();
  const { user, updateAccessibility, logoutLocalUser } = useUser();

  useEffect(() => {
    function handlePointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleChangeProfile() {
    logoutLocalUser();
    setMenuOpen(false);
    navigate("/");
  }

  function handleThemeChange(nextTheme) {
    updateAccessibility(nextTheme);
    setMenuOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-500 ${styles.header}`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-4 py-3">
        <Link
          to={user ? "/trilha" : "/"}
          className="flex min-w-0 items-center gap-2"
        >
          <img
            src={NanaNutriLogo}
            alt="Logo NanaNutri"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <h1 className="text-lg font-black leading-tight">NanaNutri</h1>
            {user ? (
              <p
                className={`mt-1 inline-flex max-w-40 rounded-full border px-2 py-0.5 text-xs font-black ${styles.primarySoft}`}
              >
                <span className="shrink-0">Olá,&nbsp; </span>
                <span className="truncate">{user.nome}</span>
              </p>
            ) : (
              <p className={`truncate text-xs ${styles.muted}`}>
                Aprenda nutrição brincando
              </p>
            )}
          </div>
        </Link>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-black ${styles.button} ${styles.border} ${styles.focus}`}
          >
            <span aria-hidden="true">☰</span>
            <span>Menu</span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className={`absolute right-0 top-12 z-[90] w-72 rounded-2xl border ${styles.border} ${styles.panel} p-4 shadow-2xl`}
            >
              {user && (
                <div
                  className={`mb-4 rounded-xl border ${styles.border} ${styles.subtlePanel} p-3`}
                >
                  <p className="text-sm font-black">{user.nome}</p>
                  <p className={`mt-1 text-xs ${styles.muted}`}>
                    {user.pontuacaoTotal || 0} pontos acumulados
                  </p>
                </div>
              )}

              <div className="grid gap-3">
                <div>
                  <p className="mb-2 text-xs font-black uppercase">
                    Modo visual
                  </p>
                  <div
                    className="grid gap-2"
                    role="radiogroup"
                    aria-label="Modo visual"
                  >
                    {accessibilityThemes.map((item) => {
                      const active = item.value === theme;

                      return (
                        <button
                          key={item.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleThemeChange(item.value)}
                          className={`flex items-start gap-3 rounded-xl border px-3 py-2 text-left text-sm font-bold transition ${styles.focus} ${
                            active
                              ? `${styles.primarySoft} border-2`
                              : `${styles.subtlePanel} ${styles.border}`
                          }`}
                        >
                          <span aria-hidden="true" className="mt-0.5">
                            {active ? "●" : "○"}
                          </span>
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {user && (
                  <button
                    type="button"
                    onClick={handleChangeProfile}
                    className={`rounded-xl border px-3 py-2 text-left text-sm font-black ${styles.warning} ${styles.focus}`}
                  >
                    Sair e trocar perfil
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {user && <Navbar />}
    </header>
  );
}
