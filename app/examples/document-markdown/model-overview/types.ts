export type OverviewArticle = { id: string; title: string; body: string; overview?: ModelOverviewData };
export type OverviewLink = { text: string; href: string; external?: boolean };
export type SpecValue = { text: string; href?: string; code?: boolean; copy?: boolean };
export type SpecPanel = {
  title: string;
  rows: { label: SpecValue; values: SpecValue[] }[];
  footer?: OverviewLink;
};
export type ModelOverviewData = {
  hero: {
    title: string; badge: string; tagline: string; id: string; source: string; image: string; chat: string;
    links: OverviewLink[];
    metrics: { label: string; value: string; unit: string }[];
  };
  comparison: {
    title: string; headers: string[]; tips: { text: string }[];
    rows: { name: string; badge?: string; href?: string; values: string[] }[];
  };
  specs: { title: string; panels: SpecPanel[] };
  groups: { title: string; cards: (OverviewLink & { description: string; icon: string })[] }[];
};
