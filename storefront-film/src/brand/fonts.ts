import {continueRender, delayRender, staticFile} from 'remotion';

const faces: [string, string, string, string][] = [
  ['Inter', 'inter-latin-400-normal.woff2', '400', 'normal'],
  ['Inter', 'inter-latin-500-normal.woff2', '500', 'normal'],
  ['Inter', 'inter-latin-600-normal.woff2', '600', 'normal'],
  ['Source Serif 4', 'source-serif-4-latin-300-normal.woff2', '300', 'normal'],
  ['Source Serif 4', 'source-serif-4-latin-400-normal.woff2', '400', 'normal'],
  ['Source Serif 4', 'source-serif-4-latin-500-normal.woff2', '500', 'normal'],
  ['Source Serif 4', 'source-serif-4-latin-500-italic.woff2', '500', 'italic'],
  ['Inter', 'inter-latin-700-normal.woff2', '700', 'normal'],
  ['Source Serif 4', 'source-serif-4-latin-600-normal.woff2', '600', 'normal'],
  ['Source Serif 4', 'source-serif-4-latin-600-italic.woff2', '600', 'italic'],
  ['Source Serif 4', 'source-serif-4-latin-300-italic.woff2', '300', 'italic'],
  ['Source Serif 4', 'source-serif-4-latin-400-italic.woff2', '400', 'italic'],
];

let loaded = false;
export const loadBrandFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('brand fonts');
  Promise.all(
    faces.map(([family, file, weight, style]) => {
      const f = new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, {weight, style});
      return f.load().then((ff) => document.fonts.add(ff));
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};
