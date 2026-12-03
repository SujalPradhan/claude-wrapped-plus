// Assembles assets/template.html from template.src.html plus the music engine in assets/music.js.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const A = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const src = fs.readFileSync(path.join(A, 'template.src.html'), 'utf8');
const music = fs.readFileSync(path.join(A, 'music.js'), 'utf8');
fs.writeFileSync(path.join(A, 'template.html'), src.replace('/*__MUSIC_ENGINE__*/', () => music));
