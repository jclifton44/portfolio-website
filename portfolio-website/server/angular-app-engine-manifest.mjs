
export default {
  basePath: 'https://jclifton44.github.io/portfolio-website',
  allowedHosts: [],
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
