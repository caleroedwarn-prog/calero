import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/src/theme/Themeprovider";

export default function Icon({
    name,
    size = 24,
    color,
}: {
    name: keyof typeof Ionicons.glyphMap;
    size?: number;
    color?: string
}) {
    const { theme } = useTheme()

    return <Ionicons name={name} size={size} color={ color ?? theme.colors.text } />
}