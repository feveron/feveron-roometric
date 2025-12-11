import { ScrollView, View } from "react-native"
import styles from "./MonitoringData.styles";
import StateCard from "../../components/StateCard/StateCard";
import CircularGradientProgress from "../../components/CircularProgress/CircularProgress";
import React from "react";
import { useSensors } from "../../hooks/useSensors";
import Loader from "../../components/Loader/Loader";
import ErrorLabel from "../../components/ErrorLabel/ErrorLabel";

const MonitoringData = () => {

    const { latest, loadLatest, loadingLatest, error } = useSensors();
    const [initialLoading, setInitialLoading] = React.useState(true);

    React.useEffect(() => {
        const timer = setTimeout(() => setInitialLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    React.useEffect(() => {
        let delay = 1000; 

        let stopped = false;

        const poll = async () => {
            if (stopped) return;

            const ok = await loadLatest();

            if (!ok) {
            delay = Math.min(delay * 2, 10000); 
            } else {
            delay = 1000; 
            }
            setTimeout(poll, delay);
        };
        poll();
        return () => {
            stopped = true;
        };
    }, [loadLatest]); 

    if (initialLoading) {
        return <Loader />;
    }

    if (loadingLatest && !latest) {
        return <Loader />;
    }

    if (error) {
        return <ErrorLabel />
    }

    return (
        <View style={styles.container}>
            <View style={styles.progress}>
                <CircularGradientProgress value={latest?.comfortIndex ?? 0} />
                {/* <CircularGradientProgress value={75} /> */}
            </View>
            <ScrollView contentContainerStyle={styles.sensors} showsVerticalScrollIndicator={false}>
                <StateCard value={latest?.light ?? 0} type="light"/>
                <StateCard value={latest?.co2 ?? 0} type="co2"/>
                <StateCard value={latest?.sound ?? 0} type="sound"/>
                <StateCard value={latest?.temperature ?? 0} type="temperature"/>

                <StateCard value={latest?.humidity ?? 0} type="humidity"/>
                <StateCard value={latest?.pressure ?? 0} type="pressure"/>

                {/* <StateCard value={67} type="light"/>
                <StateCard value={60} type="co2"/>
                <StateCard value={50} type="sound"/>
                <StateCard value={22} type="temperature"/>
                <StateCard value={45} type="humidity"/>
                <StateCard value={1015} type="pressure"/>
                 */}
            </ScrollView>
        </View>
    )
}
export default MonitoringData;