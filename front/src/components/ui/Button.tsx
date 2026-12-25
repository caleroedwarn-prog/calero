import { radius, spacing,  } from "@/src/theme/tokens";
import { Pressable } from "react-native";
import { useTheme } from "@/src/theme/Themeprovider";
import AppText from "./AppText";

export default function Button({
    title,
    onPress,
    variant = "primary",
}: {
    title: string;
    onPress: () => void
    variant?: "primary" | "ghost"
}){
  const {theme} = useTheme()
  const isPrimary = variant === "primary"
    return (
        <Pressable
        onPress={onPress}
        style={{
            backgroundColor: isPrimary ? theme.colors.primary : "transparent",
            borderRadius: radius.full,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.xl,
            alignItems: "center",
                }}
        >
            <AppText
            bold
            style={{color: isPrimary ? theme.colors.background : theme.colors.text}}
            >
                {title}
            </AppText>

        </Pressable>
    )
}