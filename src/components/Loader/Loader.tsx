import { Text, View } from 'react-native';
import { LoaderKitView } from 'react-native-loader-kit';
import Colors from '../../theme/colors';

const Loader = () => {
  return (
    <View style={{
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center'
        }}>
        <LoaderKitView
            style={{ width: 50, height: 50 }}
            name={'BallGridPulse'}
            animationSpeedMultiplier={1.0}
            color={'white'}
        />
        <Text style={{ color: 'white', fontSize: 16, marginTop: 20 }}>Завантаження...</Text>
    </View>
  );
};

export default Loader;  