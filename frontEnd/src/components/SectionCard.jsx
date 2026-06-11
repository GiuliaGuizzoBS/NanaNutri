import { useState } from "react";

export default function SectionCard({ title, levels, darkMode }) {

  const [hoveredLevel, setHoveredLevel] = useState(null);

  return (
    <section className="mb-16 flex flex-col items-center">

      <h2 className="text-xl font-bold text-center mb-8">
        {title}
      </h2>

      <div className="flex flex-col items-center gap-4">

        {levels.map((level, index) => (

          <div
            key={level.number}
            className="relative flex items-center"
          >

            <button

              onClick={() =>
                setHoveredLevel(
                    hoveredLevel === level.number
                    ? null
                    : level.number
                )
            }

              className={`
                w-20
                h-20
                rounded-full

                ${
                  index % 3 === 0
                    ? "-translate-x-6"
                    : index % 3 === 1
                    ? "translate-x-6"
                    : ""
                }

                ${
                  level.completed
                    ? "bg-green-500 border-green-700"
                    : "bg-yellow-400 border-yellow-600"
                }

                border-b-8

                text-white
                text-2xl
                font-bold

                shadow-lg

                transition-all
                duration-150

                hover:brightness-110

                active:translate-y-2
                active:border-b-2
              `}
            >
              {level.number}
            </button>

            

              <div
                className={`
                    absolute
                    left-28
                    w-72
                    rounded-2xl
                    overflow-hidden
                    shadow-xl
                    z-50

                    transition-all
                    duration-300
                    ease-out

                    ${
                    hoveredLevel === level.number
                        ? "opacity-100 scale-100 translate-x-0"
                        : "opacity-0 scale-95 translate-x-2 pointer-events-none"
                    }

                    ${
                        darkMode
                        ? "bg-zinc-800"
                        : "bg-white"
                    }
                `}
              >

                <div
                  className={`
                    px-4
                    py-2
                    font-bold

                    ${
                      darkMode
                        ? "bg-zinc-700 text-white"
                        : "bg-zinc-200 text-zinc-900"
                    }
                  `}
                >
                  Nível {level.number}: {level.title}
                </div>

                <div
                  className={`
                    px-4
                    py-3
                    text-sm

                    ${
                      darkMode
                        ? "bg-zinc-800 text-zinc-200"
                        : "bg-zinc-100 text-zinc-800"
                    }
                  `}
                >
                  {level.description}
                    <button
                        className="
                          mt-4
                          w-full
                          py-2

                          rounded-xl

                          bg-green-500
                          border-b-4
                          border-green-700

                          text-white
                          font-bold

                          transition-all
                          duration-150

                          hover:brightness-110

                          active:translate-y-1
                          active:border-b-2
                        "
                    >
    Iniciar
  </button>
                </div>

              </div>

            

          </div>

        ))}

      </div>

    </section>
  );
}