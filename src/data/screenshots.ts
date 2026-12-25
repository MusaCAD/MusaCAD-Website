/**
 * The pictures of the app and of sheets it plotted. Both come from the engine
 * repository (tools/screenshots): the app takes its own pictures of real drawings, and
 * the sheets are its PDF output. Regenerate the files with scripts/make-images.sh.
 */
export interface Picture {
  /** The same picture at growing widths, WebP. */
  sources: { src: string; width: number }[];
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Phones show a closer crop, so the drawing stays readable: which part of the picture to keep. */
  focus?: string;
}

const files = (name: string, widths: number[]) =>
  widths.map((width) => ({ src: `/screenshots/${name}-${width}.webp`, width }));

/** The whole window, 1280 x 800 at double resolution. */
const window_ = (name: string, focus: string, alt: string, caption: string): Picture => ({
  sources: files(name, [800, 1280, 2560]),
  width: 1280,
  height: 800,
  focus,
  alt,
  caption,
});

/** A plotted sheet, landscape. */
const sheet = (name: string, alt: string, caption: string): Picture => ({
  sources: files(name, [600, 1200, 1754]),
  width: 1754,
  height: 1240,
  alt,
  caption,
});

export const WINDOW = {
  overview: window_(
    'overview',
    'object-left',
    "The Musa CAD window: the ribbon, three drawings in tabs, the floor plan of a two-bedroom house with an outside wall selected, and the Properties palette showing the wall's layer",
    'A floor plan in Musa CAD, with a wall selected and its properties beside it.',
  ),
  mechanical: window_(
    'mechanical-detail',
    'object-center',
    'A bearing housing in Musa CAD: front view, hatched section A-A, dimensions with fits, position and runout tolerances, notes and a title block',
    'A bearing housing: section, fits, geometric tolerances and a title block.',
  ),
  section: window_(
    'hatch-section',
    'object-center',
    'The Hatch Editor tab open over a section of a cavity wall on its footing, with each material labelled',
    'A wall section, with the Hatch Editor open for the blockwork.',
  ),
  command: window_(
    'command-entry',
    'object-center',
    'REC typed at the cursor on a floor plan, with RECTANG and RECTANGLE offered below it',
    'Type a command anywhere. The matches appear at the cursor.',
  ),
  dynamic: window_(
    'dynamic-input',
    'object-right',
    'A wide polyline being drawn beside a house, with its length and a 45 degree angle at the cursor',
    'Length and angle at the cursor, with polar tracking holding 45°.',
  ),
};

const flange = (name: string, what: string) =>
  sheet(
    `sheet-${name}`,
    `The plotted sheet of plate flange ${name.toUpperCase()}: ${what}, section A-A, dimensions and a title block with the mass`,
    `${name.toUpperCase()}: ${what}`,
  );

export const SHEETS = {
  housing: sheet(
    'sheet-bearing-housing',
    'The bearing housing plotted in black on an A3 sheet, with front view, section A-A, tolerances, notes and title block',
    'The same drawing plotted to an A3 PDF.',
  ),
  flanges: [
    flange('fl-025', 'four 14 mm holes'),
    flange('fl-050', 'four 18 mm holes'),
    flange('fl-080', 'eight 18 mm holes on 160 mm'),
    flange('fl-100', 'eight 18 mm holes on 180 mm'),
  ],
};
