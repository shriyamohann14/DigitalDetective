const tseslint = require("typescript-eslint");

module.exports = tseslint.config(
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "node_modules/**",
      "prisma/migrations/**"
    ]
  },

  ...tseslint.configs.recommended,

  {
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname
      }
    },

    rules: {
      "@typescript-eslint/consistent-type-imports": "error",

      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          "argsIgnorePattern": "^_",
          "varsIgnorePattern": "^_"
        }
      ],

      "@typescript-eslint/no-explicit-any": "warn",

      "@typescript-eslint/no-empty-object-type": "warn",

      "@typescript-eslint/no-floating-promises": "error",

      "@typescript-eslint/await-thenable": "error",

      "@typescript-eslint/no-misused-promises": "error",

      "curly": [
        "error",
        "all"
      ],

      "eqeqeq": [
        "error",
        "always"
      ],

      "no-console": [
        "warn",
        {
          "allow": [
            "warn",
            "error"
          ]
        }
      ],

      "no-var": "error",

      "prefer-const": "error",

      "no-duplicate-imports": "error"
    }
  }
);