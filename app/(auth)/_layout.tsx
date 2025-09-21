import React from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {Slot} from "expo-router";

const _Layout = () => {
    return (
        <SafeAreaView>
            <Text>Auth</Text>
            <Slot/>
        </SafeAreaView>
    );
};

export default _Layout;