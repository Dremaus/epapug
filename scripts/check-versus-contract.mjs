import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const LOCAL = 'openapi/versus-booth.yaml';
const REMOTE =
  process.env.VERSUS_BOOTH_CONTRACT_URL ??
  'https://raw.githubusercontent.com/Dremaus/Versus/main/docs/contracts/versus-booth.yaml';

function body(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  if (lines[0]?.startsWith('# Źródło: Dremaus/Versus') && lines[1]?.startsWith('# Kopia dosłowna')) {
    lines.splice(0, 2);
  }
  let text = lines.join('\n');
  if (!text.endsWith('\n')) text += '\n';
  return text;
}

function sha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

const localRaw = await readFile(LOCAL, 'utf8');
const response = await fetch(REMOTE);
if (!response.ok) {
  console.error(`FAIL: nie można pobrać kontraktu Versus (${response.status}) z ${REMOTE}`);
  process.exit(1);
}
const remoteRaw = await response.text();
const localHash = sha256(body(localRaw));
const remoteHash = sha256(body(remoteRaw));

if (localHash !== remoteHash) {
  console.error('FAIL: kopia kontraktu Versus jest niezgodna z wersją w Versus.');
  console.error(`  lokalna: ${LOCAL} ${localHash}`);
  console.error(`  Versus:  ${REMOTE} ${remoteHash}`);
  console.error('Zaktualizuj openapi/versus-booth.yaml i sumę BOOTH_SHA256 w services/ivr-gateway/test/contract.test.ts.');
  process.exit(1);
}

console.log(`OK: ${LOCAL} zgodny z Versus (${localHash}).`);
