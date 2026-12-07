import {includeIgnoreFile} from '@eslint/compat'
import oclif from 'eslint-config-oclif'
import prettier from 'eslint-config-prettier'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const gitignorePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '.gitignore')

export default [
  includeIgnoreFile(gitignorePath),
  // docs/ はドキュメントサイト（VitePress）で、依存関係を docs/package.json に分けている。
  // ルートの npm install では vitepress が入らず import を解決できないため、CLI の lint の対象から外す
  {ignores: ['docs/']},
  ...oclif,
  prettier,
  {
    // テストは実装ファイルの兄弟（src/**/*.test.ts）にコロケーションしている。
    // chaiスタイルのアサーション（.to.be.true 等）と1ファイル複数describeを許可する
    files: ['src/**/*.test.ts', 'e2e/**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
      'mocha/max-top-level-suites': 'off',
      // vitestのフック/スイートをmochaプラグインが誤検知するため
      'mocha/no-top-level-hooks': 'off',
    },
  },
]
