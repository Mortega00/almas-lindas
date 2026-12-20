// Build para el dominio propio (en la raíz). Uso: SITIO_URL=https://... node scripts/build-dominio.mjs
// No habilita la indexación: para eso hace falta INDEXAR=1, y solo con el lanzamiento autorizado.
import { spawnSync } from 'node:child_process';
const r = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit', shell: true, env: { ...process.env, DESTINO: 'dominio' } });
process.exit(r.status ?? 1);
