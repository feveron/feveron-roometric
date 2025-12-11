import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import { AppStackParamList } from '../../interfaces/navigation/routeParams';
import { RouteNames } from '../../interfaces/navigation/routeNames';
import Tabs from '../Tabs/Tabs';

const AppStack = createNativeStackNavigator<AppStackParamList>();


const AppNavigation = () => {
    return(
        <NavigationContainer>
            <AppStack.Navigator screenOptions={{ headerShown: false }}>
                <AppStack.Screen
                name= {RouteNames.TABS_SCREEN}
                component = {Tabs}
                />
            </AppStack.Navigator>
        </NavigationContainer>
    )
}

export default AppNavigation;