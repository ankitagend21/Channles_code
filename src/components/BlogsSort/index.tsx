import * as React from 'react';
import { TouchableOpacity, View, PixelRatio } from 'react-native';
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
  const fontScale = PixelRatio.getFontScale();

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
            titleMaxFontSizeMultiplier={1.3}
            title={translations["latest"]}
            leadingIcon={() => { return (((selectedItem == 0) || (selectedItem == 1)) ? <Checked style={{ marginTop: !fontScale&&fontScale > 1 ? 6 : 0 }} /> : <UnChecked style={{ marginTop: !fontScale&&fontScale > 1 ? 6 : 0 }} />) }}
            titleStyle={styles.titleStyle}
          />
        )}
        {(
          <Menu.Item
            onPress={() => {
              closeMenu();
              setTabSelected?.(2)
            }}
            titleMaxFontSizeMultiplier={1.3}
            leadingIcon={() => { return ((selectedItem) == 2 ? <Checked style={{ marginTop: !fontScale&&fontScale > 1 ? 6 : 0 }} /> : <UnChecked style={{ marginTop: !fontScale&&fontScale > 1 ? 6 : 0 }} />) }}
            title={translations["oldest"]}
            titleStyle={styles.titleStyle}
          />
        )}

      </Menu>
    </View>
  );
};

export default SortComponent;
