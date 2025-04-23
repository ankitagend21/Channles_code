import {View, FlatList, Text, ViewStyle} from 'react-native';
import React from 'react';
import {SecondaryOutlinedButton} from '..';
import styles from './styles';
import {COLORS, FONTS, pixelRatioLayoutSize} from '../../../utils/theme';
import { useTranslation } from '../../../contexts/TranslationContext';

  const formatTranslation = (
    template: string,
    params: Record<string, string | number> = {}
  ): string => {
    return template.replace(/{(\w+)}/g, (_, key) => {
      return params[key] !== undefined ? String(params[key]) : '';
    });
  };
type CategoryFilterProps = {
  array: any;
  onChange?: Function;
  activeItem?: number;
  containerStyle?: ViewStyle;
};
const CategoryFilter = ({
  array,
  activeItem = 0,
  containerStyle,
  onChange,
}: CategoryFilterProps) => {
  const {  translations } =
  useTranslation();
  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom:
            array?.length > 0
              ? pixelRatioLayoutSize(10)
              : pixelRatioLayoutSize(0),
          backgroundColor: array?.length > 0 ? COLORS.White: '',
        },
        containerStyle,
      ]}>
        
        
      <FlatList
        data={array}
        horizontal
        // contentContainerStyle={{height: 38,}}
        showsHorizontalScrollIndicator={false}
        renderItem={({item, index}) => {
          
          return (
            <SecondaryOutlinedButton
              buttonContainerStyle={[
                {
                  borderColor:
                    index == activeItem ? COLORS.KPrimary : COLORS.WhiteSmoke3,
                    marginLeft:index==0? pixelRatioLayoutSize(19):0,
                },
                styles.buttonContainer,
              ]}
              buttonTextStyle={{
                ...FONTS.Roboto_500_12,
                color: index == activeItem ? COLORS.KPrimary : COLORS[900],
              }}
              title={translations[item.locale_key]}
              onPress={() => {
                onChange?.(index, item.categoryId);
              }}
            />
          );
        }}
      />
    </View>
  );
};

export default CategoryFilter;
