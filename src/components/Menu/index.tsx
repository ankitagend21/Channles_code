import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Button, Menu, Divider, PaperProvider} from 'react-native-paper';
import {Hide, Options, Report, UnFollow} from '../../assets';
import styles from './styles';
import {COLORS} from '../../../utils/theme';

const MyComponent = () => {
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
            <Options style={styles.optonsIconStyle} color={COLORS.White} />
          </TouchableOpacity>
        }>
        <Menu.Item
          contentStyle={styles.contentStyle}
          leadingIcon={UnFollow}
          onPress={() => {}}
          title="Unfollow"
          titleStyle={styles.titleStyle}
        />
        <Menu.Item
          contentStyle={styles.contentStyle}
          leadingIcon={Report}
          onPress={() => {}}
          title="Report"
          titleStyle={styles.titleStyle}
        />
        <Menu.Item
          contentStyle={styles.contentStyle}
          leadingIcon={Hide}
          onPress={() => {}}
          title="Hide"
          titleStyle={styles.titleStyle}
        />
      </Menu>
    </View>
  );
};

export default MyComponent;
