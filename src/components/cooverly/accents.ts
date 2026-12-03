/**
 * Brand accent cycle. Repeated lists (phases, cards, rows) walk this list so they
 * alternate between the two logo colours: ink and mint.
 *
 * light* are safe on white paper; dark* are safe on the ink sections. Bright mint
 * is never used for small text on white: the deeper teal stands in for it there.
 */
export type Accent = {
  text: string;
  hover: string;
  chip: string;
  border: string;
  bar: string;
  dot: string;
};

const mintOnLight: Accent = {
  text: "text-sky-deep",
  hover: "hover:text-sky-deep",
  chip: "bg-sky/25 text-foreground",
  border: "border-sky-deep/40",
  bar: "bg-sky",
  dot: "bg-sky",
};
const inkOnLight: Accent = {
  text: "text-foreground",
  hover: "hover:text-sky-deep",
  chip: "bg-foreground text-background",
  border: "border-foreground/25",
  bar: "bg-foreground",
  dot: "bg-foreground",
};

export const lightAccents: Accent[] = [mintOnLight, inkOnLight, mintOnLight, inkOnLight];

const mintOnDark: Accent = {
  text: "text-sky",
  hover: "hover:text-sky",
  chip: "bg-sky/15 text-sky",
  border: "border-sky/40",
  bar: "bg-sky",
  dot: "bg-sky",
};
const paperOnDark: Accent = {
  text: "text-navy-foreground",
  hover: "hover:text-sky",
  chip: "bg-navy-foreground/10 text-navy-foreground",
  border: "border-navy-foreground/30",
  bar: "bg-navy-foreground/70",
  dot: "bg-navy-foreground/70",
};

export const darkAccents: Accent[] = [mintOnDark, paperOnDark, mintOnDark];

export const pick = <T,>(list: T[], i: number): T => list[i % list.length];
