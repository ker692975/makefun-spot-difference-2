import { promises as fs } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { buildDossier } from './vendor/makefun-game.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const SOURCE_DIR = resolve(__dirname);
const GAME_DIR = join(SOURCE_DIR, 'game');
const SCREENSHOTS_DIR = join(SOURCE_DIR, 'screenshots');

async function clearDirectory(dir: string): Promise<void> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      try {
        if (entry.isDirectory()) {
          await fs.rm(fullPath, { recursive: true, force: true });
        } else {
          await fs.unlink(fullPath);
        }
      } catch {
        // Tolerate failures
      }
    }
  } catch {
    // Directory doesn't exist or can't be read
  }
}

async function copyRecursive(src: string, dest: string): Promise<void> {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyRecursive(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function main(): Promise<void> {
  try {
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
    await clearDirectory(OUTPUT_DIR);

    const gameOut = join(OUTPUT_DIR, 'game');
    const screenshotsOut = join(OUTPUT_DIR, 'screenshots');

    await copyRecursive(GAME_DIR, gameOut);
    await copyRecursive(SCREENSHOTS_DIR, screenshotsOut);

    const bytes = buildDossier(OUTPUT_DIR, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
      game_path_max_bytes: 1000
    });

    await fs.writeFile(join(OUTPUT_DIR, 'dossier.json'), bytes);

    console.log('Build successful:', join(OUTPUT_DIR, 'dossier.json'));
  } catch (err) {
    console.error('Build error:', err);
    process.exit(1);
  }
}

main();