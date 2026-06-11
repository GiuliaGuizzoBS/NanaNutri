import NanaNutriLogo from "../assets/NanaNutriLogo.png";

export default function Header({
  darkMode,
  setDarkMode
}) {

  return (
    <header
      className={`
        sticky
        top-0
        z-50
        border-b
        transition-colors
        duration-500

        ${
          darkMode
            ? "bg-zinc-900 border-zinc-800"
            : "bg-white border-zinc-300"
        }
      `}
    >

      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">

        <div className="flex items-center gap-2">

          <img
            src={NanaNutriLogo}
            alt="Logo NanaNutri"
            className="w-12 h-12 object-contain"
          />

          <div>

            <h1 className="font-bold text-xl">
              NanaNutri
            </h1>

            <p
              className={
                darkMode
                  ? "text-zinc-400 text-xs"
                  : "text-zinc-600 text-xs"
              }
            >
              Aprenda nutrição brincando
            </p>

          </div>

        </div>

        <button

          onClick={() =>
            setDarkMode(!darkMode)
          }

          className={`
            w-10
            h-10
            rounded-full
            transition-all

            ${
              darkMode
                ? "bg-zinc-800"
                : "bg-zinc-200"
            }
          `}
        >

          {darkMode ? "☀️" : "🌙"}

        </button>

      </div>

    </header>
  );
}