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
  { key: 'edit', label: 'تعديل الحساب', icon: <Feather name="edit" size={20} />, route: '/profile/editprofile' },
  { key: 'الدروس', label: 'الدروس', icon: <MaterialIcons name="menu-book" size={20} />, route: '/learn' },
  { key: 'الخصوصية', label: 'الخصوصية', icon: <Feather name="award" size={20} />,route:'/learn' },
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
      <DrawerContent style={{width:wp(60), borderTopLeftRadius:wp(10), borderBottomLeftRadius:wp(10)}}>
      <SafeAreaView  style={{ flex: 1 }}>
        <DrawerHeader>
          <Heading size="3xl" >الاعدادات</Heading>
        </DrawerHeader>
        <DrawerBody>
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
                <Text style={styles.drawerItemText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
        </DrawerBody>
        <DrawerFooter>
          <Button className="flex-1 bg-red-500 rounded-full" onPress={handleLogout}>
            <Text className="text-white">تسجيل الخروج</Text>
          </Button>
        </DrawerFooter>
        </SafeAreaView>
      </DrawerContent>
    </Drawer>
  );
};

export default AppDrawer;

const styles = StyleSheet.create({
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(2.2),
    borderRadius: wp(4),
    marginBottom: hp(1.2),
    backgroundColor: '#F7F7FA',
    shadowColor: '#7B2CBF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    paddingHorizontal: wp(3),
    borderBottomWidth: 0,
  },
  drawerItemText: {
    fontSize: hp(2.3),
    marginLeft: wp(2.5),
    color: '#3A3557',
    fontWeight: '600',
    fontFamily: 'Lalezar_400Regular',
    letterSpacing: 0.5,
  },
  iconWrapper: {
    width: 34,
    height: 34,
    marginRight: wp(3),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E9D8FD',
    borderRadius: 17,
    shadowColor: '#7B2CBF',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 2,
  },
  drawerContent: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: wp(8),
    borderBottomLeftRadius: wp(8),
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 6 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 10,
    paddingHorizontal: wp(4),
    paddingTop: hp(3),
  },
  header: {
    borderBottomWidth: 0,
    marginBottom: hp(2),
    alignItems: "flex-end",
  },
  heading: {
    fontWeight: 'bold',
    fontSize: hp(3.5),
    color: '#7B2CBF',
    letterSpacing: 1.2,
    textAlign: 'right',
    alignSelf: "flex-end",
    marginBottom: hp(0.5),
  },
  body: {
    flex: 1,
    paddingVertical: hp(1.5),
    alignItems: 'flex-end',
  },
  menuList: {
    paddingVertical: hp(1.5),
  },
  footer: {
    paddingVertical: hp(2.5),
    borderTopWidth: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  logoutButton: {
    width: '92%',
    backgroundColor: '#FF3366',
    borderRadius: wp(4),
    paddingVertical: hp(1.7),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    alignSelf: 'center',
    marginTop: hp(1),
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: hp(2.3),
    fontFamily: 'Lalezar_400Regular',
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
    alignSelf: 'center',
  },
});
