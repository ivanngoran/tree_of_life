/** The official domain. Any other domain (staging, previews) is kept out of search engines. */
export const OFFICIAL_HOST = 'treeoflife-consulting.com';
export const isOfficial = (site?: URL) => !!site && site.hostname.replace(/^www\./, '') === OFFICIAL_HOST;
