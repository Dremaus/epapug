import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { CONTENT_SECURITY_POLICY } from './csp';

const index = readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
const nginx = readFileSync(path.resolve(process.cwd(), 'deploy/fleet/nginx.conf'), 'utf8');

describe('CSP bez unsafe-inline dla stylów', () => {
  it('polityka nie zawiera unsafe-inline, a nginx używa dokładnie tej samej', () => {
    expect(CONTENT_SECURITY_POLICY).not.toContain('unsafe-inline');
    expect(CONTENT_SECURITY_POLICY).toContain("style-src 'self'");
    expect(nginx).toContain(CONTENT_SECURITY_POLICY);
    expect(nginx).not.toContain("style-src 'self' 'unsafe-inline'");
  });

  it('index.html nie ma atrybutów style= ani elementów <style>', () => {
    expect(index).not.toMatch(/\sstyle\s*=/);
    expect(index).not.toMatch(/<style[\s>]/i);
    expect(index).toContain('class="btn-row disclaimer-actions"');
    expect(index).toContain('class="small muted disclaimer-emergency"');
  });
});
