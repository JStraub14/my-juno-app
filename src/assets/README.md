# Assets

## `/src/assets` vs `/public`

- **`/src/assets`**: Assets imported in your code (e.g., `import myImage from './assets/myImage.svg'`). These get processed by Vite - bundled, optimized, and cache-busted with hashed filenames.

- **`/public`**: Assets referenced by absolute path (e.g., `<img src="/favicon.ico" />`). These are copied as-is to the build output without processing. Use for files that must keep their exact filename or aren't imported in code.

**Rule of thumb**: If you're importing it in TS/TSX, put it in `/src/assets`. If you're referencing it by path or need a fixed URL, put it in `/public`.
