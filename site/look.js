/* Runs before the page is drawn, so the chosen look and language never flash.
   Language and dark mode are remembered. A style someone tries lasts for the visit, so the site always opens as itself. */
const root = document.documentElement;
const shelf = (k) => (['color', 'type', 'button'].includes(k) ? sessionStorage : localStorage);
const store = { get(k) { try { return shelf(k).getItem('endless-' + k); } catch { return null; } }, set(k, v) { try { shelf(k).setItem('endless-' + k, v); } catch {} } };
const setLang = (l) => { root.dataset.lang = l; root.lang = l === 'zh' ? 'zh-Hans' : 'en'; };
setLang(store.get('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'));
root.dataset.type = store.get('type') || 'sea';
root.dataset.color = store.get('color') || 'deep';
root.dataset.button = store.get('button') || 'water';
if (root.dataset.color === 'radio') root.dataset.theme = 'radio';
if (store.get('mode')) root.dataset.mode = store.get('mode');
