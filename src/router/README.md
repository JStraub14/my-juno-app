# Router

Client-side routing using [nanostores/router](https://github.com/nanostores/router).

## Structure

- `router.ts` - Router store (`$router`) and route type definitions
- `routes.ts` - Route-to-component mapping

## Guidelines

- Define all routes in `router.ts` using `createRouter()`
- Map routes to page components in `routes.ts`
- Use `openPage($router, 'routeId', params)` for navigation
- Use `redirectPage($router, 'routeId', params)` for redirects (no history entry)

## Note on Circular Dependencies

Keep `router.ts` and `routes.ts` separate to avoid circular imports. Page components may import from `router.ts`, so `routes.ts` (which imports pages) must be a separate file.
