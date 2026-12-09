import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const nginx = readFileSync(path.resolve(process.cwd(), 'deploy/fleet/nginx.conf'), 'utf8');

describe('MIME w nginx', () => {
  it('mapuje .mjs na text/javascript zgodnie z RFC 9239', () => {
    expect(nginx).toMatch(/types\s*\{[\s\S]*include\s+\/etc\/nginx\/mime\.types;[\s\S]*text\/javascript\s+mjs;[\s\S]*\}/);
    expect(nginx).not.toMatch(/application\/octet-stream\s+mjs/);
  });

  it('zachowuje manifest jako application/manifest+json', () => {
    expect(nginx).toMatch(/\.webmanifest\$[\s\S]*application\/manifest\+json/);
  });
});
