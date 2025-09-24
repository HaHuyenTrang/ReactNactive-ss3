import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export default function Bai5() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Trang chủ</Text>
            </View>
            <View style={styles.body}>
                <Text>Đây là nội dung chính</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? 50 : 20,
        paddingBottom: 15,
        paddingHorizontal: 20,
        ...Platform.select({
            ios: {
                backgroundColor: '#fff',
                borderBottomWidth: 1,
                borderBottomColor: '#ddd',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
            },
            android: {
                backgroundColor: '#2196F3',
                elevation: 4,
            },
        }),
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        ...Platform.select({
            ios: {
                textAlign: 'center', // iOS: căn giữa
                color: '#000',
            },
            android: {
                textAlign: 'left', // Android: căn trái
                color: '#fff',
            },
        }),
    },
    body: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
