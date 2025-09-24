import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

export default function Bai2() {
    return (
        <View style={styles.container}>
            <View style={[styles.box, styles.box1]}><Text>Box1</Text></View>
            <View style={[styles.box, styles.box2]}><Text>Box2</Text></View>
            <View style={[styles.box, styles.box3]}><Text>Box3</Text></View>
            <View style={[styles.box, styles.box4]}><Text>Box4</Text></View>
            <View style={[styles.box, styles.box5]}><Text>Box5</Text></View>
        </View>
    );
}

const styles = StyleSheet.create({
    // 👇 container bạn thay đổi tuỳ bài
    //   container: {
    //     flex: 1,
    //     backgroundColor: '#f0f0f0',
    //     // LẦN 1: sắp xếp theo chiều dọc, căn giữa ngang
    //     flexDirection: 'column',
    //     alignItems: 'center', // căn giữa ngang
    //     justifyContent: 'center', // căn giữa dọc nếu muốn
    //   },
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around', // giãn đều
        alignItems: 'center', // căn giữa dọc
    },
    box: {
        margin: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    box1: {
        backgroundColor: '#EF4444',
        width: 100,
        height: 40,
    },
    box2: {
        backgroundColor: '#F97316',
        width: 80,
        height: 50,
    },
    box3: {
        backgroundColor: '#22C55E',
        width: 120,
        height: 60,
    },
    box4: {
        backgroundColor: '#3B82F6',
        width: 90,
        height: 30,
    },
    box5: {
        backgroundColor: '#8B5CF6',
        width: 110,
        height: 55,
    },
});

// LẦN 2: sắp xếp theo chiều ngang, căn giữa dọc
// container: {
//   flex: 1,
//   flexDirection: 'row',
//   justifyContent: 'space-around', // giãn đều
//   alignItems: 'center', // căn giữa dọc
// }
// LẦN 3: sắp xếp theo chiều ngang, căn trái, cách đều
// export default function Bai2() {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center' }}>
//       <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
//         <View style={[styles.box, styles.box1]}><Text>Box1</Text></View>
//         <View style={[styles.box, styles.box2]}><Text>Box2</Text></View>
//         <View style={[styles.box, styles.box3]}><Text>Box3</Text></View>
//       </View>
//       <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
//         <View style={[styles.box, styles.box4]}><Text>Box4</Text></View>
//         <View style={[styles.box, styles.box5]}><Text>Box5</Text></View>
//       </View>
//     </View>
//   );
// }

