
export interface TimelineItem {
  date: string;
  content: string;
}

export interface GrowthTimeline {
  me: TimelineItem[];
  us: TimelineItem[];
  you: TimelineItem[];
}

export enum Scene {
  Intro = 'intro',
  Prologue = 'prologue',
  TheRain = 'the_rain',
  Growth = 'growth',
  Confirmation = 'confirmation',
  Summer = 'summer',
  Mountains = 'mountains',
  Letter = 'letter'
}
