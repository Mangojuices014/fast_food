import React from 'react';
import {Redirect, Slot} from "expo-router";

const _Layout = () => {
    const isAuth = false;
    if(!isAuth) return <Redirect href="/(auth)/sign-in" />;
    return (
        <Slot/>
    );
};

export default _Layout;