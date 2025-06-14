// ShopScreen.js
import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { hp, wp } from '~/helpers/common';
import { Button } from '~/components/ui/button';
import { LinearGradient } from 'expo-linear-gradient';
import Items from '~/components/main/shop/Items';
import { MainContext } from '~/components/context/Context';
import Loading from '~/components/anim/Loading';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { clearDailyChallengeStorage } from '~/utils/clearAsyncStorage';

export default function ShopScreen() {
  const { data, isLoading, setRefresh } = useContext(MainContext);
  const [userProgress] = data;
  const router = useRouter();

  return (
    <View
      
      style={styles.container}
    >
      <View style={styles.mainContent}>
        <View
            style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <Image 
              source={require('@/assets/images/treasure chest.png')} 
              style={styles.headerImage}
            />
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>المتجر</Text>
              <Text style={styles.headerSubtitle}>احصل على مكافآت متنوعة</Text>
            </View>
          </View>
          <LottieView
              source={require('@/assets/lotties/c.json')}
              autoPlay
              loop
              style={{ width: wp(30), height: hp(15), position: 'absolute', top: hp(17.5), right: wp(38) }}
              
            />

          <View
            style={styles.premiumCard}
          >
            <View style={styles.premiumCardContent}>
              <View style={styles.premiumRow}>
                <Image 
                  source={require('@/assets/icons/flash.png')} 
                  style={styles.flashIcon}
                />
                <Text style={styles.premiumText}>مالانهاية من القلوب</Text>
              </View>

              <Button 
                variant="secondary" 
                style={styles.upgradeButton}
                onPress={() => router.push('/premium-features')}
              >
      
                <Text className='text-[#FF3366] font-lalezar text-3xl pt-5' >تطوير الحساب</Text>
              </Button>
            </View>
          </View>
        </View>

        <View style={styles.itemsContainer}>
          <Items 
            hearts={userProgress?.hearts || 0} 
            points={userProgress?.points || 0} 
            setRefresh={setRefresh} 
          />
          {isLoading && <Loading />}
        </View>
      </View>
      {/* Debug/Dev Button to clear AsyncStorage for daily challenges
      <Button
        variant="danger"
        style={{ margin: 20, backgroundColor: '#FF3366' , marginBottom:hp(10)}}
        onPress={clearDailyChallengeStorage}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>Reset Daily Challenge Storage</Text>
      </Button> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#F0F3FF"
  },
  mainContent: {
    flex: 1,
  },
  headerGradient: {
    padding: wp(4),
    paddingTop: hp(5),
    borderBottomLeftRadius: wp(10),
    borderBottomRightRadius: wp(10),
    shadowColor: '#7B2CBF',
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.3,
    shadowRadius: wp(3),
    elevation: 8,
    backgroundColor:"#7B2CBF"
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    height: hp(20),
    justifyContent: "space-around",
  },
  headerImage: {
    resizeMode: 'contain',
    width: wp(35),
    height: hp(16),
    borderRadius: wp(12),
   
  },
  headerTextContainer: {
    paddingHorizontal: wp(2),
    flexDirection: "column",
    alignItems: "flex-end",
    height: hp(15),
    width: wp(50),
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(4),
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  headerSubtitle: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.2),
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: hp(0.5),
  },
  premiumCard: {
    borderRadius: wp(5),
    marginTop: hp(5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(0.5) },
    shadowOpacity: 0.2,
    shadowRadius: wp(2),
    elevation: 5,
    backgroundColor:"#FF3366"
  },
  premiumCardContent: {
    padding: wp(4),
    borderRadius: wp(5),
  },
  premiumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: wp(3),
    borderRadius: wp(4),
  },
  flashIcon: {
    width: wp(13),
    height: hp(6),
  },
  premiumText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.8),
    color: 'white',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  upgradeButton: {
    height: hp(7),
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 200.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: wp(4),
  },
  upgradeButtonText: {
    fontFamily: 'Lalezar_400Regular',
    fontSize: hp(2.8),
    color: '#FF3366',
    letterSpacing: wp(0.5),
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,

  
  },
  itemsContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: wp(5),
    marginTop: hp(2),
    paddingBottom: hp(9),
  },
});
