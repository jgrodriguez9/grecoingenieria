import type { Lang } from './ui';
import { paths } from './ui';
import { services } from '../data/services';
import { sectors, cities } from '../data/places';

export const serviceHref = (id: string, lang: Lang) => {
  const s = services.find((x) => x.id === id)!;
  return `${paths[lang].services}${s.slug[lang]}/`;
};
export const sectorHref = (id: string, lang: Lang) => {
  const s = sectors.find((x) => x.id === id)!;
  return `${paths[lang].sectors}${s.slug[lang]}/`;
};
export const cityHref = (id: string, lang: Lang) => {
  const c = cities.find((x) => x.id === id)!;
  return `${paths[lang].locations}${c.slug[lang]}/`;
};
export const projectHref = (id: string, lang: Lang) => `${paths[lang].projects}${id}/`;
