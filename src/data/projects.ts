export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

const winterAi = 'https://github.com/bgarderes/winter-ai/tree/main';

export const currentProjects: Project[] = [
  {
    title: 'Helios',
    description: 'A private live map of Southern California that brings free public data into one view: flights, earthquakes, traffic cameras, road closures, wildfires, air quality and rain radar, with phone alerts for saved places. In progress.',
    tags: ['TypeScript', 'Node.js', 'MapLibre', 'Cloudflare Workers'],
    featured: true,
  },
  {
    title: 'Engine Agent',
    description: 'An AI agent that answers questions about a VW/Audi 1.8 engine with an 82 mm overbore. Claude picks the formula and Python does the math. Includes an interactive 3D model of the engine.',
    tags: ['Python', 'Claude API', 'AI Agents', 'Engines'],
    github: `${winterAi}/day03-engine-agent`,
    featured: true,
  },
  {
    title: 'Training Log Parser',
    description: 'Turns messy running notes into validated data, summarizes weekly mileage, and fills in a Google Sheets training log from Garmin.',
    tags: ['Python', 'Claude API', 'Garmin', 'Google Sheets'],
    github: `${winterAi}/day02-training-log-parser`,
  },
  {
    title: 'Model Shootout',
    description: 'Asks three Claude models the same internal combustion engine questions, then compares their answers, speed and cost.',
    tags: ['Python', 'Claude API'],
    github: `${winterAi}/day01-model-shootout`,
  },
  {
    title: 'Speed Engineering',
    description: 'An engineering club I founded at UC Riverside.',
    tags: ['Leadership', 'Engineering'],
  },
];

export const earlierProjects: Project[] = [
  {
    title: 'Waterless Solar Panel Cleaning Robot',
    description: 'Designed and built a solar panel cleaning robot that operates without water, intended for use in drought-prone areas. Presented the robot and findings at the Ventura County Science Fair, winning Best Engineering Project and a $500 scholarship from Cal-NRG.',
    tags: ['Mechanical Design', 'SolidWorks', 'Renewable Energy', 'Team Leadership'],
    featured: true,
  },
  {
    title: 'Solar Autoclave for Off-Grid Surgical Sterilization',
    description: 'Researched solar-powered autoclaves as a way to reduce surgical site infections in off-grid areas of Africa. Co-authored a research paper and delivered a 12-minute group presentation with oral defense, as part of a 3-person research team.',
    tags: ['Research', 'Renewable Energy', 'Public Health', 'Presentations'],
  },
];

export const featuredProjects = [...currentProjects, ...earlierProjects].filter(p => p.featured);
