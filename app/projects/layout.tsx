import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<header className="px-4 py-2">
				<h1 className="text-sm font-medium">Bonus Points</h1>
			</header>
			{children}
		</>
	);
}
