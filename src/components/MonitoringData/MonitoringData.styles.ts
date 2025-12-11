import { StyleSheet } from "react-native";
import Colors from "../../theme/colors";

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.background,
        flex: 1,
    },
    progress:{
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 33,
    },
    sensors:{
        width: '100%',
        justifyContent: 'center',
        paddingHorizontal: 19,
        gap: 8,
    }
})

export default styles;