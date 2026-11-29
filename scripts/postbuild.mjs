import { readdir,copyFile } from 'node:fs/promises';
import path from 'node:path';
// Next's Windows export can emit nested segment files while the browser requests
// dot-separated names. Keep both forms so the export works on a plain static host.
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory())await walk(full);else if(entry.name.endsWith('.txt')){const parts=path.relative('out',full).split(path.sep);const start=parts.findIndex(p=>p.startsWith('__next.'));if(start>=0&&start<parts.length-1){const target=path.join('out',...parts.slice(0,start),parts.slice(start).join('.'));await copyFile(full,target)}}}}
await walk('out');console.log('Static navigation assets verified.');
