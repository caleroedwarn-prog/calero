import { createContext, useContext, useState,  ReactNode} from "react";
import { themes, Theme } from "./themes";

type ThemeContextValue = {
    theme: Theme;
    setThemeId: (id: string) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null); 

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [ themeId, setThemeId ] = useState("dark");

    const theme = themes.find((t) => t.id === themeId) ?? themes[0];

    return (
        <ThemeContext.Provider value = {{ theme, setThemeId}}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if(!ctx) {
        throw new Error("useTheme must be used inside a ThemeProvider");
    }

    return ctx
}