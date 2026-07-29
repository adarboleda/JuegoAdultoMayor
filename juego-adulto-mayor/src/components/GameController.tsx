"use client";

import { useState } from "react";
import { scenarios } from "@/data/scenarios";
import WelcomeScreen from "./WelcomeScreen";
import ScenarioCard from "./ScenarioCard";
import FeedbackModal from "./FeedbackModal";
import FinalScreen from "./FinalScreen";

type GamePhase = "welcome" | "playing" | "feedback" | "finished";

export default function GameController() {
  const [gamePhase, setGamePhase] = useState<GamePhase>("welcome");
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null);
  const [score, setScore] = useState(0);

  const currentScenario = scenarios[currentScenarioIndex];

  const handleStart = () => {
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
    if (nextIndex >= scenarios.length) {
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
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {gamePhase === "welcome" && <WelcomeScreen onStart={handleStart} />}

      {(gamePhase === "playing" || gamePhase === "feedback") && (
        <div className="relative">
          <ScenarioCard
            scenario={currentScenario}
            scenarioIndex={currentScenarioIndex}
            totalScenarios={scenarios.length}
            onOptionSelect={handleOptionSelect}
            selectedOption={selectedOption}
            isAnswered={gamePhase === "feedback"}
          />

          {gamePhase === "feedback" && selectedOption && (
            <FeedbackModal
              isCorrect={selectedOption === currentScenario.correctOption}
              feedback={currentScenario.feedback}
              isLastScenario={currentScenarioIndex === scenarios.length - 1}
              onNext={handleNext}
            />
          )}
        </div>
      )}

      {gamePhase === "finished" && (
        <FinalScreen
          score={score}
          total={scenarios.length}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
