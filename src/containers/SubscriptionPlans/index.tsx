/**
 * Subscription Plans Screen
 * Displays available subscription plans for user selection
 */

import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  BackHandler,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { COLORS, pixelRatioLayoutSize, FONTS } from '../../../utils/theme';
import { Header, AppMessageModal } from '../../components';
import { ArrowBack, Tick } from '../../assets';
import { useTranslation } from '../../../contexts/TranslationContext';
import { UserContext } from '../../../contexts';
import { FOLLOW } from '../../../utils/constants.json';
import styles from './styles';
import { NoResult } from '../../assets/svg';

type Plan = {
  service_desc: string;
  price: string;
  subscription_service_id: number;
};

type SubscriptionPlansRouteParams = {
  subscriberServiceDetails?: Plan[];
  blogger_id?: string;
  onSubscribeSuccess?: () => void;
};

const SubscriptionPlans = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: SubscriptionPlansRouteParams }, 'params'>>();
  const { translations } = useTranslation();
  const { subscribeToService } = useContext(UserContext) || {};

  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [appModalData, setAppModalData] = useState({
    isVisible: false,
    message: '',
  });

  const plans: Plan[] = route.params?.subscriberServiceDetails || [];
  const bloggerId = route.params?.blogger_id;
  const onSubscribeSuccess = route.params?.onSubscribeSuccess;

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const handlePlanSelect = (planId: number) => {
    setSelectedPlan(planId);
  };

  const handleSubscribe = () => {
    if (selectedPlan && subscribeToService) {
      setIsLoading(true);
      const apiParams: any = {
        blogger_id: bloggerId,
        type: FOLLOW,
        subscription_service_id: selectedPlan,
        callback: () => {
          setIsLoading(false);
          // Call the refresh callback if provided
          if (onSubscribeSuccess) {
            onSubscribeSuccess();
          }
          navigation.goBack();
        },
        errorCallback: (error: any) => {
          setIsLoading(false);
          setAppModalData({
            isVisible: true,
            message: translations['subscribe_error_message'] || 'An error occurred while subscribing',
          });
        },
      };

      // Only send subscription_service_id if there's more than one plan
      // if (plans.length > 1) {
      //   apiParams.subscription_service_id = selectedPlan;
      // }

      subscribeToService(apiParams);
    }
  };

  const renderPlanCard = (plan: Plan, index: number) => {
    const isSelected = selectedPlan === plan.subscription_service_id;

    return (
      <TouchableOpacity
        key={plan.subscription_service_id || index}
        activeOpacity={0.8}
        onPress={() => handlePlanSelect(plan.subscription_service_id)}
        style={[
          styles.planCard,
          isSelected && styles.planCardSelected,
        ]}>
        <View style={styles.planCardContent}>
          <View style={styles.planLeftSection}>
            <View
              style={[
                styles.radioButton,
                isSelected && styles.radioButtonSelected,
              ]}>
              {isSelected && (
                <Tick
                  width={pixelRatioLayoutSize(12)}
                  height={pixelRatioLayoutSize(12)}
                  color={COLORS.KPrimary}
                />
              )}
            </View>
            <View style={styles.planInfo}>
              <Text
                allowFontScaling={false}
                style={[
                  styles.planName,
                  isSelected && styles.planNameSelected,
                ]}>
                {plan.service_desc}
              </Text>
            </View>
          </View>
          <View style={styles.planRightSection}>
            <Text
              allowFontScaling={false}
              style={[
                styles.planPrice,
                isSelected && styles.planPriceSelected,
              ]}>
              {plan.price}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.White} />
      <Header
        title="Choose your plan"
        isTitleCenterAligned={false}
        isLeftIconEnabled={true}
        isRightIconEnabled={false}
        LeftIcon={ArrowBack}
        leftButtonPress={() => navigation.goBack()}
      />
      <View style={styles.contentContainer}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          overScrollMode="never">
          {plans.length > 0 ? plans.map((plan, index) => renderPlanCard(plan, index)) : (
            <Text style={styles.noPlansText}>No Subscription Plans found</Text>
          )}
        </ScrollView>
        <View style={styles.bottomButtonContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleSubscribe}
            disabled={!selectedPlan || isLoading}
            style={[
              styles.subscribeButton,
              (!selectedPlan || isLoading) && styles.subscribeButtonDisabled,
            ]}>
            <Text
              allowFontScaling={false}
              style={[
                styles.subscribeButtonText,
                (!selectedPlan || isLoading) && styles.subscribeButtonTextDisabled,
              ]}>
              {isLoading ? 'Subscribing...' : 'Subscribe'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {appModalData.isVisible && (
        <AppMessageModal
          message={appModalData.message}
          isModalVisible={appModalData.isVisible}
          dismissModal={() => setAppModalData({ isVisible: false, message: '' })}
        />
      )}
    </SafeAreaView>
  );
};

export default SubscriptionPlans;

