import * as React from 'react';
import { TouchableOpacity, View, PixelRatio } from 'react-native';
import { Button, Menu, Divider, PaperProvider } from 'react-native-paper';
import { Bin, Hide, More, Options, Report, UnFollow } from '../../assets';
import styles from './styles';
import { COLORS } from '../../../utils/theme';
import { TEXT_TYPE, AUDIO_TYPE } from '../../../utils/constants.json';
import { useTranslation } from '../../../contexts/TranslationContext';
type MenuProps = {
  icons: any;
  follow?: () => void;
  unFollow?: () => void;
  hide?: () => void;
  report?: () => void;
  deleteBlog?: () => void;
  type?: string;
};
const MenuComponent = ({
  icons,
  follow,
  unFollow,
  hide,
  report,
  deleteBlog,
  type = '',
}: MenuProps) => {
  const { translations } = useTranslation();
  const [visible, setVisible] = React.useState(false);
  const fontScale = PixelRatio.getFontScale();

  const openMenu = () => {
    setVisible(true);
  };

  const closeMenu = () => setVisible(false);
  let isFollowButton = icons.some((item: string) => item === 'follow');
  let isUnFollowButton = icons.some((item: string) => item === 'unfollow');
  let isReportButton = icons.some((item: string) => item === 'report');
  let isHideButton = icons.some((item: string) => item === 'hide');
  let isDeleteButton = icons.some((item: string) => item === 'delete');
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
            titleMaxFontSizeMultiplier={1.3}

            onPress={() => {
              openMenu();
            }}>
            <More
              // style={styles.optonsIconStyle}
              color={COLORS.Black1}
            />
          </TouchableOpacity>
        }>
        {isFollowButton && (
          <Menu.Item
            leadingIcon={() => { return (<UnFollow style={{ marginTop: !fontScale&&fontScale > 1 ? 8 : 0 }} />) }}
            titleMaxFontSizeMultiplier={1.3}
            onPress={() => {
              closeMenu();
              follow?.();
            }}
            title={translations["subscribe"]}
            titleStyle={styles.titleStyle}
          />
        )}
        {isUnFollowButton && (
          <Menu.Item
            leadingIcon={() => { return (<UnFollow style={{ marginTop: !fontScale&&fontScale > 1 ? 8 : 0 }} />) }}
            titleMaxFontSizeMultiplier={1.3}

            onPress={() => {
              closeMenu();
              unFollow?.();
            }}
            title={translations["unfollow"]}
            titleStyle={styles.titleStyle}
          />
        )}
        {isReportButton && (
          <Menu.Item
            leadingIcon={() => { return (<Report style={{ marginTop: !fontScale&&fontScale > 1 ? 8 : 0 }} />) }}
            titleMaxFontSizeMultiplier={1.3}

            onPress={() => {
              closeMenu();
              report?.();
            }}
            title={translations["report"]}
            titleStyle={styles.titleStyle}
          />
        )}
        {isHideButton && (
          <Menu.Item
            leadingIcon={() => { return (<Hide style={{ marginTop: !fontScale&&fontScale >  1 ? 8 : 0 }} />) }}
            titleMaxFontSizeMultiplier={1.3}

            onPress={() => {
              closeMenu();
              hide?.();
            }}
            title={translations["hide"]}
            titleStyle={styles.titleStyle}
          />
        )}
        {isDeleteButton && (
          <Menu.Item
            leadingIcon={() => { return (<Bin style={{ marginTop: !fontScale&&fontScale > 1 ? 8 : 0 }} />) }}
            titleMaxFontSizeMultiplier={1.3}

            onPress={() => {
              closeMenu();
              deleteBlog?.();
            }}

            title={translations["delete"]}
            titleStyle={[styles.titleStyle]}

          />
        )}
      </Menu>
    </View>
  );
};

export default MenuComponent;
