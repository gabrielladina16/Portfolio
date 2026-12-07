const allProjects = [
  {
    id: "adapenyu",
    number: "01",
    title: "AdaPenyu",
    status: "In progress", // Shows a chip on the cover; remove once the case study is complete.
    summary: "A sea turtle reidentification app connecting rangers and marine scientists through shared sighting records.",
    tags: ["Product Design", "UI/UX", "Research"],
    tone: "ocean",
  },
  {
    id: "typelab",
    number: "02",
    title: "TypeLab",
    summary: "A typography playground for building type systems and exploring them in real layouts.",
    tags: ["Product Design", "Typography", "UI/UX"],
    tone: "neutral",
  },
  {
    id: "higher-hopes",
    number: "03",
    title: "High Hopes",
    summary: "A 2D climbing game about a monkey escaping a forest fire.",
    tags: ["Illustration", "Game Art", "UI/UX"],
    tone: "brown",
  },
  {
    id: "bocil",
    number: "04",
    title: "Bocil",
    summary: "A macOS companion app for an interactive robot designed to make working alone feel less lonely.",
    tags: ["Product Design", "UI/UX", "IoT"],
    tone: "sky",
  },
  {
    id: "brewtime",
    number: "05",
    title: "BrewTime",
    summary: "A step-based coffee timer that guides brewers through every stage of their recipe.",
    tags: ["UI/UX", "Interaction Design", "iOS"],
    tone: "sage",
  },
  {
    id: "grab",
    number: "06",
    title: "Grab Works",
    summary: "A collection of visual designs for Grab Indonesia, spanning campaigns, merchandise, and branding.",
    tags: ["Visual Design", "Branding", "Marketing"],
    tone: "grab",
  },
  {
    id: "sustainopia",
    number: "07",
    title: "Sustainopia",
    summary: "An architectural project exploring how sustainable design can shape a more connected way of living.",
    tags: ["Architecture", "Urban Design", "2D Design", "3D Modelling"],
    tone: "moss",
  },
];

// Keep unfinished projects available for later without showing them publicly.
export const projects = allProjects.filter((project) => !project.archived);
