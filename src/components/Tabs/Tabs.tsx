import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabsStackParamList } from '../../interfaces/navigation/routeParams';
import { RouteNames } from '../../interfaces/navigation/routeNames';
import MonitoringScreen from '../../screens/MonitoringScreen/MonitoringScreen';
import InsightsScreen from '../../screens/InsightsScreen/InsightsScreen';
import TabBarIcon from '../TabBarIcon/TabBarIcon';
import MonitoringTabIcon from '../../assets/icons/MonitoringTabIcon';
import InsightsTabIcon from '../../assets/icons/InsightsTabIcon';
import Colors from '../../theme/colors';

const TabsStack = createBottomTabNavigator<TabsStackParamList>();

const Tabs = () => {
  const insets = useSafeAreaInsets();

  const monitoringTabIcon = ({ focused }: { focused: boolean }) => (
    <TabBarIcon focused={focused} Icon={MonitoringTabIcon} />
  );

  const insightsTabIcon = ({ focused }: { focused: boolean }) => (
    <TabBarIcon focused={focused} Icon={InsightsTabIcon} />
  );

  return (
    <TabsStack.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: insets.bottom + 70,
          paddingBottom: insets.bottom,
          paddingTop: 15,
          backgroundColor: Colors.tabsBackground,
        },
      }}
    >
      <TabsStack.Screen
        name={RouteNames.MONITORING_SCREEN}
        component={MonitoringScreen}
        options={{
          tabBarIcon: monitoringTabIcon,
        }}
      />
      <TabsStack.Screen
        name={RouteNames.INSIGHTS_SCREEN}
        component={InsightsScreen}
        options={{
          tabBarIcon: insightsTabIcon,
        }}
      />
    </TabsStack.Navigator>
  );
};

export default Tabs;
