import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Button, Menu, Divider, PaperProvider} from 'react-native-paper';
import {Bin, Hide, Options, Report, UnFollow} from '../../assets';
import styles from './styles';
import {COLORS} from '../../../utils/theme';
type MenuProps = {
  icons: any;
  follow?: () => void;
  unFollow?: () => void;
  hide?: () => void;
  report?: () => void;
  deleteBlog?: () => void;
};
const MenuComponent = ({
  icons,
  follow,
  unFollow,
  hide,
  report,
  deleteBlog,
}: MenuProps) => {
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
            <Options style={styles.optonsIconStyle} color={COLORS.White} />
          </TouchableOpacity>
        }>
        {isFollowButton && (
          <Menu.Item
            leadingIcon={UnFollow}
            onPress={() => {
              closeMenu();
              follow?.();
            }}
            title="Follow"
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
            title="Unfollow"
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
            title="Report"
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
            title="Hide"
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
            title="Delete"
            titleStyle={styles.titleStyle}
          />
        )}
      </Menu>
    </View>
  );
};

export default MenuComponent;
