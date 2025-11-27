import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Animated, Dimensions, StyleSheet, PixelRatio, ViewStyle, TextStyle } from 'react-native';
import style from './style';
const { width } = Dimensions.get('window');

// Define the scaleFontSize function with appropriate types
const scaleFontSize = (fontSize: number): number => {
  const scale = width / 375; // Base screen width (e.g., iPhone 6/7/8 width)
  const maxFontSize = 24; // Maximum font size to avoid excessive scaling
  const scaledSize = Math.round(fontSize * scale);
  return scaledSize > maxFontSize ? maxFontSize : scaledSize;
};

// Define the component
const MarqueeText: React.FC = () => {
  const [fontSize, setFontSize] = useState<number>(scaleFontSize(16)); // Initial font size
  const scrollX = useRef<Animated.Value>(new Animated.Value(0)).current; // Animated value for marquee scroll

  // Detect system font scaling (increased font size in settings)
  useEffect(() => {
    const scalingFactor = PixelRatio.getFontScale(); // Get system's font scaling factor
    const scaledFontSize = scaleFontSize(16) * scalingFactor; // Scale font size based on scaling factor
    setFontSize(scaledFontSize);
  }, []);

  // Start the marquee animation when component mounts
  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollX, {
        toValue: width, // Scroll text across the screen
        duration: 8000, // Adjust speed of marquee
        useNativeDriver: true,
      })
    ).start();
  }, [scrollX]);

  return (
    <View style={style.container}>
      <View style={style.marqueeContainer}>
        <Animated.Text
          style={[style.marqueeText, { fontSize, transform: [{ translateX: scrollX }] }]}
          numberOfLines={1} // Keep text in one line
          ellipsizeMode="tail" // Add ellipsis ("...") when text overflows
          allowFontScaling={true} // Automatically adjust text size based on system settings
        >
          This is a long text that will scroll horizontally across the screen when font size is increased!
        </Animated.Text>
      </View>
    </View>
  );
};

// Define styles with type annotations for ViewStyle and TextStyle


export default MarqueeText;
