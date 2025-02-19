import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Button, Menu, Divider, PaperProvider } from 'react-native-paper';
import { Bin, Checked, Close, Hide, More, Options, Report, Sort, Tick, UnChecked, UnFollow } from '../../assets';
import styles from './styles';
import { COLORS } from '../../../utils/theme';
import { TEXT_TYPE, AUDIO_TYPE } from '../../../utils/constants.json';
import { useTranslation } from '../../../contexts/TranslationContext';
type SortingProps = {
  setTabSelected?: (index: string) => void
  selectedItem?: number
};
const SortComponent = ({
  setTabSelected,
  selectedItem = 0
}: SortingProps) => {
    const { translations } = useTranslation();
  const [visible, setVisible] = React.useState(false);

  const openMenu = () => {
    setVisible(true);
  };

  const closeMenu = () => setVisible(false);
  return (
    <View style={styles.menuContainer}>
      <Menu
        contentStyle={styles.contentStyle}
        visible={visible}
        onDismiss={closeMenu}
        anchorPosition="bottom"
        anchor={
          <TouchableOpacity
            style={styles.menuAnchorContainer}
            onPress={() => {
              openMenu();
            }}>
            <Sort
            // style={styles.optonsIconStyle}
            />
          </TouchableOpacity>
        }>
        {(
          <Menu.Item
            onPress={() => {
              closeMenu();
              setTabSelected?.(1)
            }}
            titleMaxFontSizeMultilpier={1}
            title={translations["latest"]}
            leadingIcon={((selectedItem == 0) || (selectedItem == 1)) ? Checked : UnChecked}
            titleStyle={styles.titleStyle}
          />
        )}
        {(
          <Menu.Item
            onPress={() => {
              closeMenu();
              setTabSelected?.(2)
            }}
            titleMaxFontSizeMultilpier={1}
            leadingIcon={(selectedItem) == 2 ? Checked : UnChecked}
            title={translations["oldest"]}
            titleStyle={styles.titleStyle}
          />
        )}

      </Menu>
    </View>
  );
};

export default SortComponent;
