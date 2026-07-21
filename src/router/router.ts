import { type ConfigFromRouter, createRouter } from "@nanostores/router";

export const $router = createRouter({
	home: "/",
	references: "/juno/:index",
});

export type RouteId = keyof ConfigFromRouter<typeof $router>;
