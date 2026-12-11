import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El resultado desplegable es HTML, CSS y JS puro: no se ejecuta Node en producción.
  output: "export",
  // Rutas con barra final para generar `ruta/index.html` y mantener URLs limpias.
  trailingSlash: true,
  // Sin servidor no hay optimización de imágenes bajo demanda.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
