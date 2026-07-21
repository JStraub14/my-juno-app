import type React from "react";
import FrameReferencesRoutes from "../juno-references";
import HomePage from "../pages/HomePage";
import type { RouteId } from "./router";

export const routes: Record<RouteId, React.ComponentType> = {
	home: HomePage,
	references: FrameReferencesRoutes,
};
