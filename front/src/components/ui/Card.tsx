import { ReactNode } from "react";
import { TextStyle } from "react-native";
import { radius, spacing } from "@/src/theme/tokens";
import { View } from "react-native";
import { useTheme } from "@/src/theme/Themeprovider";

export default function Card({children, style}: {children : ReactNode, style?: TextStyle}){
    const {theme} = useTheme();

    return(
        <View
        style ={[
           {
             backgroundColor : theme.colors.surface,
             borderRadius: radius.md,
             padding: spacing.md,
            },
            style
        ]}
        >
            { children }
        </View>
    )
}