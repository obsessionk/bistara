export const gallery = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/seed/makeup${i + 1}/800/600`,
  alt: `Makeup look ${i + 1}`
}));