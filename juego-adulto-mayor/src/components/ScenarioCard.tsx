"use client";

import { Scenario } from "@/data/scenarios";

interface ScenarioCardProps {
  scenario: Scenario;
  scenarioIndex: number;
  totalScenarios: number;
  onOptionSelect: (option: "A" | "B") => void;
  selectedOption: "A" | "B" | null;
  isAnswered: boolean;
}

const phaseColors: Record<number, { bg: string; badge: string; border: string }> = {
  1: {
    bg: "from-violet-50 to-purple-50",
    badge: "bg-violet-600",
    border: "border-violet-300",
  },
  2: {
    bg: "from-blue-50 to-cyan-50",
    badge: "bg-blue-600",
    border: "border-blue-300",
  },
  3: {
    bg: "from-emerald-50 to-teal-50",
    badge: "bg-emerald-600",
    border: "border-emerald-300",
  },
};

export default function ScenarioCard({
  scenario,
  scenarioIndex,
  totalScenarios,
  onOptionSelect,
  selectedOption,
  isAnswered,
}: ScenarioCardProps) {
  const colors = phaseColors[scenario.phaseNumber];
  const progressPct = ((scenarioIndex) / totalScenarios) * 100;

  const getOptionStyle = (option: "A" | "B") => {
    const base =
      "w-full min-h-[110px] text-left p-6 rounded-2xl shadow-md transition-all duration-200 border-2 flex items-start gap-4 cursor-pointer";

    if (!isAnswered) {
      return `${base} bg-white border-gray-200 hover:border-violet-400 hover:shadow-lg active:scale-[0.98] hover:bg-violet-50`;
    }

    if (option === scenario.correctOption) {
      return `${base} bg-emerald-50 border-emerald-500 shadow-emerald-200`;
    }

    if (option === selectedOption && option !== scenario.correctOption) {
      return `${base} bg-red-50 border-red-400 shadow-red-200`;
    }

    return `${base} bg-white border-gray-200 opacity-60`;
  };

  const getOptionIcon = (option: "A" | "B") => {
    if (!isAnswered) return null;
    if (option === scenario.correctOption) return "✅";
    if (option === selectedOption) return "❌";
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 md:p-8 pt-6">
      <div className="w-full max-w-3xl space-y-5">

        {/* Phase badge + progress */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span
              className={`${colors.badge} text-white text-xl font-bold px-5 py-2 rounded-full flex items-center gap-2`}
            >
              <span>{scenario.phaseIcon}</span>
              <span>Fase {scenario.phaseNumber}: {scenario.phase}</span>
            </span>
            <span className="text-2xl font-bold text-gray-500">
              {scenarioIndex + 1} / {totalScenarios}
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="h-4 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Situation card */}
        <div
          className={`bg-gradient-to-br ${colors.bg} border-2 ${colors.border} rounded-3xl p-7 shadow-lg`}
        >
          <div className="flex items-start gap-4">
            <span className="text-5xl select-none flex-shrink-0">🤔</span>
            <div>
              <p className="text-lg font-bold text-gray-500 uppercase tracking-widest mb-2">
                Situación
              </p>
              <p className="text-2xl md:text-3xl font-semibold text-gray-800 leading-relaxed">
                {scenario.situation}
              </p>
            </div>
          </div>
        </div>

        {/* Answer prompt */}
        <p className="text-2xl font-bold text-center text-gray-600">
          ¿Cuál es la mejor opción? 👇
        </p>

        {/* Options */}
        <div className="space-y-4">
          {(["A", "B"] as const).map((option) => {
            const text = option === "A" ? scenario.optionA : scenario.optionB;
            const icon = getOptionIcon(option);

            return (
              <button
                key={option}
                onClick={() => !isAnswered && onOptionSelect(option)}
                disabled={isAnswered}
                className={getOptionStyle(option)}
                aria-label={`Opción ${option}: ${text}`}
              >
                {/* Letter badge */}
                <span className="flex-shrink-0 w-14 h-14 rounded-full bg-gray-700 text-white text-2xl font-black flex items-center justify-center shadow">
                  {option}
                </span>

                {/* Text */}
                <span className="text-2xl md:text-2xl font-semibold text-gray-800 leading-snug flex-1 self-center">
                  {text}
                </span>

                {/* Result icon */}
                {icon && (
                  <span className="text-4xl flex-shrink-0 self-center">{icon}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
