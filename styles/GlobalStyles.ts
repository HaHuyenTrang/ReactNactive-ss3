// import { Button } from "@react-navigation/elements";

// const GlobalColors = {
//     primary:"",
//     secondary:"",
//     success:"",
//     warning:"",
//     disable:"",
//     danger:"",
// };

// const GlobalStyles = StyleSheet.create({
//     button: {
//        height:36,
//        boderRadius:6,
//        outline:"none",
//        papdingHorizontal:16,
//     },
//     buttonPrimary:{
//         backgroundColor:GlobalColors.primary,
//         color:"#fff",
//     },


// });


import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#007bff',
  secondary: '#6c757d',
  text: '#333333',
  background: '#ffffff',
  error: '#ff4d4f',
};

export const FONT_SIZES = {
  small: 12,
  medium: 16,
  large: 20,
  title: 24,
};

export const SPACING = {
  sm: 8,
  md: 16,
  lg: 24,
};

export const CONTAINER_STYLES = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
});
