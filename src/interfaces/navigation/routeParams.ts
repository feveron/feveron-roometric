import {
  NavigationProp,
  NavigatorScreenParams,
} from '@react-navigation/native';
import { RouteNames } from './routeNames';

export type AppStackParamList = {
  [RouteNames.TABS_SCREEN]: NavigatorScreenParams<TabsStackParamList>;
};

export type TabsStackParamList = {
  [RouteNames.MONITORING_SCREEN]: undefined;
  [RouteNames.INSIGHTS_SCREEN]: undefined;
};

export type AppNavigationParams = NavigationProp<AppStackParamList>;
