import { marked } from 'marked';

export function markdownInline(value: string): string {
  return marked.parseInline(value) as string;
}

export function markdownToHtml(value: string): string {
  return marked.parse(value) as string;
}
