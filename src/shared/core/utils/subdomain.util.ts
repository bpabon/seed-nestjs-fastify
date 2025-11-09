import { randomInt } from 'crypto';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';
const LABEL_MAX = 63;

/**
 * Normaliza una cadena a una etiqueta válida de subdominio (DNS label).
 * - minúsculas, sin tildes
 * - solo [a-z0-9-]
 * - sin guiones al inicio/fin
 * - máx 63 chars
 */
export function normalizeLabel(input: string): string {
  if (!input) return '';
  // a) bajar a minúsculas y remover tildes (NFKD + quitar marcas diacríticas)
  let s = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');
  // b) reemplazar todo lo que no sea [a-z0-9-] por '-'
  s = s.replace(/[^a-z0-9-]/g, '-');
  // c) colapsar guiones repetidos y recortar a los bordes
  s = s.replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '');
  // d) cortar a 63 chars
  return s.slice(0, LABEL_MAX);
}

/**
 * Genera un sufijo aleatorio alfanumérico usando crypto, de forma uniforme.
 */
export function randomSuffix(length = 5): string {
  return Array.from(
    { length },
    () => ALPHABET[randomInt(ALPHABET.length)],
  ).join('');
}

/**
 * Genera un nombre de schema válido para PostgreSQL:
 * - Solo letras minúsculas, números, y guiones bajos
 * - No inicia con número
 * - Longitud máxima de 63 caracteres
 */
export function generateValidSchemaName(
  base: string,
  suffixLength = 5,
): string {
  if (!base) {
    return `schema_${randomSuffix(suffixLength)}`;
  }

  // 1. Normalizar: minúsculas y sin tildes
  let s = base
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // Remueve tildes
    .replace(/[^a-z0-9_]/g, '_') // Reemplaza todo lo que no sea permitido
    .replace(/^_+|_+$/g, '') // Elimina guiones bajos al inicio/fin
    .replace(/_+/g, '_'); // Colapsa múltiples _ a uno solo

  // 2. Evitar que inicie con un número
  if (/^\d/.test(s)) {
    s = `s_${s}`;
  }

  // 3. Agregar sufijo aleatorio para unicidad
  const suffix = randomSuffix(suffixLength);
  const sep = s ? '_' : '';
  const maxBaseLength = 63 - suffixLength - sep.length;
  const trimmed = s.slice(0, maxBaseLength);

  return `${trimmed}${sep}${suffix}`;
}
