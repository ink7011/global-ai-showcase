import { build } from 'vite';
import { cp } from 'node:fs/promises';

await build();
await cp('data', 'dist/data', { recursive: true });
await cp('showcases', 'dist/showcases', { recursive: true });
await cp('README.zh-CN.md', 'dist/README.zh-CN.md');
await cp('CONTRIBUTING.md', 'dist/CONTRIBUTING.md');
console.log('Production build complete: dist/');
