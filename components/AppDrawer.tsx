import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View , Text} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader } from "~/components/ui/drawer";
import { Heading } from "~/components/ui/heading";
import { Text as UiText } from "~/components/ui/text";
import { Button } from "~/components/ui/button";
import { supabase } from "~/lib/supabase";
import { hp, wp } from "~/helpers/common";
import { SafeAreaView } from "react-native-safe-area-context";

const MENU_ITEMS = [
  { key: 'edit', label: 'Edit Profile', icon: <Feather name="edit" size={20} />, route: '/profile/editprofile' },
  { key: 'lessons', label: 'Lessons', icon: <MaterialIcons name="menu-book" size={20} />, route: '/lessons' },
  { key: 'challenges', label: 'Challenges', icon: <Feather name="award" size={20} />, route: '/challenges' },
  { key: 'medals', label: 'Medals', icon: <Feather name="award" size={20} />, route: '/medals' }
];

type AppDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

const AppDrawer: React.FC<AppDrawerProps> = ({ isOpen, onClose }) => {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) router.replace("/");
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} size="md" anchor="right"   >
      <DrawerBackdrop />
      <DrawerContent>
      <SafeAreaView>
        <DrawerHeader>
          <Heading size="3xl">Menu</Heading>
        </DrawerHeader>
        <DrawerBody>
          <ScrollView showsVerticalScrollIndicator={false}>
            {MENU_ITEMS.map(item => (
              <TouchableOpacity
                key={item.key}
                style={styles.drawerItem}
                onPress={() => {
                  onClose();
                  router.push(item.route as any);
                }}
              >
                <View style={styles.iconWrapper}>{item.icon}</View>
                <Text >{item.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </DrawerBody>
        <DrawerFooter>
          <Button className="flex-1" onPress={handleLogout}>
            <Text>Logout</Text>
          </Button>
        </DrawerFooter>
        </SafeAreaView>
      </DrawerContent>
    </Drawer>
  );
};

export default AppDrawer;

const styles = StyleSheet.create({
  drawerItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: hp(2),borderBottomColor:"#ccc",borderBottomWidth:1 },
  drawerItemText: { fontSize: 16, marginLeft: wp(2) },
  iconWrapper: { width: 24, marginRight: wp(3),height:24},
});
