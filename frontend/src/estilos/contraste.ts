/**
 * Contraste das cores do sistema de design (SD-05).
 *
 * Converte oklch para sRGB com as fórmulas da CSS Color 4 (oklch para oklab,
 * oklab para sRGB linear), mistura cores em oklab como o color-mix() do CSS e
 * calcula a razão de contraste da WCAG 2.2. Usado pelos testes.
 */

/** Cor em oklab: L de 0 a 1, a e b em torno de zero. */
export interface Oklab {
  l: number;
  a: number;
  b: number;
}

/** Cor em sRGB, cada canal de 0 a 1, já com a curva de gama. */
export interface Srgb {
  r: number;
  g: number;
  b: number;
}

/** Lê um texto `oklch(L% C H)` e devolve a cor em oklab. */
export function lerOklch(texto: string): Oklab {
  const partes = /^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*\)$/.exec(texto.trim());
  if (!partes) {
    throw new Error(`Cor fora do formato oklch(L% C H): ${texto}`);
  }
  const l = Number(partes[1]) / 100;
  const c = Number(partes[2]);
  const h = (Number(partes[3]) * Math.PI) / 180;
  return { l, a: c * Math.cos(h), b: c * Math.sin(h) };
}

/** Mistura em oklab: `color-mix(in oklab, cor peso, fundo)`, com o peso de 0 a 1. */
export function misturarOklab(cor: Oklab, peso: number, fundo: Oklab): Oklab {
  return {
    l: cor.l * peso + fundo.l * (1 - peso),
    a: cor.a * peso + fundo.a * (1 - peso),
    b: cor.b * peso + fundo.b * (1 - peso),
  };
}

/** Canais lineares do sRGB, cortados no intervalo de 0 a 1. */
function srgbLinear(cor: Oklab): [number, number, number] {
  const l = (cor.l + 0.3963377774 * cor.a + 0.2158037573 * cor.b) ** 3;
  const m = (cor.l - 0.1055613458 * cor.a - 0.0638541728 * cor.b) ** 3;
  const s = (cor.l - 0.0894841775 * cor.a - 1.291485548 * cor.b) ** 3;
  const cortar = (x: number) => Math.min(1, Math.max(0, x));
  return [
    cortar(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    cortar(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    cortar(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/** Converte para sRGB com a curva de gama (canais de 0 a 1). */
export function paraSrgb(cor: Oklab): Srgb {
  const gama = (x: number) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
  const [r, g, b] = srgbLinear(cor);
  return { r: gama(r), g: gama(g), b: gama(b) };
}

/** Luminância relativa da WCAG 2.2, a partir dos canais lineares. */
function luminancia(cor: Oklab): number {
  const [r, g, b] = srgbLinear(cor);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste da WCAG 2.2 entre duas cores, de 1 a 21. */
export function razaoDeContraste(primeiroPlano: Oklab, fundo: Oklab): number {
  const a = luminancia(primeiroPlano);
  const b = luminancia(fundo);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
