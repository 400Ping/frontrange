// Hosting and repository identity do not change when previewing a name.
export const deployment = {
  url: 'https://frontrange.apache.org',
  baseUrl: '/',
  repository: 'https://github.com/apache/frontrange',
};
export const brands = {
  trashpanda: {name: 'Trashpanda', primary: '#087568', dark: '#51daca'},
  frontrange: {name: 'Front Range', primary: '#315d91', dark: '#90c6ff'},
};
export type BrandId = keyof typeof brands;
export const defaultBrand: BrandId = 'frontrange';
export const enableBrandSwitcher = true;

export const organization = {
  announcement: '',
  legalNotice: '',
  links: [] as {label: string; href: string}[],
};

export function brandFor(id: BrandId) {
  const path = `${deployment.baseUrl}img/${id}`;
  return {...brands[id], id, logo: `${path}/logo.svg`, hero: `${path}/hero.svg`};
}
