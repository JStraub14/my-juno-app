import { Heading, Text } from "junokit";
import { useCurrentBreakpoint, useResponsive } from "@/hooks/matchMedia.ts";

export default function Frame() {
	const v = useResponsive({ default: "d", sm: "s", md: "n", lg: "l" });
	const cb = useCurrentBreakpoint();
	return (
		<div className="flex flex-col items-center justify-center min-h-screen p-8">
			<Heading>Frame placeholder 1</Heading>
			<Text>Insert here JSX markup from your JUNO frame.</Text>
			<Text> ..[{v}]..</Text>
			<Text> ..[{cb}]..</Text>
		</div>
	);
}
