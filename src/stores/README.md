# Stores

State management using [nanostores](https://github.com/nanostores/nanostores).

## Guidelines

- Centralize app-wide state here
- Use nanostores atoms, maps, and computed stores
- Prefix store names with `$` (convention)
- Keep store logic separate from components
- Export typed stores and actions
- Components subscribe with `useStore($storeName)`
