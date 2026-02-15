import { Header } from "./app/components/header";
import { BoardNavigation } from "./app/components/board-navigation";
import { OpinionThread } from "./app/components/opinion-thread";
import { useRandomColors } from "./app/hooks/use-random-colors";

const mockOpinions = [
  {
    id: 1001,
    title: "Mi primera opinión",
    content: `Esta es una opinión personal. No pretende imponer nada. Si estás de acuerdo o no, comenta abajo.

La libertad de expresión es fundamental, pero también lo es escuchar diferentes perspectivas. Este es un espacio para debate sin censura.`,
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
        content: "No estoy de acuerdo, pero respeto tu opinión. Aquí está mi perspectiva...",
        timestamp: "11 de febrero de 2026, 16:45",
      },
    ],
  },
];

export default function App() {
  const colors = useRandomColors();

  return (
    <div className="page-shell" style={{ backgroundColor: colors.background }}>
      <Header colors={colors} />
      <BoardNavigation colors={colors} />

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-7">
        {/* Reglas */}
        <section
          className="card-figma border-figma p-6"
          style={{
            backgroundColor: colors.replyBg,
            borderColor: colors.replyBorder,
          }}
        >
          <h2 className="text-lg font-extrabold mb-3" style={{ color: colors.textPrimary }}>
            📢 Reglas del tablón
          </h2>

          <ul className="space-y-1 text-sm" style={{ color: colors.textPrimary }}>
            <li className="text-secondary-figma">• Las opiniones aquí son personales del autor (OP)</li>
            <li className="text-secondary-figma">• Los comentarios son totalmente anónimos</li>
            <li className="text-secondary-figma">• Respeta las opiniones ajenas, debate con argumentos</li>
            <li className="text-secondary-figma">• Este es un espacio de libre expresión</li>
          </ul>
        </section>

        {/* Threads */}
        {mockOpinions.map((opinion) => (
          <OpinionThread key={opinion.id} opinion={opinion} colors={colors} />
        ))}

        {/* Footer */}
        <footer
          className="text-center text-sm pt-6"
          style={{
            color: colors.textSecondary,
          }}
        >
          <div
            style={{
              height: 1,
              backgroundColor: colors.replyBorder,
              opacity: 0.35,
              marginBottom: 18,
            }}
          />
          <p className="italic">0023 © 2026 — Un espacio para el debate libre</p>
        </footer>
      </main>
    </div>
  );
}
