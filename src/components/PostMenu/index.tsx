import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Button, Menu, Divider, PaperProvider} from 'react-native-paper';
import {
  Hide,
  Options,
  Report,
  UnFollow,
  AddPlus,
  Camera2,
  PostGallery,
  PostVideo,
} from '../../assets';
import styles from './styles';
import {COLORS} from '../../../utils/theme';
import {useTranslation} from 'react-i18next';

type MenuProps = {
  icons?: any;
  openCamera?: () => void;
  openGallery?: () => void;
  openVideo?: () => void;
};

const PostMenu = ({icons, openCamera, openGallery, openVideo}: MenuProps) => {
  const [visible, setVisible] = React.useState(false);
  const {t} = useTranslation();
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
    <View style={styles.menuContainer}>
      <Menu
        contentStyle={styles.contentStyle}
        visible={visible}
        onDismiss={closeMenu}
        anchorPosition="top"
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
          leadingIcon={Camera2}
          onPress={() => {
            closeMenu();
            openCamera?.();
          }}
          title={t('camera')}
          titleStyle={styles.titleStyle}
        />

        <Menu.Item
          leadingIcon={PostVideo}
          onPress={() => {
            closeMenu();
            openVideo?.();
          }}
          title={t('video')}
          titleStyle={styles.titleStyle}
        />

        <Menu.Item
          leadingIcon={PostGallery}
          onPress={() => {
            closeMenu();
            openGallery?.();
          }}
          title={t('gallery')}
          titleStyle={styles.titleStyle}
        />
      </Menu>
    </View>
  );
};

export default PostMenu;
