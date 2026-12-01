export interface TitleParts {
  before: string;
  accent: string;
  after: string;
}

export function titleParts(title: string, accent?: string): TitleParts {
  if (!accent) return { before: title, accent: '', after: '' };

  const index = title.indexOf(accent);
  if (index < 0) return { before: title, accent: '', after: '' };

  return {
    before: title.slice(0, index),
    accent,
    after: title.slice(index + accent.length),
  };
}
