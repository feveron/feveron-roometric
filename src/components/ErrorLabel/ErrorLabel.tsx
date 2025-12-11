import { Text, View } from "react-native";
import Colors from "../../theme/colors";

const ErrorLabel = () => {
    return (
        <View style={{
            flex: 1,
            backgroundColor: Colors.background,
            justifyContent: 'center',
            alignItems: 'center'
            }}>
            <Text style={{ color: 'white', fontSize: 20 }}>
                Бекенд офлайн
            </Text>
        </View>
    );
}
export default ErrorLabel;