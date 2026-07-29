"use client";

interface FeedbackModalProps {
  isCorrect: boolean;
  feedback: string;
  isLastScenario: boolean;
  onNext: () => void;
}

export default function FeedbackModal({
  isCorrect,
  feedback,
  isLastScenario,
  onNext,
}: FeedbackModalProps) {
  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Retroalimentación"
    >
      {/* Modal card */}
      <div
        className={`w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up`}
      >
        {/* Colored header */}
        <div
          className={`px-8 pt-8 pb-6 ${
            isCorrect
              ? "bg-gradient-to-r from-emerald-500 to-green-400"
              : "bg-gradient-to-r from-red-500 to-orange-400"
          }`}
        >
          <div className="flex items-center gap-5">
            <span className="text-7xl select-none">
              {isCorrect ? "🎉" : "😅"}
            </span>
            <div>
              <h2 className="text-4xl font-black text-white leading-tight">
                {isCorrect ? "¡Muy bien!" : "¡Casi!"}
              </h2>
              <p className="text-2xl text-white/90 font-semibold mt-1">
                {isCorrect
                  ? "Elegiste la respuesta correcta."
                  : "Esa no era la mejor opción."}
              </p>
            </div>
          </div>
        </div>

        {/* Explanation body */}
        <div className="bg-white px-8 py-7 space-y-6">
          <div className="flex items-start gap-4 bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
            <span className="text-4xl flex-shrink-0 mt-1">💡</span>
            <p className="text-2xl text-gray-800 font-medium leading-relaxed">
              {feedback}
            </p>
          </div>

          {/* Next button */}
          <button
            onClick={onNext}
            autoFocus
            className={`w-full min-h-[100px] text-white text-3xl font-black rounded-2xl shadow-lg active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer ${
              isLastScenario
                ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                : "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700"
            }`}
            aria-label={isLastScenario ? "Ver resultados finales" : "Ir al siguiente escenario"}
          >
            {isLastScenario ? (
              <>
                <span>🏆</span>
                <span>Ver mis Resultados</span>
              </>
            ) : (
              <>
                <span>Siguiente pregunta</span>
                <span>→</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
