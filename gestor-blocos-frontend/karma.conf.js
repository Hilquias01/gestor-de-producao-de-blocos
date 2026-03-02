{
  "extends": "typescript/lib/typescript.json",
  "compilerOptions": {
    "baseUrl": "./",
    "outDir": "./out-tsc/karma",
    "inlineSourceMap": true,
    "inlineSources": true,
    "sourceMap": false
  },
  "include": [
    "**/*.spec.ts",
    "**/*.d.ts"
  ]
}
