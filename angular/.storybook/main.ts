import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/lib/**/*.stories.ts'],
  staticDirs: [
    {
      from: '../src/lib/illustrations/svg',
      to: '/assets/illustrations',
    },
    {
      from: '../src/lib/illustrations/avatars',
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
    name: '@storybook/angular',
    options: {},
  },
};

export default config;
