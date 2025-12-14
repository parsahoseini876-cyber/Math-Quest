import { Badge } from "./types";

export const MOCK_TOPICS: Record<number, string[]> = {
  3: ["Multiplication Basics", "Intro to Division", "Perimeter & Area"],
  4: ["Fractions & Decimals", "Long Division", "Geometry: Angles"],
  5: ["Mixed Fractions", "Volume", "Coordinate Plane"],
  6: ["Ratios & Percentages", "Algebraic Expressions", "Statistics"],
};

export const MOCK_PHYSICS_TOPICS: Record<number, string[]> = {
  3: ["States of Matter", "Magnets & Compass", "Simple Weather"],
  4: ["Sound & Vibrations", "Light & Shadows", "Energy Forms"],
  5: ["Forces & Motion", "Simple Machines", "The Solar System"],
  6: ["Electricity Circuits", "Heat Transfer", "Newton's Laws"],
};

export const INITIAL_BADGES: Badge[] = [
  { id: '1', name: 'Math Whiz', icon: 'Calculator', description: 'Score 100% on a quiz', unlocked: false },
  { id: '2', name: 'Fast Thinker', icon: 'Zap', description: 'Complete a quiz in under 2 minutes', unlocked: false },
  { id: '3', name: 'Weekly Warrior', icon: 'Calendar', description: 'Complete 4 weeks in a row', unlocked: true },
  { id: '4', name: 'Einstein Award', icon: 'Atom', description: 'Ace a Physics quiz', unlocked: false },
];

export const MOCK_WEEKLY_STATS = [
  { week: 1, topic: "Number Sense", avgScore: 78, participationRate: 92 },
  { week: 2, topic: "Addition", avgScore: 85, participationRate: 95 },
  { week: 3, topic: "Subtraction", avgScore: 82, participationRate: 90 },
  { week: 4, topic: "Multiplication", avgScore: 74, participationRate: 88 },
];