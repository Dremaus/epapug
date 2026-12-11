import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const CONTRACTS = [
  {
    local: 'openapi/versus-booth.yaml',
    remote:
      process.env.VERSUS_BOOTH_CONTRACT_URL ??
      'https://raw.githubusercontent.com/Dremaus/Versus/main/docs/contracts/versus-booth.yaml',
  },
  {
    local: 'openapi/versus-web.yaml',
    remote:
      process.env.VERSUS_WEB_CONTRACT_URL ??
      'https://raw.githubusercontent.com/Dremaus/Versus/main/docs/contracts/versus-web.yaml',
  },
];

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

let failed = false;
for (const contract of CONTRACTS) {
  const localRaw = await readFile(contract.local, 'utf8');
  const response = await fetch(contract.remote);
  if (!response.ok) {
    console.error(`FAIL: nie można pobrać ${contract.local} (${response.status}) z ${contract.remote}`);
    failed = true;
    continue;
  }
  const remoteRaw = await response.text();
  const localHash = sha256(body(localRaw));
  const remoteHash = sha256(body(remoteRaw));
  if (localHash !== remoteHash) {
    console.error(`FAIL: ${contract.local} jest niezgodny z wersją w Versus.`);
    console.error(`  lokalna: ${localHash}`);
    console.error(`  Versus:  ${remoteHash}`);
    failed = true;
    continue;
  }
  console.log(`OK: ${contract.local} zgodny z Versus (${localHash}).`);
}

if (failed) {
  console.error('Zaktualizuj kopie w openapi/ i sumy SHA-256 w testach kontraktu.');
  process.exit(1);
}
