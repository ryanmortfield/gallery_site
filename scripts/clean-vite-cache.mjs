import { rmSync } from 'node:fs';

for (const dir of ['node_modules/.vite', '.astro']) {
	try {
		rmSync(dir, { recursive: true, force: true });
		console.log(`Removed ${dir}`);
	} catch {
		// ignore
	}
}
