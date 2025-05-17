import { Button } from "@/components/ui/button";
import { Drawer, DrawerBackdrop, DrawerContent, DrawerHeader, DrawerBody, DrawerFooter } from "@/components/ui/drawer";
import { Heading } from "@/components/ui/heading";

import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { upsertUserProgress } from "~/actions/user-progress";
import List from "../main/courses/List";
	
export default function CoursesDrawer({showDrawer, setShowDrawer,courses,refetch,userProgress}:{showDrawer:boolean,setShowDrawer:(val:boolean)=>void,courses:any,refetch:()=>void,userProgress:any}) {

            const [pending,setPending]=useState(false)
            const onPress = async (id: number) => {
              setPending(true)
              await upsertUserProgress(id)
              await refetch()
              setPending(false)
          
            };
          return (
            <>
            
              <Drawer
                isOpen={showDrawer || pending}
                onClose={() => {
                  setShowDrawer(false);
                }}
                size="md" anchor="top" 
              >
                <DrawerBackdrop />
                <DrawerContent >
                <SafeAreaView>
                    <View className="h-full ">
                        <DrawerHeader className="border-b-2 border-neutral-400 opacity-90 ">
                            <Text className="w-full text-center  uppercase text-3xl font-lalezar pt-2 text-slate-600" >Courses</Text>
                        </DrawerHeader>
                        <DrawerBody>
                            <View className="w-full">
                        <FlatList 
                                    horizontal={true}
                                    data={courses}
                                    keyExtractor={(item:any) => item.id}
                                    renderItem={({ item }) => <List Press={onPress} item={item} activeCourseId={userProgress?.active_course_id} disabled={pending} hor={true} />}
                                    ListEmptyComponent={
                                    <View className="items-center mt-10">
                                        <Text className="text-gray-500">Nothing was found</Text>
                                    </View>
                                    }
                                    ItemSeparatorComponent={() => <View className="w-8" />}
                                    showsVerticalScrollIndicator={false}
                                />
                                </View>
                        </DrawerBody>
                        <DrawerFooter >
                            <Button
                            disabled={pending}
                            onPress={() => {
                                setShowDrawer(false);
                            }}
                            className="w-60 mx-auto "
                            >
                            okay
                            </Button>
                        </DrawerFooter>
                  </View>
                  </SafeAreaView>
                </DrawerContent>
              </Drawer>
            </>
          );
        };