import { projects } from "@/lib/projects";
import SearchBox from "./search-box";

export const metadata = {
  title: "Projects | My Site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <SearchBox projects={projects} />
    </main>
  );
}