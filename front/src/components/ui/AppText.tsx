import { ReactNode } from "react";
import { Text, TextStyle } from "react-native"
import { fontSize, fontWeight } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/Themeprovider";

export default function AppText({
    children,
    size = "md",
    muted = false,
    bold = false,
    style, 

}: {
    children: ReactNode;
    size?: keyof typeof fontSize;
    muted?: boolean;
    bold?: boolean;
    style?: TextStyle;
}){

    const {theme} = useTheme();

    return (
        <Text 
        style = {[
            {
                color: muted ? theme.colors.textMuted : theme.colors.text,
                fontSize: fontSize[size],
                fontWeight: bold ? fontWeight.bold : fontWeight.regular,

            },
            style
        ]}
        >

            { children }

        </Text>
    )

}