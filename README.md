# Project ESLint Configuration Summary

This document provides a summary of the ESLint configuration used in this project, defined in `eslint.config.js`. It leverages ESLint's flat configuration system to ensure consistent code quality and style across JavaScript, JSX, TypeScript, and TSX files, especially within a React environment.

## Ignored Files and Directories

The following paths are ignored by ESLint, meaning files within these directories will not be linted:

- `**/dist/*`
- `**/bin/*`
- `**/.bin/*`
- `**/node_modules/*`
- `**/coverage/*`
- `**/public/*`
- `**/Library/*`
- `.trash/*`

## Core Configuration

The configuration starts with ESLint's recommended base rules for JavaScript.

## React and TypeScript Specific Configurations

For `.js`, `.jsx`, `.ts`, and `.tsx` files, the following configurations are applied:

### Settings

- **React Version Detection**: ESLint is configured to automatically detect the React version, ensuring compatibility with React-specific rules.

### Plugins

The following plugins are enabled to provide comprehensive linting for React and TypeScript:

- `eslint-plugin-react`: For general React best practices and syntax.
- `eslint-plugin-react-hooks`: For enforcing rules of Hooks.
- `eslint-plugin-react-refresh`: To ensure Fast Refresh works correctly in development.
- `@typescript-eslint/eslint-plugin`: For TypeScript-specific linting.

### Rules

- **React Recommended Rules**: Includes all recommended rules from `eslint-plugin-react` and `eslint-plugin-react-hooks`.
- **JSX Runtime Rules**: Integrates rules specific to the new JSX transform.
- **`react-refresh/only-export-components`**: Warns if components are not exported, with `allowConstantExport: true` to permit constant exports.
- **`react/prop-types`**: This rule is explicitly turned `off`, indicating that PropTypes are not enforced, likely in favor of TypeScript or another validation method.
- **TypeScript ESLint Recommended Rules**: For `.ts` and `.tsx` files, all recommended rules from `@typescript-eslint/eslint-plugin` are applied.

### Language Options

- **ECMAScript Version**: Set to `2020` for all linted files.
- **Globals**: `browser` globals are enabled, providing access to browser-specific global variables.
- **Parser Options**:
    - `ecmaFeatures.jsx`: `true` to enable JSX parsing.
    - `sourceType`: `module` to indicate that files are ECMAScript modules.
- **TypeScript Parser**: For `.ts` and `.tsx` files, `@typescript-eslint/parser` is used to correctly parse TypeScript syntax.