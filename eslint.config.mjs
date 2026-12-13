import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"

const eslintConfig = [
  {
    ignores: [
      "out/**",
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
      "components/ui/**", // vendored shadcn/ui primitives
      "scripts/**", // Node CommonJS build helpers
      "public/**", // service worker / static assets
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // This is a security research toolkit: payload/dork strings legitimately
      // contain quotes, apostrophes and angle brackets in visible text.
      "react/no-unescaped-entities": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      // Experimental React-Compiler hints (new in eslint-config-next 16). They
      // flag intentional SSR-safe hydration patterns (reading localStorage in a
      // mount effect), so keep them as warnings rather than build-breaking errors.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/purity": "warn",
    },
  },
]

export default eslintConfig
