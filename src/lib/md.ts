import { marked } from 'marked';

/** Render editor-written Markdown (from the CMS) to HTML. */
export const md = (text?: string) => (text ? (marked.parse(text, { async: false }) as string) : '');
/** Inline Markdown only (no wrapping <p>). */
export const mdInline = (text?: string) => (text ? (marked.parseInline(text, { async: false }) as string) : '');
