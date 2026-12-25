import { ReactNode } from "react";
import { View } from "react-native";
import { useTheme } from "@/src/theme/Themeprovider";
import { spacing } from "@/src/theme/tokens";

export default function Screen({ children }: { children: ReactNode}){
    const {theme} = useTheme();

    return (
        <View style={{
            flex: 1,
            backgroundColor: theme.colors.background,
            padding: spacing.lg
            }}>

                {children}

        </View>
    )
}