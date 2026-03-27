import type { StorybookConfig } from '@storybook/react-vite';
import { resolve } from 'path';

const config: StorybookConfig = {
  stories: ['../src/lib/**/*.stories.tsx'],
  staticDirs: [
    {
      from: '../../ui/src/lib/illustrations/svg',
      to: '/assets/illustrations',
    },
    {
      from: '../../ui/src/lib/illustrations/avatars',
      to: '/assets/avatars',
    },
  ],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    config.css = {
      ...config.css,
      preprocessorOptions: {
        scss: {
          includePaths: [resolve(__dirname, '../../ui/src')],
        },
      },
    };
    return config;
  },
};

export default config;
