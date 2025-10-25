import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierPlugin from 'eslint-plugin-prettier';

export default [
    {
        ignores: ['node_modules/**', 'dist/**'],

        files: ['**/*.js', '**/*.jsx'],

        languageOptions: {
            globals: {
                window: 'readonly',
                document: 'readonly',
                navigator:'readonly',
                describe: 'readonly',
                test: 'readonly',
                expect: 'readonly',
            },
        
            ecmaVersion: 2021,
            sourceType: 'module',
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },

        plugins: {
            react: reactPlugin,
            'react-hooks': reactHooksPlugin,
        },
        rules: {
            'react/prop-types': 'off',
            // 'no-unused-vars': 'error',
            'react/react-in-jsx-scope': 'off',
            'prefer-const': [
                'error',
                {
                    destructuring: 'any',
                },
            ],
            'no-console': 'off',
            'default-case': 'warn',
            eqeqeq: 'error',
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': [
                'warn',
                {
                    additionalHooks: '(useFetch)',
                },
            ],
        },

        settings: {
            react: {
                version: 'detect',
            },
        },
    },
];
