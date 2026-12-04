export type Project = {
    slug: string;
    name: string;
    description: string;
};

export const projects: Project[] = [
    {slug : "portfolio", name: "Portfolio Site", description: "A personal site built with Next.js"},
    {slug : "todo-app", name: "Todo App", description: "A simple task list"},
    {slug : "weather-app", name: "Weather App", description: "show the weather of the city"},
];

export function getProject(slug: string){
    return projects.find((project) => project.slug === slug);
}