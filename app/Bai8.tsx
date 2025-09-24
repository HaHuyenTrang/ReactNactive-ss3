import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';

export default function Bai8() {
    const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width);

    useEffect(() => {
        const sub = Dimensions.addEventListener('change', ({ window }) => {
            setScreenWidth(window.width);
        });
        return () => sub?.remove();
    }, []);

    // Responsive font size
    const titleFontSize = screenWidth > 600 ? 28 : 22;
    const contentFontSize = screenWidth > 600 ? 18 : 14;

    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://rikkei.edu.vn/wp-content/uploads/2024/12/logo-rikkei2.png' }}
                style={styles.banner}
            />
            <Text style={[styles.title, { fontSize: titleFontSize }]}>
                Cách Viết Đoạn Văn Đơn Giản
            </Text>
            <View style={styles.authorContainer}>
                <Image
                    source={{ uri: 'https://scontent.fhan17-1.fna.fbcdn.net/v/t39.30808-6/511274193_1060903996239769_5945873770399517288_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeG71hVQ7qK0T9YqXdEoeCldqDFqNBNlUX-oMWo0E2VRf68Ufj2aWPFBLa_OLLNrT2XJAkommqjt_FrIWbOQaU1H&_nc_ohc=3i53HZAxk4kQ7kNvwG5S4fD&_nc_oc=Admsm6hB6j4Dl27P1oJjrAAMjHS2jBGNtnaSr8Xb2fB5o2vD3bwxdObHJzZxHhF5hZs&_nc_zt=23&_nc_ht=scontent.fhan17-1.fna&_nc_gid=kfaRVnT2bHsEvPyFa-c_oA&oh=00_AfawypTWV4DLSIN8PZ4h7xSj4y5UsJgNiLMHS1rMGdFsEQ&oe=68D81534' }}
                    style={styles.avatar}
                />
                <Text style={styles.authorName}>Hà Huyền Trang</Text>
            </View>

            {/* Nội dung bài báo */}
            <Text style={[styles.content, { fontSize: contentFontSize }]}>
                Em rất thích ngắm nhìn những cơn mưa mùa xuân. Mưa xuân không vội vã, ồn ào như mưa hạ. Mưa xuân dịu dàng, chầm chậm, mang đến cảm giác bình yên và thư thái trong tâm hồn. Những hạt mưa bắt đầu rơi, hạt mưa nhỏ, lất phất trong gió, vương những giọt long lanh trên cánh đào mỏng manh, trên những chồi non cây lá.
                Mưa phảng phất trong không gian ấm áp của mùa xuân, nhè nhẹ, nhè nhẹ. Mưa dần buông những hạt cuối cùng, vạn vật được mưa tắm mắt trở nên căng tràn sức sống. Cánh mai vàng nhờ thưởng thức hạt ngọc tinh túy của bầu trời mà tươi tắn hơn. Chồi non mơn mởn, xanh biếc. Nương lúa, bãi ngô của người nông dân cũng mướt xanh. Mưa xuân diệu kỳ còn mang đến cho lòng người niềm vui khoan khoái, yêu biết bao nhiêu những cơn mưa xuân tuyệt vời như thế.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16, // cách lề
    },
    banner: {
        width: 300,
        height: 110,
        resizeMode: 'cover',
        marginBottom: 16,
        borderRadius: 8,
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 8,
    },
    authorName: {
        fontSize: 16,
        color: '#333',
    },
    content: {
        color: '#444',
        lineHeight: 22,
    },
});
