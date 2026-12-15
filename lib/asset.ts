// Prefijo de GitHub Pages para los recursos de /public (CSS y <img> no lo añaden solos).
export const asset = (path: string) => `${(process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "")}${path}`;
