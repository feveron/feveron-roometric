import { Text, View } from "react-native";
import Colors from "../../theme/colors";

const NoDataText = () => {
    return (
        <View style={{
            flex: 1,
            backgroundColor: Colors.background,
            justifyContent: 'center',
            alignItems: 'center'
            }}>
            <Text style={{ color: 'white', fontSize: 20 }}>
                Немає доступу до даного датчика
            </Text>
        </View>
    );
}
export default NoDataText;