/**
 * Utility functions to format and structure ChatGPT responses
 * Handles markdown parsing, source citation extraction, and answer formatting
 */

export interface FormattedAnswer {
  content: string;
  sources: string[];
  hasMarkdown: boolean;
}

/**
 * Extract source citations from answer text
 * Looks for patterns like "Source: Document Name" or "Sources: Doc1, Doc2"
 */
export function extractSources(answer: string): string[] {
  const sources: string[] = [];
  
  // Pattern 1: "Source: Document Name" or "Sources: Doc1, Doc2"
  const sourcePattern = /(?:Source|Sources):\s*([^\n]+)/gi;
  let match;
  
  while ((match = sourcePattern.exec(answer)) !== null) {
    const sourceText = match[1].trim();
    // Split by comma if multiple sources
    const sourceList = sourceText.split(',').map(s => s.trim());
    sources.push(...sourceList);
  }
  
  // Pattern 2: Look for document names in the format "--- Document: Name ---"
  const docPattern = /---\s*Document:\s*([^---]+)---/gi;
  const docMatches = [...answer.matchAll(docPattern)];
  docMatches.forEach(match => {
    const docName = match[1].trim();
    if (docName && !sources.includes(docName)) {
      sources.push(docName);
    }
  });
  
  return sources;
}

/**
 * Remove source citations from answer text (to display separately)
 */
export function removeSourcesFromAnswer(answer: string): string {
  // Remove "Source:" or "Sources:" lines
  let cleaned = answer.replace(/(?:Source|Sources):\s*[^\n]+/gi, '').trim();
  
  // Remove trailing newlines
  cleaned = cleaned.replace(/\n+$/, '');
  
  return cleaned;
}

/**
 * Format answer with markdown support
 * Returns the answer with sources extracted
 */
export function formatAnswer(answer: string): FormattedAnswer {
  const sources = extractSources(answer);
  const content = removeSourcesFromAnswer(answer);
  
  // Check if answer contains markdown
  const hasMarkdown = /[*_`#\[\]]/.test(content);
  
  return {
    content,
    sources,
    hasMarkdown
  };
}

/**
 * Format sources for display
 */
export function formatSourcesForDisplay(sources: string[]): string {
  if (sources.length === 0) {
    return '';
  }
  
  if (sources.length === 1) {
    return `Source: ${sources[0]}`;
  }
  
  return `Sources: ${sources.join(', ')}`;
}

