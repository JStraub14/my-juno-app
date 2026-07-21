import { useStore } from "@nanostores/react";
import { type ConfigFromRouter, createRouter, redirectPage } from "@nanostores/router";
import { Pagination } from "junokit";
import type React from "react";

import Frame1 from "./Frame1";
import Frame2 from "./Frame2";
import Frame3 from "./Frame3";
import Frame4 from "./Frame4";
import Frame5 from "./Frame5";
import Frame6 from "./Frame6";
import Frame7 from "./Frame7";

const $router = createRouter({
	one: "/juno/1",
	two: "/juno/2",
	three: "/juno/3",
	four: "/juno/4",
	five: "/juno/5",
	six: "/juno/6",
	seven: "/juno/7",
});

type RouteId = keyof ConfigFromRouter<typeof $router>;

const routes: Record<RouteId, React.ComponentType> = {
	one: Frame1,
	two: Frame2,
	three: Frame3,
	four: Frame4,
	five: Frame5,
	six: Frame6,
	seven: Frame7,
};

const routeOrder: RouteId[] = ["one", "two", "three", "four", "five", "six", "seven"];

export default function FrameReferencesRoutes() {
	const page = useStore($router);
	const routeId = page?.route;
	const Component = routeId ? routes[routeId] : null;

	if (!Component) {
		redirectPage($router, "one");
		return null;
	}

	const currentPage = routeOrder.indexOf(routeId as RouteId) + 1;

	const handlePageChange = (pageNumber: number) => {
		const targetRoute = routeOrder[pageNumber - 1];
		if (targetRoute) {
			redirectPage($router, targetRoute);
		}
	};

	return (
		<>
			<Component />
			<div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5 px-5 py-2.5 z-1000 bg-white rounded">
				<Pagination size="small" type="standard" totalPages={7} currentPage={currentPage} onChange={handlePageChange} />
			</div>
		</>
	);
}
