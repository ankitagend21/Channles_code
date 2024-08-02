import * as React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Button, Menu, Divider, PaperProvider } from 'react-native-paper';
import { Hide, Options, Report, UnFollow, AddPlus, Camera, PostGallery, PostVideo } from '../../assets';
import styles from './styles';
import { COLORS } from '../../../utils/theme';

type MenuProps = {
  icons?: any;
  openCamera?: () => void;
  openGallery?: () => void;
  openVideo?: () => void;
};

const PostMenu = ({
  icons,
  openCamera,
  openGallery,
  openVideo,
}: MenuProps) => {
  const [visible, setVisible] = React.useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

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
            openCamera?.();
          }}
          title="Camera"
          titleStyle={styles.titleStyle}
        />

        <Menu.Item
          leadingIcon={PostVideo}
          onPress={() => {
            closeMenu();
            openVideo?.();
          }}
          title="Video"
          titleStyle={styles.titleStyle}
        />

        <Menu.Item
          leadingIcon={PostGallery}
          onPress={() => {
            closeMenu();
            openGallery?.();
          }}
          title="Gallery"
          titleStyle={styles.titleStyle}
        />
      </Menu>
    </View>
  );
};

export default PostMenu;
