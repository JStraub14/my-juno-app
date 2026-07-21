import { openPage } from "@nanostores/router";
import { Button, Heading } from "junokit";
import SampleLayout from "@/layouts/SampleLayout";
import { $router } from "@/router/router";

export default function NotFound() {
	return (
		<SampleLayout>
			<Heading variant="title" className="mb-4">
				Page Not Found
			</Heading>
			<Button variant="solid" color="info" onClick={() => openPage($router, "references", { index: 1 })}>
				See imported frame references
			</Button>
		</SampleLayout>
	);
}
