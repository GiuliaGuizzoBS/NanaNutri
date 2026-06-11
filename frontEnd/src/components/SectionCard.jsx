import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function SectionCard({ title, levels, darkMode }) {

  const [hoveredLevel, setHoveredLevel] = useState(null);

  const navigate = useNavigate();

  return (
    <section className="mb-16 flex flex-col items-center">

      <h2 className="text-xl font-bold text-center mb-8">
        {title}
      </h2>

      <div className="flex flex-col items-center gap-4">

        {levels.map((level, index) => (

          <div
            key={level.id}
            className="relative flex flex-col items-center"
          >

            <button

              onClick={() =>
                setHoveredLevel(
                    hoveredLevel === level.id
                    ? null
                    : level.id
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

                   /* MOBILE */
                    top-24
                    left-1/2
                    -translate-x-1/2

                    w-[90vw]
                    max-w-xs

                    /* DESKTOP */
                    md:top-1/2
                    md:left-28
                    md:translate-x-0
                    md:-translate-y-1/2

                    md:w-72
                    md:max-w-none

                    rounded-2xl
                    overflow-hidden
                    shadow-xl
                    z-50

                    transition-all
                    duration-300
                    ease-out

                    ${
                    hoveredLevel === level.id
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 pointer-events-none"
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

                        onClick={() =>
                            navigate(`/nivel/${level.id}`)
                        }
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