import {
  View,
  Text,
  StatusBar,
  useColorScheme,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Switch,
} from 'react-native';
import React, {useState, useContext, useEffect} from 'react';
import {COLORS, pixelRatioLayoutSize} from '../../../utils/theme';
import {Header} from '../../components';
import {ArrowBack, FBLogo, TwitterLogo} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import {UserContext} from '../../../contexts';

const PushNotifications = ({route}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => {
    setIsEnabled(!isEnabled);
  };
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={COLORS.KPrimary}
      />
      <Header
        title={'Push Notification'}
        isTitleCenterAligned={true}
        isLeftIconEnabled
        LeftIcon={ArrowBack}
      />

      <View style={styles.subContainer}>
        <View style={styles.labelContainer}>
          <Text style={styles.label}>Allow Push Notification</Text>
          <Switch
            trackColor={{false: COLORS[200], true: COLORS.KPrimary}}
            thumbColor={isEnabled ? COLORS.White : COLORS.KPrimary}
            ios_backgroundColor={COLORS.White}
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View>
      </View>
    </View>
  );
};

export default PushNotifications;
