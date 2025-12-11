import { StyleSheet } from "react-native";
import Colors from "../../theme/colors";

const styles = StyleSheet.create({
    container:{
        width: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: 23,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 25,
    },
    headerText:{
        display: 'flex',
        flexDirection: 'column',
    },
    deviceWrapper:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    title: {
        color: Colors.white,
        fontWeight: 600,
        fontSize: 22,
    },
    subTitle:{
        color: Colors.white,
        fontWeight: 300,
        fontSize: 14,
    },
    input:{
        marginTop: 8,
        color: Colors.white,
        textDecorationLine: 'underline',
        fontSize: 20,
        marginBottom: 4,
    },
    image:{
        height: 40,
        width: 40,
    }
})

export default styles;