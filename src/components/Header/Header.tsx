import { Image, Text, TextInput, View } from "react-native";
import styles from "./Header.styles";
import Colors from "../../theme/colors";
import React from "react";
import { useDevice } from "../../context/DeviceContext";

type HeaderProps={
    homePage: boolean,
}

const Header = ({homePage}:HeaderProps) => {
    const { deviceId, setDeviceId } = useDevice();

    return(
        <View style={styles.container}>
            <View style={styles.headerText}>
                <View style={styles.deviceWrapper}>
                    <Text style={styles.title}>Датчик</Text>
                    <TextInput style={styles.input} placeholder={"id"} placeholderTextColor={Colors.white}
                    onChangeText={setDeviceId}
                    value={deviceId}/>
                </View>
                <Text style={styles.subTitle}>Моніторинг</Text>
            </View>
            <Image style={styles.image}
            source={homePage ? require('../../assets/icons/HomePageIcon.png') : require('../../assets/icons/InsightsPageIcon.png')}
            />
        </View>
    )
}

export default Header;