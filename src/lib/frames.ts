// 23 motion-blur frames of everyday life (23: my lucky number). Files: public/motion/01.jpg to 23.jpg.
export const FRAMES = Array.from({ length: 23 }, (_, i) => `/motion/${String(i + 1).padStart(2, "0")}.jpg`);
