import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, I18nManager } from 'react-native';
import Choose from './choose';

const testChooseData = {
    id: 192,
    question: "اربط كل طعام بمصدره",
    explanation: "اختر الطعام ومصدره الصحيح",
    challenge_data: {
      title: "اربط كل طعام بمصدره",
      pairs: [
        { problem: 'لحم أحمر🥩', answer: 'مصدر حيواني', color: '#E52020' },
        { problem: 'خضروات🥕🍅🌰', answer: 'مصدر نباتي', color: '#58CC02' },
        { problem: 'بيض 🥚', answer: 'مصدر حيواني', color: '#E52020' },
        { problem: 'لحم أبيض 🍗', answer: 'مصدر حيواني', color: '#E52020' },
        { problem: 'عصير 🍹', answer: 'مصدر نباتي', color: '#58CC02' },
        { problem: 'فواكه 🍓🍒🍍', answer: 'مصدر نباتي', color: '#58CC02' },
        { problem: 'جبن 🧀', answer: 'مصدر حيواني', color: '#E52020' },
        { problem: 'خبز 🍞', answer: 'مصدر نباتي', color: '#58CC02' },
        { problem: 'الحليب ومشتقاته 🥛', answer: 'مصدر حيواني', color: '#E52020' }
      ]
    }
  };
interface MatchingPair {
  problem: string;
  answer: string;
  color: string;
}

type SelectedItem =
  | { type: 'problem'; index: number }
  | { type: 'answer'; index: number }
  | null;

interface TextMatchingProps {
  exercises: { pairs: MatchingPair[]; title_en?: string; title_ar?: string }[];
  onComplete: (score: number) => void;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const MatchingScreen: React.FC<TextMatchingProps> = ({ exercises, onComplete }) => {
  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      onComplete(1);
    }
  };

  return (
    <Choose 
      challenge={testChooseData}
      onAnswer={handleAnswer}
      checkBtnDisplay={true}
    />
  );
};

export default MatchingScreen;

const styles = StyleSheet.create({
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
  itemText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  selectedItem: {
    borderWidth: 2,
    borderColor: '#2196f3',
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
