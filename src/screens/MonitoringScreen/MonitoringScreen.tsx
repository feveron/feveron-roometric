import styles from "./MonitoringScreen.styles";
import Header from "../../components/Header/Header";
import React from "react";
import MonitoringData from "../../components/MonitoringData/MonitoringData";
import { View } from "react-native";
import NoDataText from "../../components/NoDataText/NoDataText";
import { useDevice } from "../../context/DeviceContext";

const MonitoringScreen = () => {
    const { deviceId } = useDevice();
    const isValid = deviceId === "1";
    
    return (
        <View style={styles.container}>
            <Header homePage={true}/>
            {isValid ? <MonitoringData /> : <NoDataText />}
        </View>
    )
}
export default MonitoringScreen;