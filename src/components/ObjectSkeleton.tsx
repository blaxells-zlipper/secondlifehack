import React, { useEffect } from 'react';
import { Animated, View } from 'react-native';
import { colors, radius, shadow } from '../theme';

const SkeletonBlock = ({ height, width = '100%', radiusValue = radius.md }: { height: number; width?: number | `${number}%`; radiusValue?: number }) => {
  const pulse = React.useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.85, duration: 880, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.45, duration: 880, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [pulse]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: radiusValue,
          backgroundColor: colors.surfaceSoft,
        },
        { opacity: pulse },
      ]}
    />
  );
};

export const ObjectSkeletonGrid = ({ count = 4, imageHeight = 122 }: { count?: number; imageHeight?: number }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 }}>
    {Array.from({ length: count }).map((_, index) => (
      <View
        key={index}
        style={[
          {
            width: '48%',
            borderRadius: radius.lg,
            overflow: 'hidden',
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.line,
          },
          shadow.soft,
        ]}
      >
        <SkeletonBlock height={imageHeight} radiusValue={0} />
        <View style={{ padding: 12, gap: 9 }}>
          <SkeletonBlock height={12} width="55%" radiusValue={999} />
          <SkeletonBlock height={18} width="88%" radiusValue={999} />
          <SkeletonBlock height={18} width="62%" radiusValue={999} />
        </View>
      </View>
    ))}
  </View>
);
