
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
    const [search, setSearch] = useState("");

    const filteredProjects = projects.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mt-4 w-full max-w-md rounded border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-500"
            />

            <ul className="mt-4 space-y-2">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((p) => (
                        <li key={p.slug}>
                            <Link
                                href={`/projects/${p.slug}`}
                                className="underline hover:text-blue-500"
                            >
                                {p.name}
                            </Link>
                        </li>
                    ))
                ) : (
                    <li>No projects found.</li>
                )}
            </ul>
        </div>
    );
}