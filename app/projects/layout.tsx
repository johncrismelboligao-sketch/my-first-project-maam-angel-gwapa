import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<h1 style={{ fontSize: "0.875rem", fontWeight: 600 }}>Projects</h1>
			{children}
		</>
	);
}
