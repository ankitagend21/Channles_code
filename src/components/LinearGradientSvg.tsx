import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle } from "react-native-svg";

const GlowingGradient = () => {
  return (
    <View style={styles.container}>
      <Svg height="200" width="200">
     

        {/* Glow effect */}
        <Circle
          cx="100"
          cy="100"
          r="90"
          fill="url(#glowGradient)"
          opacity="0.4"
        />

        {/* Background rectangle */}
        <Rect
          x="50"
          y="50"
          width="100"
          height="150"
          rx="20"
          fill="url(#bgGradient)"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
    opacity:0.7 // Background to match the image effect
  },
});

export default GlowingGradient;
