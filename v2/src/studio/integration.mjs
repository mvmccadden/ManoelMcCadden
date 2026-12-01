export function studio() {
  return {
    name: 'dev-studio',
    hooks: {
      'astro:config:setup': ({ injectRoute, command }) => {
        if (command === 'dev') {
          injectRoute({
            pattern: '/studio',
            entrypoint: './src/studio/Studio.astro',
          });
        }
      },
    },
  };
}
