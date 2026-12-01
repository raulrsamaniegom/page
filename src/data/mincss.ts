/** Minificación mínima para CSS incrustado en el cuerpo (comentarios y espacios). */
export const minCss = (c: string) =>
  c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/:\s+/g, ':').trim();
