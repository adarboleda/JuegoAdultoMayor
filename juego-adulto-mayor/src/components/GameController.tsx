"use client";

import { useState } from "react";
import { scenarios, Scenario } from "@/data/scenarios";
import WelcomeScreen from "./WelcomeScreen";
import ScenarioCard from "./ScenarioCard";
import FeedbackModal from "./FeedbackModal";
import FinalScreen from "./FinalScreen";

type GamePhase = "welcome" | "playing" | "feedback" | "finished";

const getRandomScenarios = (): Scenario[] => {
  const grouped = scenarios.reduce((acc, scenario) => {
    if (!acc[scenario.phase]) {
      acc[scenario.phase] = [];
    }
    acc[scenario.phase].push(scenario);
    return acc;
  }, {} as Record<string, Scenario[]>);

  const selected: Scenario[] = [];
  
  const phases = Object.keys(grouped).sort((a, b) => grouped[a][0].phaseNumber - grouped[b][0].phaseNumber);

  for (const phase of phases) {
    const phaseScenarios = grouped[phase];
    const shuffled = [...phaseScenarios].sort(() => 0.5 - Math.random());
    selected.push(...shuffled.slice(0, 1));
  }
  
  return selected;
};

export default function GameController() {
  const [gamePhase, setGamePhase] = useState<GamePhase>("welcome");
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null);
  const [score, setScore] = useState(0);
  const [activeScenarios, setActiveScenarios] = useState<Scenario[]>([]);

  const currentScenario = activeScenarios[currentScenarioIndex] || scenarios[0];

  const handleStart = () => {
    setActiveScenarios(getRandomScenarios());
    setGamePhase("playing");
  };

  const handleOptionSelect = (option: "A" | "B") => {
    setSelectedOption(option);
    if (option === currentScenario.correctOption) {
      setScore((prev) => prev + 1);
    }
    setGamePhase("feedback");
  };

  const handleNext = () => {
    const nextIndex = currentScenarioIndex + 1;
    if (nextIndex >= activeScenarios.length) {
      setGamePhase("finished");
    } else {
      setCurrentScenarioIndex(nextIndex);
      setSelectedOption(null);
      setGamePhase("playing");
    }
  };

  const handleRestart = () => {
    setGamePhase("welcome");
    setCurrentScenarioIndex(0);
    setSelectedOption(null);
    setScore(0);
    setActiveScenarios([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {gamePhase === "welcome" && <WelcomeScreen onStart={handleStart} />}

      {(gamePhase === "playing" || gamePhase === "feedback") && (
        <div className="relative">
          <ScenarioCard
            scenario={currentScenario}
            scenarioIndex={currentScenarioIndex}
            totalScenarios={activeScenarios.length}
            onOptionSelect={handleOptionSelect}
            selectedOption={selectedOption}
            isAnswered={gamePhase === "feedback"}
          />

          {gamePhase === "feedback" && selectedOption && (
            <FeedbackModal
              isCorrect={selectedOption === currentScenario.correctOption}
              feedback={currentScenario.feedback}
              isLastScenario={currentScenarioIndex === activeScenarios.length - 1}
              onNext={handleNext}
            />
          )}
        </div>
      )}

      {gamePhase === "finished" && (
        <FinalScreen
          score={score}
          total={activeScenarios.length}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
