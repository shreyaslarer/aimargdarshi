import React, { useRef, useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const BUTTON_SIZE = 75;
const EDGE_MARGIN = 10;

export default function DraggableChatbot() {
  const router = useRouter();
  const pan = useRef(new Animated.ValueXY({ x: SCREEN_WIDTH - BUTTON_SIZE - 20, y: SCREEN_HEIGHT / 2 })).current;
  const scale = useRef(new Animated.Value(1)).current;
  const wiggle = useRef(new Animated.Value(0)).current;
  const [isDragging, setIsDragging] = useState(false);

  // Wiggle animation - more noticeable
  React.useEffect(() => {
    const wiggleAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(wiggle, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(wiggle, {
          toValue: -1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(wiggle, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(wiggle, {
          toValue: 0,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.delay(2000), // Wait 2 seconds before wiggling again
      ])
    );
    wiggleAnimation.start();

    return () => wiggleAnimation.stop();
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      
      onPanResponderGrant: () => {
        setIsDragging(true);
        Animated.timing(scale, {
          toValue: 1.1,
          duration: 150,
          useNativeDriver: false,
        }).start();
        
        pan.setOffset({
          x: (pan.x as any)._value,
          y: (pan.y as any)._value,
        });
        pan.setValue({ x: 0, y: 0 });
      },

      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),

      onPanResponderRelease: (_, gesture) => {
        setIsDragging(false);
        pan.flattenOffset();

        Animated.timing(scale, {
          toValue: 1,
          duration: 150,
          useNativeDriver: false,
        }).start();

        if (Math.abs(gesture.dx) < 5 && Math.abs(gesture.dy) < 5) {
          router.push('/chatbot');
          return;
        }

        const currentX = (pan.x as any)._value;
        const currentY = (pan.y as any)._value;

        const maxX = SCREEN_WIDTH - BUTTON_SIZE - EDGE_MARGIN;
        const maxY = SCREEN_HEIGHT - BUTTON_SIZE - EDGE_MARGIN - 100;

        let finalY = Math.max(EDGE_MARGIN, Math.min(currentY, maxY));
        const finalX = currentX < SCREEN_WIDTH / 2 ? EDGE_MARGIN : maxX;

        Animated.spring(pan, {
          toValue: { x: finalX, y: finalY },
          useNativeDriver: false,
          tension: 50,
          friction: 7,
        }).start();
      },
    })
  ).current;

  const rotation = wiggle.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-8deg', '8deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
            { scale: scale },
            { rotate: isDragging ? '0deg' : rotation },
          ],
        },
      ]}
      {...panResponder.panHandlers}
    >
      <TouchableOpacity
        style={[styles.button, isDragging && styles.buttonDragging]}
        activeOpacity={0.9}
        disabled={isDragging}
      >
        <View style={styles.gradientCircle}>
          <Image
            source={require('../components/chatbot.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    zIndex: 9999,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDragging: {
    opacity: 0.9,
  },
  gradientCircle: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1392ec',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 3,
    borderColor: '#1392ec',
  },
  image: {
    width: BUTTON_SIZE - 15,
    height: BUTTON_SIZE - 15,
  },
});
