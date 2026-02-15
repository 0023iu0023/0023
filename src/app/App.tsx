import { Header } from "./components/header";
import { BoardNavigation } from "./components/board-navigation";
import { OpinionThread } from "./components/opinion-thread";
import { useRandomColors } from "./hooks/use-random-colors";

const mockOpinions = [
  {
    id: 1001,
    title: "Mi primera opinión",
    content:
      "Esta es una opinión personal. No pretende imponer nada. Si estás de acuerdo o no, comenta abajo.",
    timestamp: "11 de febrero de 2026, 14:23",
    replies: [
      {
        id: 1002,
        author: "Anónimo",
        content:
          "Interesante punto de vista. Creo que tienes razón en parte, pero hay matices que considerar.",
        timestamp: "11 de febrero de 2026, 15:10",
      },
      {
        id: 1003,
        author: "Anónimo",
        content:
          "No estoy de acuerdo, pero respeto tu opinión.",
        timestamp: "11 de febrero de 2026, 16:45",
      },
    ],
  },
];

export default function App() {
  const colors = useRandomColors();

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: colors.background }}
    >
      <Header colors={colors} />
      <BoardNavigation colors={colors} />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div
          className="border-2 rounded-lg p-4 mb-6"
          style={{
            backgroundColor: colors.replyBg,
            borderColor: colors.replyBorder,
          }}
        >
          <h2
            className="font-bold mb-2"
            style={{ color: colors.textPrimary }}
          >
            📢 Reglas del tablón
          </h2>
          <ul className="text-sm text-gray-400 space-y-1">
            <li>• Las opiniones aquí son personales del autor (OP)</li>
            <li>• Los comentarios son totalmente anónimos</li>
            <li>• Respeta las opiniones ajenas, debate con argumentos</li>
            <li>• Este es un espacio de libre expresión</li>
          </ul>
        </div>

        <div className="space-y-6">
          {mockOpinions.map((opinion) => (
            <OpinionThread
              key={opinion.id}
              opinion={opinion}
              colors={colors}
            />
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500 border-t pt-6">
          <p className="italic">
            0023 © 2026 — Un espacio para el debate libre
          </p>
        </div>
      </main>
    </div>
  );
}
