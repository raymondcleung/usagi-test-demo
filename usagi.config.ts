import { defineConfig } from 'usagi-test/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['test/**/*.test.ts', 'src/**/*.test.ts'],
  },
  usagi: {
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }
});
