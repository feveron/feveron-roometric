import { View } from 'react-native';
import styles from './TabBarIcon.styles';
import TabBarIconProps from './TabBarIcon.types';
import Colors from '../../theme/colors';


const TabBarIcon = ({ focused, Icon }: TabBarIconProps) => {
  return (
    <View style={styles.container}>
      <Icon color={focused ? Colors.activeIcon : Colors.inactiveIcon}/>
    </View>
  );
};

export default TabBarIcon;