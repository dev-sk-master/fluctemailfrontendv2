import { createLightTheme, BrandVariants, Theme } from "@fluentui/react-components";

// Step 1: Define brand colors (used for primary/brand tokens)
const brand: BrandVariants = {
  10: "#E1EEE5", // light
  20: "#D4E4DB",
  30: "#B8D1C5",
  40: "#9DBCAE",
  50: "#82A798",
  60: "#6D9487",
  70: "#5D8377",
  80: "#4A6A69", // main / dark
  90: "#3E5958",
  100: "#324A47",
  110: "#263B38",
  120: "#1A2D2A",
  130: "#10201E",
  140: "#071413",
  150: "#000000",
  160: "#000000",
};

// Step 2: Create a light theme with those brand colors
const theme: Theme = {
  ...createLightTheme(brand),
};

export default theme;