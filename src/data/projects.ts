export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
}

const winterAi = 'https://github.com/bgarderes/winter-ai/tree/main';

export const currentProjects: Project[] = [
  {
    title: 'Ornithopter-1',
    description: 'A low-cost autonomous aircraft with a fixed 2 m wing, designed to map a field and drop a 100 g payload. The design covers aerodynamics, structure, printable CAD, a flight simulation and an ArduPilot setup. Predicted endurance is 101 minutes. Not built yet.',
    tags: ['Python', 'CAD', 'ArduPilot', 'Flight Simulation'],
    github: 'https://github.com/bgarderes/project-ornithopter',
    demo: 'aircraft/',
  },
  {
    title: 'Vibes2Power',
    description: 'A vehicle suspension test rig that turns vibration into electricity, for my ME 175B senior design group. Five magnets move through a coil that damps the ride and charges a supercapacitor bank. In simulation it cuts peak vibration transfer by 54%.',
    tags: ['SolidWorks', 'Python', 'MATLAB', 'CalculiX FEA'],
    github: 'https://github.com/bgarderes/vibes2power',
  },
  {
    title: 'Phone AI Assistant',
    description: 'A desktop voice assistant designed around the speaker, earpiece and keypad of an old Panasonic cordless phone. It runs on an ESP32-S3 with Home Assistant. In early design, with starter firmware and a wiring plan.',
    tags: ['ESP32-S3', 'ESPHome', 'Home Assistant', 'SolidWorks', '3D Printing'],
    github: 'https://github.com/bgarderes/phone-ai-assistant',
  },
  {
    title: 'Helios',
    description: 'A live map of Southern California that brings free public data into one view: flights, earthquakes, traffic cameras, road closures, wildfires, air quality and rain radar, with phone alerts for saved places. In progress.',
    tags: ['TypeScript', 'Node.js', 'MapLibre', 'Cloudflare Workers'],
    github: 'https://github.com/bgarderes/helios',
  },
  {
    title: 'Engine Agent',
    description: 'An AI agent that answers questions about a VW/Audi 1.8 engine with an 82 mm overbore. Claude picks the formula and Python does the math. Includes an interactive 3D model of the engine.',
    tags: ['Python', 'Claude API', 'AI Agents', 'Engines'],
    github: `${winterAi}/day03-engine-agent`,
    demo: 'engine/',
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
  },
  {
    title: 'Solar Autoclave for Off-Grid Surgical Sterilization',
    description: 'Researched solar-powered autoclaves as a way to reduce surgical site infections in off-grid areas of Africa. Co-authored a research paper and delivered a 12-minute group presentation with oral defense, as part of a 3-person research team.',
    tags: ['Research', 'Renewable Energy', 'Public Health', 'Presentations'],
  },
];
