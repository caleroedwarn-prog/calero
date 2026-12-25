export type Theme = {
  id: string;
  name: string;
  colors: {
    background: string;
    surface: string;
    surfaceAlt: string;
    primary: string;
    text: string;
    textMuted: string;
    border: string;
    danger: string;
  };
};

export const darkTheme: Theme = {
  id: "dark",
  name: "Dark",
  colors: {
    background: "#0B0B0F",
    surface: "#16161D",
    surfaceAlt: "#22222C",
    primary: "#1ED760",
    text: "#FFFFFF",
    textMuted: "#A0A0AB",
    border: "#2A2A35",
    danger: "#FF4D4F",
  },
};

export const lightTheme: Theme = {
  id: "light",
  name: "Light",
  colors: {
    background: "#FFFFFF",
    surface: "#F4F4F6",
    surfaceAlt: "#E8E8EC",
    primary: "#12B34A",
    text: "#0B0B0F",
    textMuted: "#6B6B76",
    border: "#DCDCE2",
    danger: "#D9363E",
  },
};

export const caleroTheme: Theme = {
  id: "calero",
  name: "Calero",
  colors: {
    background: "#0E0A1F",
    surface: "#1A1433",
    surfaceAlt: "#272047",
    primary: "#8B5CF6",
    text: "#F5F3FF",
    textMuted: "#A79FC9",
    border: "#322A5C",
    danger: "#FF5C7A",
  },
};

export const themes: Theme[] = [darkTheme, lightTheme, caleroTheme];