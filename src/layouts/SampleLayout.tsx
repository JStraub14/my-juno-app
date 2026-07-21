import type { ReactNode } from "react";

export default function SampleLayout({ children }: { children: ReactNode }) {
	return <div className="flex flex-col items-center justify-center min-h-screen p-8">{children}</div>;
}
