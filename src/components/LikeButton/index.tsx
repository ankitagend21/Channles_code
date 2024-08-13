import React, {useState} from 'react';
import {
  View,
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
} from 'react-native';
import {Liked, Likes} from '../../assets';

const LikeButton = () => {
  const [liked, setLiked] = useState(false);
  const scaleValue = new Animated.Value(0);

  const animateLike = () => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.2,
        duration: 30,
        useNativeDriver: true,
      }),
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setLiked(!liked);
    });
  };

  const handlePress = () => {
    animateLike();
  };

  const heartStyle = {
    transform: [{scale: scaleValue}],
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Animated.View style={[styles.heartContainer, heartStyle]}>
        {liked ? <Liked /> : <Likes />}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  heartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LikeButton;
