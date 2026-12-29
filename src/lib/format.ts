import type { Colour } from "./types";

export const colourLabel: Record<Colour, string> = {
  clear: "Clear",
  white: "White",
  green: "Green",
  red: "Red",
  pink: "Pink",
  blue: "Blue",
  purple: "Purple",
};

export const COLOURS = Object.keys(colourLabel) as Colour[];

export const sortLabel = {
  featured: "Featured",
  name: "Name: A to Z",
  code: "Code",
} as const;

export type Sort = keyof typeof sortLabel;
export const SORTS = Object.keys(sortLabel) as Sort[];
