import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    FlatList
} from 'react-native';

export default function App() {
    const [numColumns, setNumColumns] = useState(2); // mặc định 2 cột
    const [itemSize, setItemSize] = useState(0);
    // Dữ liệu 
    const products = Array.from({ length: 12 }, (_, i) => ({
        id: i.toString(),
        name: `Sản phẩm ${i + 1}`,
    }));

    // Hàm tính số cột theo width
    const calculateLayout = () => {
        const width = Dimensions.get('window').width;

        // Chọn số cột dựa theo chiều rộng
        if (width >= 800) {
            // máy tính bảng
            setNumColumns(4);
        } else if (width > 500) {
            // màn hình ngang
            setNumColumns(3);
        } else {
            // màn hình dọc điện thoại
            setNumColumns(2);
        }

        // tính kích thước item (trừ margin)
        const itemWidth = width / numColumns - 20;
        setItemSize(itemWidth);
    };

    useEffect(() => {
        calculateLayout();
        // khi đổi kích thước màn hình thì update
        const subscription = Dimensions.addEventListener('change', calculateLayout);
        return () => subscription?.remove();
    }, [numColumns]);

    interface Product {
        id: string;
        name: string;
    }

    const renderItem = ({ item }: { item: Product }) => (
        <View style={[styles.item, { width: itemSize, height: itemSize }]}>
            <Text style={[styles.text, { fontSize: itemSize / 8 }]}>{item.name}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={numColumns}
                key={numColumns} // khi thay đổi số cột thì re-render grid
                contentContainerStyle={{ padding: 10 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    item: {
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 5,
        borderRadius: 8,
    },
    text: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
