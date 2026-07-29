"use client";

interface WelcomeScreenProps {
  onStart: () => void;
}

const phases = [
  { icon: "💬", label: "Netiqueta", color: "bg-violet-100 text-violet-800" },
  { icon: "👣", label: "Huella Digital", color: "bg-blue-100 text-blue-800" },
  { icon: "🛡️", label: "Tu Escudo Protector", color: "bg-emerald-100 text-emerald-800" },
];

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-10">
      {/* Hero Card */}
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Colorful top bar */}
        <div className="h-4 bg-gradient-to-r from-violet-500 via-blue-500 to-emerald-500" />

        <div className="p-8 md:p-12 flex flex-col items-center gap-8">
          {/* Main icon */}
          <div className="text-8xl animate-bounce-slow select-none">🌐</div>

          {/* Title */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl md:text-5xl font-black text-gray-800 leading-tight">
              El Idioma del Respeto
              <br />
              <span className="text-violet-600">y Nuestra</span>{" "}
              <span className="text-blue-600">Huella Digital</span>
            </h1>
            <p className="text-2xl text-gray-600 font-medium mt-4">
              Un juego de decisiones para aprender a navegar
              <br />
              internet con <strong>seguridad y respeto</strong>.
            </p>
          </div>

          {/* Phase pills */}
          <div className="flex flex-wrap justify-center gap-3 w-full">
            {phases.map((phase) => (
              <div
                key={phase.label}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xl font-bold ${phase.color}`}
              >
                <span className="text-2xl">{phase.icon}</span>
                <span>{phase.label}</span>
              </div>
            ))}
          </div>

          {/* Info box */}
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 w-full text-center">
            <p className="text-xl text-amber-800 font-semibold">
              📚 Son <strong>10 situaciones</strong> de la vida real.
              <br />
              Lee cada pregunta y elige la mejor respuesta.
            </p>
          </div>

          {/* Start button */}
          <button
            onClick={onStart}
            className="w-full min-h-[100px] bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 active:scale-95 text-white text-4xl font-black rounded-3xl shadow-xl transition-all duration-200 flex items-center justify-center gap-4 mt-2 cursor-pointer"
            aria-label="Empezar el juego"
          >
            <span>🚀</span>
            <span>¡Empezar!</span>
          </button>
        </div>
      </div>
    </div>
  );
}
