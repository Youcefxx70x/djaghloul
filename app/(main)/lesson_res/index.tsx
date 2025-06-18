import { useRouter } from 'expo-router';
import Markdown from 'react-native-markdown-display';
import { ArrowBigLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LoadingLottie from '~/components/anim/LoadingLottie';
import MainContainer from '~/components/main/MainContainer';
import { Button } from '~/components/ui/button';
import { getLesson } from '~/db/queries';
import { supabase } from '~/lib/supabase';
import { useQuery, QueryFunctionContext } from '@tanstack/react-query';
import PlayLesson from '~/components/lesson/PlayLesson';
import Loading from '~/components/anim/Loading';
import { hp, wp } from '~/helpers/common';
import LottieView from 'lottie-react-native';
import Snail from '~/components/anim/Snail';

interface Lesson {
  id: number;
  title: string;
  challenges: Array<{
    id: number;
    completed: boolean;
    challenge_options: Array<{ id: number }>;
    challenge_progress: Array<{ user_id: string; completed: boolean }>;
  }>;
}

const fetchLesson = async ({ queryKey }: QueryFunctionContext): Promise<Lesson | null> => {
  const [, lessonId] = queryKey;
  return getLesson(lessonId ? Number(lessonId) : undefined);
};

const chat = async ({ queryKey }: QueryFunctionContext): Promise<string> => {
  const [, message, challenges] = queryKey;
  if (!message) throw new Error('No message provided');

  const { data, error } = await supabase.functions.invoke('groq-chat', {
    body: { message, challenges },
  });
  if (error || !data?.content) throw new Error('Error fetching assistant response');
  return data.content;
};

const Index = () => {
  const router = useRouter();

  const { data: lesson, isLoading: isLessonLoading, isError: isLessonError } = useQuery<Lesson | null>({
    queryKey: ['lesson'],
    queryFn: fetchLesson,
  });

  const message = lesson?.title;
  const challenges = lesson?.challenges;

  const { data: response, isLoading: isChatLoading, isError: isChatError } = useQuery<string>({
    queryKey: ['response', message, challenges],
    queryFn: chat,
    enabled: !!message,
  });

  const [playLesson, setPlayLesson] = useState(false);

  if (isLessonLoading) return <LoadingLottie />;
  if (isLessonError || isChatError || !lesson) {
    return (
      <MainContainer>
        <Text>⚠️ Error loading lesson or response.</Text>
        <Button variant="ghost" onPress={() => router.back()}>
          <ArrowBigLeft size={30} fill="black" />
        </Button>
      </MainContainer>
    );
  }
  if (playLesson && response) {
    return <PlayLesson response={response} setPlayLesson={setPlayLesson} />;
  }

  return (
    <MainContainer>
      <ScrollView
        style={styles.markdownContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.header}>
          <Button variant="ghost" onPress={() => router.back()}>
            <ArrowBigLeft size={30} fill="black" />
          </Button>
        </View>

        {response ? (
          <View style={styles.contentContainer}>
            <View style={styles.markdownWrapper}>
              <Markdown style={arabicMarkdownStyles as any}>
                {response}
              </Markdown>
            </View>

            <TouchableOpacity onPress={() => setPlayLesson(true)}>
              <LottieView
                source={require('@/assets/lotties/play.json')}
                autoPlay
                loop
                style={styles.lottie}
              />
            </TouchableOpacity>
          </View>
        ) : (

          <View className='flex-1 items-center justify-center' style={styles.contentContainer}>
            <LottieView
              source={require('@/assets/lotties/book.json')}
              autoPlay
              loop
              style={{
                width: wp(80),
                height: wp(80),
                alignSelf: 'center',
              }}
            />
            <Text className='text-gray-500 text-3xl font-lalezar'>تحميل الدرس .....</Text>
          </View>
        )}
      </ScrollView>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  markdownContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#f9f9f9',
    // paddingVertical: 16,

  },
  scrollContent: {
    flexGrow: 1,
    width: '100%',
  },
  contentContainer: {
    height: '100%',
    width: '100%',
    paddingHorizontal: 16,
    gap: 20,
    paddingVertical: 25,

  },
  lottie: {
    width: hp(40),
    height: hp(40),
    alignSelf: 'center',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  markdownWrapper: {
    writingDirection: 'rtl',
    width: '100%',
  },
});

const arabicMarkdownStyles = {
  body: {
    textAlign: 'right',
    writingDirection: 'rtl',
    fontFamily: 'Lalezar_400Regular',
    color: '#2C3E50',
    fontSize: 18,
    lineHeight: 28,
  },
  heading1: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'right',
    writingDirection: 'rtl',
    color: '#1A5F7A',
    marginVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#E5E7EB',

    // force the whole <Text> block to hug the right edge
    alignSelf: 'flex-end',
  },
  heading2: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'right',
    writingDirection: 'rtl',
    color: '#2C5282',
    marginVertical: 12,
    alignSelf: 'flex-end',
  },
  heading3: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'right',
    writingDirection: 'rtl',
    color: '#2D3748',
    marginVertical: 10,
    alignSelf: 'flex-end',
  },

  paragraph: {
    fontSize: 18,
    lineHeight: 28,
    color: 'black',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 12,
  },
  list_item: {
    flexDirection: 'row-reverse',
    justifyContent: 'flex-start',
    fontSize: 18,
    lineHeight: 28,
    color: 'black',
    textAlign: 'right',
    writingDirection: 'rtl',
    paddingRight: 8,
    marginBottom: 8,
  },
  bullet_list_icon: {
    // the bullet itself
    textAlign: 'right',
    writingDirection: 'rtl',
    marginRight: 6,
  },
  ordered_list_icon: {
    // the numeric marker
    textAlign: 'right',
    writingDirection: 'rtl',
    marginRight: 6,
  },
  bullet_list: {
    paddingRight: 16,
    marginBottom: 16,
  },
  ordered_list: {
    paddingRight: 16,
    marginBottom: 16,
  },
  blockquote: {
    borderRightWidth: 4,
    borderRightColor: '#4299E1',
    paddingRight: 16,
    paddingVertical: 8,
    marginVertical: 16,
    backgroundColor: '#EBF8FF',
    borderRadius: 4,
  },
  link: {
    color: '#4299E1',
    textDecorationLine: 'underline',
    textAlign: 'right',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderRadius: 8,
    marginVertical: 16,
    alignSelf: 'center',
  },
  text: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
};

export default Index;
