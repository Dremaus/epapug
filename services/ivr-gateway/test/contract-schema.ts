import { createHash } from 'node:crypto';
import { parse } from 'yaml';

type Doc = Record<string, unknown>;
type Schema = Record<string, unknown>;

/** Usuwa dwulinijkowy nagłówek źródła; hash liczymy z dosłownej treści Versus. */
export function contractBody(raw: string): string {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  if (lines[0]?.startsWith('# Źródło: Dremaus/Versus') && lines[1]?.startsWith('# Kopia dosłowna')) {
    lines.splice(0, 2);
  }
  return lines.join('\n');
}

export function contractSha256(raw: string): string {
  return createHash('sha256').update(contractBody(raw), 'utf8').digest('hex');
}

export function parseContract<T = Doc>(raw: string): T {
  return parse(contractBody(raw)) as T;
}

function refName(ref: string): string {
  const prefix = '#/components/schemas/';
  if (!ref.startsWith(prefix)) throw new Error(`Nieobsługiwany $ref: ${ref}`);
  return ref.slice(prefix.length);
}

function typeOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

/** Minimalny walidator podzbioru OpenAPI używany w testach kontraktowych. */
export function validateSchema(doc: Doc, schema: Schema, value: unknown, path = '$'): string[] {
  const errors: string[] = [];
  const resolved = schema.$ref ? resolveSchema(doc, String(schema.$ref)) : schema;

  if (Array.isArray(resolved.oneOf)) {
    const matches = resolved.oneOf.filter((branch) => validateSchema(doc, branch as Schema, value, path).length === 0);
    if (matches.length !== 1) errors.push(`${path}: oneOf dopasowuje ${matches.length} gałęzi`);
  }

  if (resolved.type !== undefined) {
    const allowed = Array.isArray(resolved.type) ? resolved.type : [resolved.type];
    if (!allowed.includes(typeOf(value))) {
      errors.push(`${path}: typ ${typeOf(value)}, oczekiwano ${allowed.join('|')}`);
      return errors;
    }
  }

  if (Array.isArray(resolved.enum) && !resolved.enum.includes(value)) {
    errors.push(`${path}: wartość ${JSON.stringify(value)} poza enum`);
  }

  if (typeof value === 'string') {
    if (typeof resolved.maxLength === 'number' && value.length > resolved.maxLength) {
      errors.push(`${path}: długość ${value.length} > ${resolved.maxLength}`);
    }
    if (typeof resolved.minLength === 'number' && value.length < resolved.minLength) {
      errors.push(`${path}: długość ${value.length} < ${resolved.minLength}`);
    }
    if (typeof resolved.pattern === 'string' && !new RegExp(resolved.pattern).test(value)) {
      errors.push(`${path}: nie pasuje do pattern`);
    }
  }

  if (Array.isArray(value)) {
    if (typeof resolved.minItems === 'number' && value.length < resolved.minItems) {
      errors.push(`${path}: minItems ${resolved.minItems}`);
    }
    if (typeof resolved.maxItems === 'number' && value.length > resolved.maxItems) {
      errors.push(`${path}: maxItems ${resolved.maxItems}`);
    }
    if (resolved.items) {
      value.forEach((item, i) => errors.push(...validateSchema(doc, resolved.items as Schema, item, `${path}[${i}]`)));
    }
  }

  if (typeOf(value) === 'object') {
    const record = value as Record<string, unknown>;
    const props = (resolved.properties ?? {}) as Record<string, Schema>;
    for (const key of (resolved.required ?? []) as string[]) {
      if (!(key in record)) errors.push(`${path}: brak wymaganego pola ${key}`);
    }
    for (const [key, item] of Object.entries(record)) {
      if (props[key]) errors.push(...validateSchema(doc, props[key], item, `${path}.${key}`));
      else if (resolved.additionalProperties === false) errors.push(`${path}: nieznane pole ${key}`);
    }
  }

  return errors;
}

function resolveSchema(doc: Doc, ref: string): Schema {
  const schemas = (doc.components as Record<string, unknown>)?.schemas as Record<string, Schema>;
  const found = schemas?.[refName(ref)];
  if (!found) throw new Error(`Brak schematu ${ref}`);
  return found;
}

export function component(doc: Doc, name: string): Schema {
  return resolveSchema(doc, `#/components/schemas/${name}`);
}
