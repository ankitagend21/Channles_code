import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Button, Menu, Divider, PaperProvider } from 'react-native-paper';
import { Hide, Options, Report, UnFollow, AddPlus, Camera, PostGallery, PostVideo } from '../../assets';
import styles from './styles';
import { COLORS } from '../../../utils/theme';

type MenuProps = {
  icons?: any;
  follow?: () => void;
  unFollow?: () => void;
  hide?: () => void;
  report?: () => void;
  deleteBlog?: () => void;
};

const PostMenu = ({
  icons,
  follow,
  unFollow,
  hide,
  report,
  deleteBlog,
}: MenuProps) => {
  const [visible, setVisible] = React.useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  // let isFollowButton = icons.some((item: string) => item === 'follow');
  // let isUnFollowButton = icons.some((item: string) => item === 'unfollow');
  // let isReportButton = icons.some((item: string) => item === 'report');
  // let isHideButton = icons.some((item: string) => item === 'hide');
  // let isDeleteButton = icons.some((item: string) => item === 'delete');
  return (
    <View style={styles.menuContainer}>
      <Menu
        contentStyle={styles.contentStyle}
        visible={visible}
        onDismiss={closeMenu}
        anchorPosition='top'
        anchor={
          <TouchableOpacity
            style={styles.menuAnchorContainer}
            onPress={() => {
              openMenu();
            }}>
            <AddPlus />
          </TouchableOpacity>
        }>

        <Menu.Item
          leadingIcon={Camera}
          onPress={() => {
            closeMenu();
          }}
          title="Camera"
          titleStyle={styles.titleStyle}
        />

        <Menu.Item
          leadingIcon={PostVideo}
          onPress={() => {
            closeMenu();
          }}
          title="Video"
          titleStyle={styles.titleStyle}
        />

        <Menu.Item
          leadingIcon={PostGallery}
          onPress={() => {
            closeMenu();
          }}
          title="Gallery"
          titleStyle={styles.titleStyle}
        />
      </Menu>
    </View>
  );
};

export default PostMenu;
