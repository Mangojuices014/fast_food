import React from 'react';
import {Button, Text, View} from 'react-native';
import {router} from "expo-router";

const SignIn = () => {
    return (
        <View>
            <Text>Sign In</Text>
            <Button title="Sign In" onPress={() => router.push("/sign-up")}/>
        </View>
    );
};

export default SignIn;