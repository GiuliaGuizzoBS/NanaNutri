import { useParams } from "react-router-dom";

export default function Level() {

  const { id } = useParams();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">

      <h1 className="text-3xl font-bold mb-4">
        Nível {id}
      </h1>

      <p>
        Conteúdo do nível será exibido aqui.
      </p>

    </div>
  );
}