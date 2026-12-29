// Signe une version : node signe.mjs <Bidulier-Setup-X.exe> <clé publique attendue>. La clé privée est dans CLE_SIGNATURE (PKCS8, base64).
// Écrit maj.txt à côté : la signature sur la première ligne, puis ce qu'elle signe. Bidulier le relit dans src/maj.rs.
import { createHash, createPrivateKey, createPublicKey, sign } from 'crypto'; import { readFileSync, writeFileSync } from 'fs'; import { basename, dirname, join } from 'path';
const [file, want] = process.argv.slice(2), version = basename(file).match(/^Bidulier-Setup-(\d+\.\d+\.\d+)\.exe$/)?.[1];
if (!version) throw new Error(`Nom inattendu : ${file}`);
const exe = readFileSync(file); if (exe.subarray(0, 2).toString() !== 'MZ') throw new Error('Ce n’est pas un programme Windows');
const key = createPrivateKey({ key: Buffer.from(process.env.CLE_SIGNATURE.trim(), 'base64'), format: 'der', type: 'pkcs8' }), { x, y } = createPublicKey(key).export({ format: 'jwk' });
// Une version signée par une autre clé serait refusée par tous les Bidulier déjà installés.
if (Buffer.concat([Buffer.from(x, 'base64url'), Buffer.from(y, 'base64url')]).toString('base64') !== want.trim()) throw new Error('CLE_SIGNATURE ne va pas avec la clé publique de Bidulier');
const text = JSON.stringify({ version, size: exe.length, sha256: createHash('sha256').update(exe).digest('hex') });
writeFileSync(join(dirname(file), 'maj.txt'), sign('sha256', Buffer.from(text), { key, dsaEncoding: 'ieee-p1363' }).toString('base64') + '\n' + text);
console.log(text);
