import React from 'react';
import {
    Modal,
    View,
    Text,
    StyleSheet,
    Animated,
    TouchableOpacity,
    Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { hp, wp } from '~/lib/helpers/common';

interface CustomAlertProps {
    visible: boolean;
    points: number;
    onClose: () => void;
}

const CustomAlert: React.FC<CustomAlertProps> = ({ visible, points, onClose }) => {
    const [scaleAnim] = React.useState(new Animated.Value(0));

    React.useEffect(() => {
        if (visible) {
            Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                tension: 50,
                friction: 7
            }).start();
        } else {
            scaleAnim.setValue(0);
        }
    }, [visible]);

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
        >
            <View style={styles.modalOverlay}>
                <Animated.View style={[
                    styles.alertContainer,
                    { transform: [{ scale: scaleAnim }] }
                ]}>
                    <LinearGradient
                        colors={['#FFD700', '#FFA500']}
                        style={styles.gradientContainer}
                    >
                        <Image 
                            source={require('@/assets/images/treasure chest.png')}
                            style={styles.trophyImage}
                        />
                        
                        <Text style={styles.congratsText}>مبروك! 🎉</Text>
                        
                        <View style={styles.pointsContainer}>
                            <Image 
                                source={require('@/assets/icons/flash.png')}
                                style={styles.flashIcon}
                            />
                            <Text style={styles.pointsText}>{points}</Text>
                        </View>

                        <Text style={styles.descriptionText}>لقد ربحت نقاط جديدة!</Text>

                        <TouchableOpacity 
                            style={styles.closeButton}
                            onPress={onClose}
                        >
                            <LinearGradient
                                colors={['#58CC02', '#4CAF50']}
                                style={styles.gradientButton}
                            >
                                <Text style={styles.closeButtonText}>رائع!</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </LinearGradient>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertContainer: {
        width: wp(80),
        borderRadius: wp(5),
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    gradientContainer: {
        padding: wp(6),
        alignItems: 'center',
    },
    trophyImage: {
        width: wp(30),
        height: wp(30),
        marginBottom: hp(2),
    },
    congratsText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(4),
        color: '#fff',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    pointsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: hp(2),
        backgroundColor: 'rgba(0, 90, 0, 100)',
        padding: wp(3),
        borderRadius: wp(4),
    },
    flashIcon: {
        width: wp(8),
        height: wp(8),
        marginRight: wp(2),
        tintColor: '#fff',
    },
    pointsText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(3.5),
        color: '#fff',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    descriptionText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.5),
        color: '#fff',
        marginBottom: hp(3),
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    closeButton: {
        width: '100%',
        overflow: 'hidden',
        borderRadius: wp(3),
    },
    gradientButton: {
        padding: hp(1.5),
        alignItems: 'center',
        borderRadius: wp(3),
    },
    closeButtonText: {
        fontFamily: 'Lalezar_400Regular',
        fontSize: hp(2.5),
        color: '#fff',
    },
});

export default CustomAlert;