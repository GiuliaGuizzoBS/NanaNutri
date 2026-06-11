export default function SectionCard({ title, levels }) {
  return (
    // Container da seção inteira
    <section className="mb-16 flex flex-col items-center">

      {/* Título da seção */}
      <h2 className="text-xl font-bold text-center mb-8">
        {title}
      </h2>

      {/* Container que organiza os níveis verticalmente */}
      <div className="flex flex-col items-center gap-4">

        {/* Percorre todos os níveis da seção */}
        {levels.map((level, index) => (

          <button
            key={level.number}

            className={`
              /* Tamanho do botão */
              w-20
              h-20

              /* Formato circular */
              rounded-full

              /* Caminho sinuoso */
              ${
                index % 3 === 0
                  ? "-translate-x-6"   // desloca para a esquerda
                  : index % 3 === 1
                  ? "translate-x-6"    // desloca para a direita
                  : ""                 // permanece centralizado
              }

              /* Cor baseada no progresso */
              ${
                level.completed
                  ? "bg-green-500 border-green-700"
                  : "bg-yellow-400 border-yellow-600"
              }

              /* Efeito 3D */
              border-b-8

              /* Texto */
              text-white
              text-2xl
              font-bold

              /* Sombra */
              shadow-lg

              /* Animações */
              transition-all
              duration-150

              /* Clareia ao passar o mouse */
              hover:brightness-110

              /* Simula botão sendo pressionado */
              active:translate-y-2
              active:border-b-2
            `}
          >

            {/* Exibe apenas o número do nível */}
            {level.number}

          </button>

        ))}

      </div>

    </section>
  );
}