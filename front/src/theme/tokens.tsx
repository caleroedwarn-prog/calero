//Spacing: gaps between things, (padding, margin, gap)

export const spacing = {
    xs: 4, // tiny gap, like icon to label
    sm: 8, // between related items
    md: 12, // inside small cards
    lg: 16, //standard screen paddings
    xl: 24, // space between big sections
    xxl: 32 // space between big sections
};

// radius: how round the corners are

export const radius = {
    sm: 16, //small buttons, tags
    md: 12, // cards, inputs
    lg: 20, // big cards, the player sheet
    full: 999 // a perfect circle or pill (avatars, play button)
};

export const fontSize = {
    xs: 12, // captions
    sm: 14, // artist names, secondary text
    md: 16, // normal box
    lg: 20, // section titles
    xl: 28, // screem header
    title: 36 // screen header
};

export const fontWeight = {
  regular: "400",
  medium: "500",
  bold: "700",
} as const;