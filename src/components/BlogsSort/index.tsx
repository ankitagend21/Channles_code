import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Button, Menu, Divider, PaperProvider } from 'react-native-paper';
import { Bin, Hide, More, Options, Report, Sort, UnFollow } from '../../assets';
import styles from './styles';
import { COLORS } from '../../../utils/theme';
import { TEXT_TYPE, AUDIO_TYPE } from '../../../utils/constants.json';
import { useTranslation } from 'react-i18next';
type SortingProps = {
  setTabSelected?: (index: string) => void
};
const SortComponent = ({
  setTabSelected,
}: SortingProps) => {
  const { t } = useTranslation();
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
            title={t('latest')}
            titleStyle={styles.titleStyle}
          />
        )}
        {(
          <Menu.Item
            onPress={() => {
              closeMenu();
              setTabSelected?.(2)
            }}
            title={t('oldest')}
            titleStyle={styles.titleStyle}
          />
        )}

      </Menu>
    </View>
  );
};

export default SortComponent;
