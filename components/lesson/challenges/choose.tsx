import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Static test data for easier testing
export const testChooseData = {
  id: 1,
  question: "Match the calculations with their results",
  explanation: "Match each calculation with its correct result",
  challenge_data: {
    title: "Math Matching Challenge",
    pairs: [
      { problem: "2 + 3", answer: "5", color: "#FF6B6B" },  // Red
      { problem: "4 × 2", answer: "8", color: "#4ECDC4" },  // Teal
      { problem: "10 - 3", answer: "7", color: "#45B7D1" }, // Blue
      { problem: "12 ÷ 3", answer: "4", color: "#96CEB4" }, // Green
      { problem: "5 + 5", answer: "10", color: "#FFBE0B" }  // Yellow
    ]
  }
};

interface MatchingPair {
  problem: string;
  answer: string;
  color?: string;
}

type SelectedItem =
  | { type: 'problem'; index: number }
  | { type: 'answer'; index: number }
  | null;

interface ChooseChallengeProps {
  challenge: {
    id: number;
    question: string;
    explanation: string;
    challenge_data: {
      pairs: MatchingPair[];
      title?: string;
    };
  };
  onAnswer: (isCorrect: boolean, challengeId: number) => void;
  checkBtnDisplay?: boolean;
  speak?: (text: string) => Promise<void>;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const ChooseChallenge: React.FC<ChooseChallengeProps> = ({ challenge, onAnswer, speak }) => {
  const [matchingPairs, setMatchingPairs] = useState<MatchingPair[]>([]);
  const [numberLineAnswers, setNumberLineAnswers] = useState<MatchingPair[]>([]);
  const [selectedItem, setSelectedItem] = useState<SelectedItem>(null);
  const [matchedProblems, setMatchedProblems] = useState<boolean[]>([]);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  useEffect(() => {
    loadExercise();
  }, []);
  const loadExercise = () => {
    const { pairs } = challenge.challenge_data;
    setMatchingPairs(pairs);
    setMatchedProblems(new Array(pairs.length).fill(false));
    const uniqueAnswers = Array.from(
      new Map(pairs.map((p: MatchingPair) => [p.answer, p])).values()
    ) as MatchingPair[];
    setNumberLineAnswers(shuffleArray(uniqueAnswers));
    setScore(0);
    setSelectedItem(null);
    setCompleted(false);
  };

  const initializeGame = () => loadExercise();

  const handleItemPress = (type: 'problem' | 'answer', index: number) => {
    if (!selectedItem) {
      setSelectedItem({ type, index });
      return;
    }
    if (selectedItem.type === type) {
      setSelectedItem({ type, index });
      return;
    }

    const probIndex = type === 'problem' ? index : selectedItem.index;
    const ansIndex = type === 'answer' ? index : selectedItem.index;
    const selectedProblem = matchingPairs[probIndex];
    const selectedAnswer = numberLineAnswers[ansIndex];

    const match = selectedProblem.answer === selectedAnswer.answer;

    if (match && !matchedProblems[probIndex]) {
      const newMatched = [...matchedProblems];
      newMatched[probIndex] = true;
      setMatchedProblems(newMatched);
      const newScore = score + 1;
      setScore(newScore);
      if (newScore === matchingPairs.length) {
        setCompleted(true);
        onAnswer(true, challenge.id);
      }
    } else {
      // Incorrect match
      onAnswer(false, challenge.id);
    }
    setSelectedItem(null);
  };

  const restartExercise = () => {
    initializeGame();
  };

  if (!matchingPairs.length) return null;

  return (      <View className="flex-1">
      <View className="p-10 mb-5 justify-center items-center">
        <Text className="text-gray-600 font-semibold text-center text-3xl">
          {challenge.challenge_data.title || challenge.question}
        </Text>
      </View>

      <View className="flex-1 px-4">
        {completed ? (
          <View className="flex justify-center items-center">
            <Text className="text-lg mb-4">
              Exercise completed!
            </Text>
            <TouchableOpacity
              onPress={restartExercise}
              className="bg-blue-500 p-4 rounded-lg"
            >
              <Text className="text-white font-semibold">
                Try Again
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="flex-1">
            <View className="mb-8">
              {matchingPairs.map((pair, index) => (
                <TouchableOpacity
                  key={`problem-${index}`}
                  onPress={() => handleItemPress('problem', index)}
                style={[
                    styles.item,
                    { borderColor: pair.color || '#ddd' },
                    matchedProblems[index] && styles.matchedItem,
                    selectedItem?.type === 'problem' &&
                      selectedItem.index === index &&
                      styles.selectedItem,
                  ]}
                  disabled={matchedProblems[index]}
                >
                  <Text style={styles.itemText}>
                    {pair.problem}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View>
              {numberLineAnswers.map((answer, index) => (
                <TouchableOpacity
                  key={`answer-${index}`}
                  onPress={() => handleItemPress('answer', index)}
                style={[
                    styles.item,
                    { borderColor: answer.color || '#ddd' },
                    selectedItem?.type === 'answer' &&
                      selectedItem.index === index &&
                      styles.selectedItem,
                  ]}
                >
                  <Text style={styles.itemText}>
                    {answer.answer}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    borderWidth: 3,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  selectedItem: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  matchedItem: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  itemText: {
    fontSize: 16,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  problemContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 30,
  },
  problemButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    margin: 5,
    minWidth: 90,
    alignItems: 'center',
    elevation: 2,
  },
  numberLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  numberBox: {
    padding: 10,
    borderRadius: 10,
    margin: 5,
    minWidth: 40,
    alignItems: 'center',
    elevation: 2,
  },
  scoreText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    color: '#2c3e50',
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  resetButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignSelf: 'center',
  },
  resetButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#2196f3',
    padding: 15,
    borderRadius: 10,
    alignSelf: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ChooseChallenge;
