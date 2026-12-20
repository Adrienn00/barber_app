// =============================================================================
// iPhone indítóképek (telepített app indulásakor a fehér képernyő helyett): képernyőméretenként egy kép.
// A képeket a scripts/gen-icons.mjs készíti ebből a listából (public/icons/startup/),
// a layout.tsx pedig ebből adja meg őket az iPhone-nak.
// width/height: a képernyő CSS-pontban (álló helyzet), ratio: pixelsűrűség.
// =============================================================================

export type StartupScreen = { width: number; height: number; ratio: number };

export const STARTUP_SCREENS: StartupScreen[] = [
  { width: 440, height: 956, ratio: 3 }, // 16 Pro Max, 17 Pro Max
  { width: 430, height: 932, ratio: 3 }, // 14 Pro Max, 15 Plus / Pro Max, 16 Plus
  { width: 428, height: 926, ratio: 3 }, // 12 / 13 Pro Max, 14 Plus
  { width: 420, height: 912, ratio: 3 }, // Air
  { width: 414, height: 896, ratio: 3 }, // XS Max, 11 Pro Max
  { width: 414, height: 896, ratio: 2 }, // XR, 11
  { width: 414, height: 736, ratio: 3 }, // 6s / 7 / 8 Plus
  { width: 402, height: 874, ratio: 3 }, // 16 Pro, 17, 17 Pro
  { width: 393, height: 852, ratio: 3 }, // 14 Pro, 15, 15 Pro, 16
  { width: 390, height: 844, ratio: 3 }, // 12, 13, 14, 12 / 13 Pro
  { width: 375, height: 812, ratio: 3 }, // X, XS, 11 Pro, 12 / 13 mini
  { width: 375, height: 667, ratio: 2 }, // 6s / 7 / 8, SE (2. és 3.)
];

/** A kép fájlneve (pixelméret): pl. startup-1290x2796.png */
export function startupImageFile({ width, height, ratio }: StartupScreen): string {
  return `startup-${width * ratio}x${height * ratio}.png`;
}

/** Az iPhone-nak szóló feltétel: melyik képernyőn melyik kép */
export function startupImageMedia({ width, height, ratio }: StartupScreen): string {
  return `(device-width: ${width}px) and (device-height: ${height}px) and (-webkit-device-pixel-ratio: ${ratio}) and (orientation: portrait)`;
}
