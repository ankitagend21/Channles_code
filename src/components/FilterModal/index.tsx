import {View, TouchableOpacity, Text} from 'react-native';
import React from 'react';
import {styles} from './styles';
import Modal from 'react-native-modal';
import { useTranslation } from '../../../contexts/TranslationContext';
import {Picker} from '@react-native-picker/picker';
import {ArrowDown} from '../../assets';
import {COLORS, FONTS, pixelRatioLayoutSize} from '../../../utils/theme';

type indexProps = {
  isModalVisible: boolean;
  selectedValue: string;
  onChangeValue?: (val: string, id: number) => void;
  data: any;
  dismissModal?: () => void;
  filterAccounts?: () => void;
};
const index = ({
  isModalVisible = false,
  selectedValue = '',
  onChangeValue,
  data = [],
  dismissModal,
  filterAccounts,
}: indexProps) => {
    const { translations } = useTranslation();
  return (
    <Modal
      animationIn="slideInUp"
      animationOut={'slideOutDown'}
      isVisible={isModalVisible}
      onBackdropPress={dismissModal}
      onBackButtonPress={dismissModal}
      style={{margin: 0, justifyContent: 'flex-end'}}>
      <View style={styles.container}>
        <View style={styles.divider} />
        <View style={styles.inputFieldContainer}>
          <Text  allowFontScaling={false} style={styles.mainTitle}>{translations["filter"]}</Text>

          <View>
            <Text  allowFontScaling={false} style={styles.fieldTitle}>{translations["categories"]}</Text>
            <View style={{...styles.pickrCotnainer}}>
              <Picker
                mode="dropdown"
                placeholder={translations["select"]}
                selectedValue={selectedValue}
                style={{
                  width: '100%',
                  zIndex: 100,
                  ...FONTS.Poppins_500_14,
                  color: COLORS[400],
                }}
                onValueChange={(itemValue, itemIndex) => {
                  onChangeValue?.(itemValue, itemIndex);
                }}>
                <Picker.Item
                  style={{color: COLORS[400]}}
                  label={translations["select"]}
                  value={translations["select"]}
                />
                {data?.map((item, index) => {
                  return (
                    <Picker.Item
                      label={item.categoryDesc}
                      value={item.categoryDesc}
                    />
                  );
                })}
              </Picker>
              <ArrowDown
                height={24}
                width={24}
                style={{
                  position: 'absolute',
                  right: pixelRatioLayoutSize(28),
                  top: pixelRatioLayoutSize(12),
                }}
              />
            </View>
          </View>
        </View>
        <View style={{...styles.buttonsContainer}}>
          <TouchableOpacity
            onPress={() => {
              dismissModal?.();
            }}
            style={styles.cancelButtonContainer}>
            <Text  allowFontScaling={false} style={styles.cancelButtonTitle}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              filterAccounts?.();
            }}
            style={styles.applyButtonContainer}>
            <Text  allowFontScaling={false} style={styles.applyButtonTitle}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default index;
