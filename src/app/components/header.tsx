import type { ColorScheme } from "../hooks/use-random-colors";

interface HeaderProps {
  colors: ColorScheme;
}

export function Header({ colors }: HeaderProps) {
  return (
    <header
      className="border-b-4 shadow-lg"
      style={{
        backgroundColor: colors.headerBg,
        borderBottomColor: colors.headerBorder,
      }}
    >
      <div className="max-w-5xl mx-auto px-4 py-7 text-center">
        <h1
          className="text-4xl font-extrabold tracking-tight"
          style={{ color: colors.primary }}
        >
          0023
        </h1>

        <p
          className="mt-2 text-sm italic"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          Leas bajo tu propia cuenta. Las opiniones aquí son personales y sin censura.
        </p>
      </div>
    </header>
  );
}
