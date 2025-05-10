import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { Check, Crown, Star } from "lucide-react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { useEffect, useMemo, useState } from "react";
import { Button } from "~/components/ui/button";
import CourseCard from "./CourseCard";
import { useCourseModal } from "~/store/useStore";

type Props = {
  id: number;
  index: number;
  totalCount: number;
  current: boolean;
  locked: boolean;
  percentage: number;
  title: string;
};

export default function LessonButton({
  id,
  index,
  totalCount,
  current,
  locked,
  percentage,
  title,
}: Props) {
   const {isOpen,open,setParams,setTitle,close}=useCourseModal()
  const [visible, setVisible] = useState<boolean>(false);
  const router = useRouter();
  const cycleLength = 8;
  const cycleIndex = index % cycleLength;

  const indentationLevel = useMemo(() => {
    if (cycleIndex <= 2) return cycleIndex;
    if (cycleIndex <= 4) return cycleIndex - 4;
    if (cycleIndex <= 6) return 4 - cycleIndex;
    return 8 - cycleIndex;
  }, [cycleIndex]);

  const rightOffset = indentationLevel * 60;
  const isCompleted = !locked && !current;
  const isFirst = index === 0;
  const isLast = index === totalCount;
  const Icon = isCompleted ? Check : isLast ? Crown : Star;
  const href:any=isCompleted?`/lesson/${id}`:"/lesson"

  const onPress = () => {
    console.log("hello")
    
    if (!locked) {
      router.replace(href);
    }
  };

  useEffect(()=>{
    if(visible){
        close()
        open();
        setParams(locked,href)
        console.warn(locked)
       setTitle(title)

    }else{
      close()

    }
   
  },[visible])

  useEffect(()=>{if (!isOpen)setVisible(isOpen)},[isOpen])

  return (
    <View
      // This container now handles relative positioning
      className="relative items-end"
      style={{
        marginTop: isFirst && !isCompleted ? 60 : 24,
        marginRight: rightOffset,
      }}
    >
      {current ? (
        <View className="relative items-center">
          <View className="absolute -top-8 left-0 bg-white px-8 py-2 border-2 border-green-500 rounded-xl z-10 animate-bounce">
            <Text className="text-green-500 font-bold uppercase">Start</Text>
          </View>

          <AnimatedCircularProgress
            size={102}
            width={8}
            fill={isNaN(percentage) ? 0 : percentage}
            tintColor="#4CAF50"
            backgroundColor="#e5e7eb"
            rotation={0}
          >
            {() => (
              <Button
                className={`h-[70px] w-[70px] rounded-full border-b-[8px] ${
                  locked ? "bg-gray-200" : "bg-green-600"
                }`}
                onPress={() => setVisible((prev) => !prev)}
                disabled={locked}
                variant="ghost"
              >
                <Icon
                  color={locked ? "#9ca3af" : isCompleted ? "#4CAF50" : "#fff"}
                  size={32}
                />
              </Button>
            )}
          </AnimatedCircularProgress>

          {/* Wrap CourseCard inside an absolute container */}
          {visible && (
            <View className="absolute top-[120px] z-20">
              <CourseCard title={title} onPress={onPress} />
            </View>
          )}
        </View>
      ) : (
        <Button
          onPress={onPress}
          disabled={locked}
          variant="ghost"
          className={`h-[70px] w-[70px] items-center justify-center rounded-full border-b-[8px] ${
            locked ? "bg-gray-300" : "bg-green-600"
          }`}
        >
          <Icon
            color={locked ? "#9ca3af" : isCompleted ? "#4CAF50" : "#fff"}
            size={32}
          />
        </Button>
      )}

    </View>
  );
}
