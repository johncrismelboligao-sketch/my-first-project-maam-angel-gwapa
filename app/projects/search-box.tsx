"use client";

import { useState } from "react";
import Link from "next/link";

type Project = {
  slug: string;
  name: string;
  description: string;
};

export default function SearchBox({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        className="mt-4 w-full max-w-sm rounded border px-3 py-2"
      />

      {filtered.length === 0 ? (
        <p className="mt-4">No projects found.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {filtered.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="underline">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}