import { useRouter } from 'expo-router';
import React, { useContext, useState } from 'react';
import { FlatList, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { upsertUserProgress } from '~/actions/user-progress';
import LoadingLottie from '~/components/anim/LoadingLottie';
import { MainContext } from '~/components/context/Context';
import List from '~/components/main/courses/List';
import MainContainer from '~/components/main/MainContainer';
import { getCourses, getUserProgress } from '~/db/queries';
import { hp, wp } from '~/helpers/common';

const Courses = () => {
  const [pending, setPending] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const router = useRouter();
  const { data, isLoading, refetch } = useContext(MainContext);

  if (!data || isLoading) return <LoadingLottie />;
  const courses = data[3];
  const userProgress = data[0];

  const handleSelect = (id: number) => {
    setSelectedCourse(id);
  };

  const handleContinue = async () => {
    if (!selectedCourse) return;
    setPending(true);
    await upsertUserProgress(selectedCourse);
    await refetch();
    setPending(false);
    router.replace('/learn');
  };

  return (
    <MainContainer>
      <View style={styles.container}>
        <View className='px-4 flex-1'>
          <Text style={styles.headerText}>اختر المادة</Text>
          <FlatList
            data={courses}
            keyExtractor={(item: any) => item.id}
            renderItem={({ item }) => (
              <List
                Press={handleSelect}
                item={item}
                activeCourseId={selectedCourse}
                disabled={pending}
                hor={false}
              />
            )}
            ListEmptyComponent={
              <View className="items-center mt-10">
                <Text className="text-gray-500">Nothing was found</Text>
              </View>
            }
            ItemSeparatorComponent={() => <View className="h-4" />}
            contentContainerStyle={{ paddingBottom: 80 }}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !selectedCourse && styles.continueButtonDisabled
            ]}
            onPress={handleContinue}
            disabled={!selectedCourse || pending}
          >
            <Text style={styles.continueButtonText}>متابعة</Text>
          </TouchableOpacity>
        </View>
      </View>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
  headerText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(3.5),
    textAlign: 'center',
    color: '#EAB308',
    marginVertical: hp(2),
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: wp(4),
    paddingBottom: hp(4),
    paddingTop: hp(2),
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  continueButton: {
    backgroundColor: '#22C55E',
    paddingVertical: hp(2),
    borderRadius: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#F7F7F7',
  },
  continueButtonText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.5),
    color: '#FFFFFF',
    textAlign: 'center',
  }
});

export default Courses;
