import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Bai1() {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://scontent.fhan17-1.fna.fbcdn.net/v/t39.30808-6/511274193_1060903996239769_5945873770399517288_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeG71hVQ7qK0T9YqXdEoeCldqDFqNBNlUX-oMWo0E2VRf68Ufj2aWPFBLa_OLLNrT2XJAkommqjt_FrIWbOQaU1H&_nc_ohc=3i53HZAxk4kQ7kNvwG5S4fD&_nc_oc=Admsm6hB6j4Dl27P1oJjrAAMjHS2jBGNtnaSr8Xb2fB5o2vD3bwxdObHJzZxHhF5hZs&_nc_zt=23&_nc_ht=scontent.fhan17-1.fna&_nc_gid=kfaRVnT2bHsEvPyFa-c_oA&oh=00_AfawypTWV4DLSIN8PZ4h7xSj4y5UsJgNiLMHS1rMGdFsEQ&oe=68D81534' }}
                style={styles.avatar}
            />
            <Text style={styles.name}>Hà Huyền Trang</Text>
            <Text style={styles.job}>Lập trình viên</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        alignItems: 'center',
        padding: 20,
        borderRadius: 10,
        // đổ bóng cơ bản
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3, // Android
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50, // hình tròn
        marginBottom: 10,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    job: {
        fontStyle: 'italic',
        color: 'gray',
    },
});
