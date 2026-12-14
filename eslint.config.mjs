import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
  ...nextVitals,
  // public/blog.html holds its own script; only the Next.js app code is linted.
  globalIgnores(['.next/**', 'out/**', 'build/**', 'public/**']),
]);

export default eslintConfig;
