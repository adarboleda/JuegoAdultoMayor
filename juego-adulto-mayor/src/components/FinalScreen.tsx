"use client";

interface FinalScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
}

function getResultData(score: number, total: number) {
  const pct = score / total;
  if (pct === 1) {
    return {
      emoji: "🏆",
      title: "¡Perfecto! ¡Puntaje Máximo!",
      subtitle: "¡Eres un experto en Netiqueta y Huella Digital!",
      color: "from-amber-400 to-yellow-400",
      bg: "from-amber-50 to-yellow-50",
    };
  }
  if (pct >= 0.7) {
    return {
      emoji: "⭐",
      title: "¡Muy Bien Hecho!",
      subtitle: "Tienes un gran conocimiento sobre seguridad digital.",
      color: "from-emerald-500 to-teal-400",
      bg: "from-emerald-50 to-teal-50",
    };
  }
  return {
    emoji: "💪",
    title: "¡Buen Intento!",
    subtitle: "Puedes volver a jugar para reforzar lo aprendido.",
    color: "from-blue-500 to-violet-500",
    bg: "from-blue-50 to-violet-50",
  };
}

const tips = [
  { icon: "🔒", text: "Cuida tu privacidad en redes sociales." },
  { icon: "✍️", text: "Escribe con respeto y buena ortografía." },
  { icon: "📷", text: "Pide permiso antes de publicar fotos de otros." },
  { icon: "🔑", text: "Usa verificación en dos pasos en tus cuentas." },
  { icon: "👣", text: "Recuerda: cada clic deja una huella digital." },
];

export default function FinalScreen({
  score,
  total,
  onRestart,
}: FinalScreenProps) {
  const result = getResultData(score, total);
  const starsFilled = Math.round((score / total) * 5);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-6 md:p-10 bg-gradient-to-br ${result.bg}`}
    >
      <div className="w-full max-w-3xl space-y-6">

        {/* Main result card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Gradient header */}
          <div className={`bg-gradient-to-r ${result.color} p-8 text-center`}>
            <div className="text-9xl select-none mb-4">{result.emoji}</div>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              {result.title}
            </h1>
            <p className="text-2xl text-white/90 font-semibold mt-3">
              {result.subtitle}
            </p>
          </div>

          {/* Score display */}
          <div className="p-8 text-center space-y-4">
            <p className="text-2xl font-bold text-gray-500 uppercase tracking-widest">
              Tu puntuación
            </p>
            <div className="flex items-center justify-center gap-4">
              <span className="text-7xl md:text-8xl font-black text-gray-800">
                {score}
              </span>
              <span className="text-5xl font-bold text-gray-400">
                / {total}
              </span>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-2 text-4xl" aria-label={`${starsFilled} estrellas de 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < starsFilled ? "text-yellow-400" : "text-gray-200"}>
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tips card */}
        <div className="bg-white rounded-3xl shadow-xl p-7 space-y-4">
          <h2 className="text-3xl font-black text-gray-800 text-center">
            📋 Recuerda Siempre…
          </h2>
          <ul className="space-y-3">
            {tips.map((tip) => (
              <li
                key={tip.text}
                className="flex items-center gap-4 bg-gray-50 rounded-2xl p-4"
              >
                <span className="text-3xl flex-shrink-0">{tip.icon}</span>
                <span className="text-xl font-semibold text-gray-700">
                  {tip.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Restart button */}
        <button
          onClick={onRestart}
          className="w-full min-h-[100px] bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 active:scale-95 text-white text-3xl font-black rounded-3xl shadow-xl transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
          aria-label="Volver a jugar desde el principio"
        >
          <span>🔄</span>
          <span>¡Jugar de Nuevo!</span>
        </button>
      </div>
    </div>
  );
}
