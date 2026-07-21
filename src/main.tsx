import "./index.css";
import { useStore } from "@nanostores/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import NotFound from "./pages/NotFound.tsx";
import { $router } from "./router/router";
import { routes } from "./router/routes";

function App() {
	const page = useStore($router);
	const routeId = page?.route;
	const Component = routeId ? routes[routeId] : null;
	return Component ? <Component /> : <NotFound />;
}

createRoot(document.getElementById("root") as HTMLElement).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
