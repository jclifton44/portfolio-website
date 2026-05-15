
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://jclifton44.github.io/portfolio-website',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/portfolio-website"
  },
  {
    "renderMode": 2,
    "route": "/portfolio-website/contact"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 486, hash: 'd11590e4abcf3222b865ce86e1764d226807134ccf51c5ed46f82671e96f49be', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 999, hash: 'f28e67ec8ab596bb45ce42417d7321ee3c95b0fabb9270b0608367a161da2566', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 3458, hash: 'f7954173d036a1f57487bb1c40c24dfc5bb52b5615b5318d173ee2364c01b3dd', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'index.html': {size: 5727, hash: '127c11fccec38d8e62dc57fb03e775e17a39790c4458013bcf70bc79d0ff4f54', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
