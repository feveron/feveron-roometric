import { View } from "react-native"
import Header from "../../components/Header/Header";
import styles from "./InsightsScreen.styles";
import LiveSensorChart from "../../components/LiveSensorChart/LiveSensorChart";
import React from "react";
import NoDataText from "../../components/NoDataText/NoDataText";
import { useDevice } from "../../context/DeviceContext";

const InsightsScreen = () => {
    const { deviceId } = useDevice();
    const isValid = deviceId === "1";

    return (
        <View style={styles.container}>
            <Header homePage={false}/>
            {isValid ? <LiveSensorChart /> : <NoDataText />}
        </View>
    )
}

export default InsightsScreen;