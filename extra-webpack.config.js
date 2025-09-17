const singleSpaAngularWebpack = require('single-spa-angular/lib/webpack').default;

// Small helper that turns a single-spa-angular webpack config into pure ESM output
function asEsm(config) {
  // 1) Enable ESM output in webpack 5
  config.experiments = { ...(config.experiments || {}), outputModule: true };

  // 2) Make entry + chunks + externals emit as ES Modules
  config.output = {
    ...(config.output || {}),
    library: { type: 'module' }, // instead of 'system'/'umd'
    module: true,
    chunkFormat: 'module',
    // publicPath: 'auto', // optional: useful for dynamic chunk base URL
  };

  config.externalsType = 'module';

  // 3) Remove SystemJS-specific bits if present
  config.plugins = (config.plugins || []).filter(
    (p) => p?.constructor?.name !== 'SystemJSPublicPathWebpackPlugin'
  );

  if ('libraryTarget' in (config.output || {})) {
    delete config.output.libraryTarget; // avoid falling back to 'system'/'umd'
  }

  return config;
}

module.exports = (config, options) => {
  // Start from the official single-spa-angular webpack base
  const base = singleSpaAngularWebpack(config, options);
  // Apply our small, focused transformation to ESM
  return asEsm(base);
};
