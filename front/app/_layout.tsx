import { Stack } from "expo-router";
import { ThemeProvider } from "@/src/theme/Themeprovider";

export default function Rootlayout() {
    return (
       <ThemeProvider> 
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name = "(tabs)" />
        </Stack>
       </ThemeProvider> 
    );
}