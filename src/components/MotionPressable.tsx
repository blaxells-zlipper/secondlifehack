import React, { ReactNode, useRef } from 'react';
import { Animated, GestureResponderEvent, Platform, Pressable, PressableProps, StyleProp, View, ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import LottieView from 'lottie-react-native';

const tapSpark = require('../../assets/lottie/tap-spark.json');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type MotionPressableProps = Omit<PressableProps, 'style' | 'children'> & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  sparkSize?: number;
};

export const MotionPressable = ({
  children,
  style,
  sparkSize = 82,
  onPressIn,
  onPressOut,
  ...props
}: MotionPressableProps) => {
  const scale = useRef(new Animated.Value(1)).current;
  const sparkRef = useRef<LottieView>(null);

  const handlePressIn = (event: GestureResponderEvent) => {
    Animated.spring(scale, { toValue: 0.965, damping: 16, stiffness: 260, useNativeDriver: true }).start();
    sparkRef.current?.reset();
    sparkRef.current?.play();
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    onPressIn?.(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    Animated.spring(scale, { toValue: 1, damping: 14, stiffness: 220, useNativeDriver: true }).start();
    onPressOut?.(event);
  };

  return (
    <AnimatedPressable
      {...props}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, { transform: [{ scale }] }]}
    >
      {children}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          width: sparkSize,
          height: sparkSize,
          left: '50%',
          top: '50%',
          marginLeft: -sparkSize / 2,
          marginTop: -sparkSize / 2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <LottieView
          ref={sparkRef}
          source={tapSpark}
          loop={false}
          autoPlay={false}
          style={{ width: '100%', height: '100%' }}
        />
      </View>
    </AnimatedPressable>
  );
};
