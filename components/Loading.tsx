import { View, Animated, Easing, StyleSheet } from "react-native";
import { useEffect, useRef } from "react";

// ✅ Define props type
type SpinnerProps = {
  size?: number;
  color?: string;
};

export default function Loading({ size = 40, color = "#2563EB" }: SpinnerProps) {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View
      style={[
        styles.spinner,
        {
          width: size,
          height: size,
          borderColor: color,
          transform: [{ rotate }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  spinner: {
    borderWidth: 4,
    borderTopColor: "transparent",
    borderRadius: 999,
  },
});