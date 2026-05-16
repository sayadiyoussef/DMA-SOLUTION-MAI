import fr from './dictionaries/fr.json'; import en from './dictionaries/en.json'; import ar from './dictionaries/ar.json';
export const locales=['fr','en','ar']; export async function getDictionary(locale:string){return ({fr,en,ar} as any)[locale] || fr}
