import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, View, Text } from "react-native";
import * as Speech from "expo-speech";
import MainContainer from "../main/MainContainer";
import { Button } from "../ui/button";
import { ArrowLeft, RecycleIcon } from "lucide-react-native";
import LottieView from "lottie-react-native";

const PlayLesson = ({
  response,
  setPlayLesson,
}: {
  response: string | undefined;
  setPlayLesson: (b: boolean) => void;
}) => {
  if (!response) return <Text>Loading...</Text>;

  const sections = response
    .split(/^###\s+/gm)
    .filter((section) => section.trim() !== "");
  const splittedSections = sections.map((section) =>
    section.trim().split(/\r?\n/)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [readyForNext, setReadyForNext] = useState(false);
  const [subSectionIndex, setSubsectionIndex] = useState(1);
  const [lessonEnd, setLessonEnd] = useState(false);

  const lottie = useRef<LottieView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const animateText = () => {
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.8);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const speakNextLine = (sectionIndex: number, lineIndex: number = 0) => {
  const section = splittedSections[sectionIndex];
  if (!section || lineIndex >= section.length) {
    setIsPlaying(false);
    setReadyForNext(true);
    return;
  }

  const isLastLineInLastSection =
    sectionIndex === splittedSections.length - 1 &&
    lineIndex === section.length - 1;

  const line = section[lineIndex];
  setIsPlaying(true);
  setSubsectionIndex(lineIndex);

  animateText();
  lottie.current?.play();

  Speech.speak(line?.replace(/[^A-Za-z0-9\u0600-\u06FF ]/g, ""), {
    language: "ar",
    pitch: 1.4,
    rate: 0.75,
    onDone: () => {
      lottie.current?.pause();
      if (isLastLineInLastSection) {
        setIsPlaying(false);
        setLessonEnd(true); // ✅ Mark lesson as done
        setReadyForNext(false);
      } else {
        speakNextLine(sectionIndex, lineIndex + 1);
      }
    },
  });
};

  const goToNext = () => {
    if (currentIndex < sections.length - 1) {
      Speech.stop();
      setReadyForNext(false);
      setSubsectionIndex(1);
      setCurrentIndex((prev) => {
        const next = prev + 1;
        speakNextLine(next);
        return next;
      });
    } else {
      setLessonEnd(true);
    }
  };

  const restart = useCallback(() => {
    Speech.stop();
    setReadyForNext(false);
    setIsPlaying(false);
    setCurrentIndex(0);
    setSubsectionIndex(0);
    setLessonEnd(false);
    speakNextLine(0);
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
    speakNextLine(0);
    restart()

    return () => {
      Speech.stop();
      fadeAnim.setValue(0);
      setCurrentIndex(0);
      setIsPlaying(false);
      setReadyForNext(false);
    };
  }, []);

  const sectionTitle = splittedSections[currentIndex]?.[0] ?? "";
  const currentLine =
    splittedSections[currentIndex]?.[subSectionIndex] ?? "";

  return (
    <MainContainer>
      <View className="flex-1 justify-between py-10">
        {/* Top Navigation */}
        <Button
          variant="ghost"
          onPress={() => setPlayLesson(false)}
          className="items-start justify-center flex-row bg-green-300 "
        >
          <ArrowLeft size={60} color="#334155" />
          <View><Text className="font-lalezar text-xl text-slate-700">
            الرجوع للدروس
          </Text></View>
        </Button>

        <View className="justify-center items-center px-10">
          {/* Section Title */}
          <Text className="text-center text-5xl font-lalezar py-4 text-[green]">
            {sectionTitle.replace(/[*_`#~\-+=>[\](){}!|]/g, " ")}
          </Text>

          {/* Animated Line */}
          {sectionTitle !== currentLine && (
            <Animated.Text
              style={{
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
                fontSize: 24,
                color: "#334155",
                textAlign: "center",
              }}
              className="font-lalezar py-5"
            >
              {currentLine.replace(/[*_`#~\-+=>[\](){}!|]/g, " ")}
            </Animated.Text>
          )}

          <LottieView
            ref={lottie}
            loop
            source={require("@/assets/lotties/owl.json")}
            style={{ width: 300, height: 200, alignSelf: "center" }}
          />

          {lessonEnd && (
            <Animated.View
              style={{ transform: [{ scale: scaleAnim }] }}
              className="mt-4"
            >
              <Button
                onPress={restart}
                className="animate-bounce max-w-[25%] border-2"
                variant={"super"}
              >
                <RecycleIcon size={60} color="#fff" />
              </Button>
            </Animated.View>
          )}
        </View>

        {/* Bottom Button */}
        <View className="items-center">
        {!lessonEnd && (<Button
          onPress={goToNext}
          disabled={!readyForNext || lessonEnd}
          variant="primaryOutline"
          className="min-w-[75%] border-2"
        >
          <Text className="text-xl font-lalezar">
              {lessonEnd
                ? "انتهى الدرس 🎉"
                : readyForNext
                ? "التالي"
                : isPlaying
                ? "جاري التحدث..."
                : "انتظر حتى ينتهي الدرس"}
                </Text>
      </Button>)}
        </View>
      </View>
    </MainContainer>
  );
};

const styles = StyleSheet.create({});

export default PlayLesson;
