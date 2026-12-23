{
// Background switcher: black, pink or white. Remembered on this device; follows the system until picked.
const root=document.documentElement,picks=[...document.querySelectorAll('[data-theme-pick]')];
const mark=()=>{const t=root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');for(const b of picks)b.setAttribute('aria-pressed',b.dataset.themePick===t)};
for(const b of picks)b.onclick=()=>{root.dataset.theme=b.dataset.themePick;try{localStorage.setItem('theme',b.dataset.themePick)}catch{}mark()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',mark);mark();
}
