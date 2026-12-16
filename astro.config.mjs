import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * INTERRUPTOR DE MODO BETA PARA SITEMAP:
 * - true:  Excluye las páginas provisionales del sitemap público mientras la beta
 *          sigue en revisión privada con el cliente.
 * - false: Incluye automáticamente las 6 páginas definitivas en el lanzamiento oficial.
 *          (Cambiar junto con `IS_BETA_MODE` en `src/config/site.ts` y `vercel.json`).
 */
const IS_BETA_MODE = false;

const PROVISIONAL_BETA_PATHS = [
  '/materiales',
  '/piletas-y-bachas',
  '/mesas-de-arrime',
  '/galeria',
  '/contacto',
  '/preview-',
  '/draft-'
];

// Rutas excluidas del sitemap en producción:
// - /404: página de error no indexable
// - /mesas-de-arrime y /galeria: secciones en estado "Próximamente" (quitar de aquí cuando se publiquen)
const NON_INDEXABLE_PRODUCTION_PATHS = [
  '/404',
  '/mesas-de-arrime',
  '/galeria',
  '/preview-',
  '/draft-'
];

export default defineConfig({
  site: 'https://dhmarmoleria.com.ar',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
    assets: '_astro',
    inlineStylesheets: 'never'
  },
  integrations: [
    sitemap({
      lastmod: new Date(),
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';
        if (IS_BETA_MODE) {
          return !PROVISIONAL_BETA_PATHS.some((path) => pathname.includes(path)) && pathname !== '/404';
        }
        return !NON_INDEXABLE_PRODUCTION_PATHS.some(
          (path) => pathname === path || pathname.startsWith(`${path}/`) || pathname.includes(path)
        );
      },
      serialize(item) {
        const pathname = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        if (pathname === '/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (
          pathname === '/materiales' ||
          pathname === '/materiales/granito' ||
          pathname === '/materiales/cuarzo' ||
          pathname === '/materiales/sinterizados' ||
          pathname === '/materiales/marmol' ||
          pathname === '/piletas-y-bachas' ||
          pathname === '/contacto'
        ) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        }
        return item;
      }
    })
  ]
});
