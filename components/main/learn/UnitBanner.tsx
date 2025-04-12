// components/UnitBanner.tsx
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { NotebookText } from "lucide-react-native";
import { Button } from "~/components/ui/button";

type Props = {
  title: string;
  description: string;
};

const UnitBanner = ({ title, description }: Props) => {
  const router = useRouter();

  return (
    <View className="w-full bg-green-500 rounded-xl p-5 flex-row justify-between items-center">
      <View className="space-y-2.5">
        <Text className="text-white text-2xl font-bold">{title}</Text>
        <Text className="text-white text-xl">{description}</Text>
      </View>

      <Button size="lg" variant="secondary"
        className="hidden xl:flex-row items-center bg-green-700 px-4 py-2 rounded-md border-2 border-b-4 active:border-b-2 border-green-900"
        onPress={() => router.push("./lesson")}
      >
        <NotebookText color="white" size={20} className="mr-2" />
        <Text className="text-white font-semibold">Continue</Text>
      </Button>
    </View>
  );
};

export default UnitBanner;
