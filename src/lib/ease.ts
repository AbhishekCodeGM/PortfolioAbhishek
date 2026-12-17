export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1]
export const EASE_SOFT: [number, number, number, number] = [0.33, 1, 0.68, 1]

/** Lenis / scroll helper easing (exponential ease-out) */
export const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))
