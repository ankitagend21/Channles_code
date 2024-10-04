import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Button, Menu, Divider, PaperProvider} from 'react-native-paper';
import {Bin, Hide, Options, Report, UnFollow} from '../../assets';
import styles from './styles';
import {COLORS} from '../../../utils/theme';
import {TEXT_TYPE, AUDIO_TYPE} from '../../../utils/constants.json';
import {useTranslation} from 'react-i18next';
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
  const {t} = useTranslation();
  const [visible, setVisible] = React.useState(false);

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
            onPress={() => {
              openMenu();
            }}>
            <Options
              style={styles.optonsIconStyle}
              color={
                type == TEXT_TYPE || type == AUDIO_TYPE
                  ? COLORS[900]
                  : COLORS.White
              }
            />
          </TouchableOpacity>
        }>
        {isFollowButton && (
          <Menu.Item
            leadingIcon={UnFollow}
            onPress={() => {
              closeMenu();
              follow?.();
            }}
            title={t('subscribe')}
            titleStyle={styles.titleStyle}
          />
        )}
        {isUnFollowButton && (
          <Menu.Item
            leadingIcon={UnFollow}
            onPress={() => {
              closeMenu();
              unFollow?.();
            }}
            title={t('unfollow')}
            titleStyle={styles.titleStyle}
          />
        )}
        {isReportButton && (
          <Menu.Item
            leadingIcon={Report}
            onPress={() => {
              closeMenu();
              report?.();
            }}
            title={t('report')}
            titleStyle={styles.titleStyle}
          />
        )}
        {isHideButton && (
          <Menu.Item
            leadingIcon={Hide}
            onPress={() => {
              closeMenu();
              hide?.();
            }}
            title={t('hide')}
            titleStyle={styles.titleStyle}
          />
        )}
        {isDeleteButton && (
          <Menu.Item
            leadingIcon={Bin}
            onPress={() => {
              closeMenu();
              deleteBlog?.();
            }}
            title={t('delete')}
            titleStyle={styles.titleStyle}
          />
        )}
      </Menu>
    </View>
  );
};

export default MenuComponent;
