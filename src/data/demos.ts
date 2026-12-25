// The sound demos on the product pages and the home page. The list comes from
// demos.json, which scripts/import-demos.mjs writes when new audio is added.
// A product with no demos simply shows no "Listen" section.
import raw from './demos.json';

export interface Demo { file: string; title: string; caption: string; duration: number; peaks: number[]; kind: 'tour' | 'piece' | 'dry' | 'wet'; pair?: string }
const all = raw as Record<string, Demo[]>;
export const demosFor = (slug: string): Demo[] => all[slug] ?? [];
export const tourFor = (slug: string): Demo | undefined => demosFor(slug).find((d) => d.kind === 'tour');
export const piecesFor = (slug: string): Demo[] => demosFor(slug).filter((d) => d.kind === 'piece');
/** Before-and-after pairs for the FX. */
export function pairsFor(slug: string): { name: string; dry: Demo; wet: Demo }[] {
  const d = demosFor(slug);
  return d.filter((x) => x.kind === 'dry' && x.pair).flatMap((dry) => {
    const wet = d.find((x) => x.kind === 'wet' && x.pair === dry.pair);
    return wet ? [{ name: dry.pair!, dry, wet }] : [];
  });
}
