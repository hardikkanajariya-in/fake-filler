const SKIP_OPTION_PATTERNS = [
  /^select\.{0,3}$/i,
  /^choose\.{0,3}$/i,
  /^please\s*select/i,
  /^--\s*select/i,
  /^select\s+one/i,
  /^select\s+an?\s+option/i,
  /^none$/i,
  /^n\/a$/i,
  /^\s*$/,
];

export function shouldSkipOption(text: string): boolean {
  const trimmed = text.trim();
  return SKIP_OPTION_PATTERNS.some((p) => p.test(trimmed));
}

export function normalizeText(text: string): string {
  return text
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[_\-\[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getAssociatedLabel(element: HTMLElement): string {
  const id = element.getAttribute('id');
  if (id) {
    const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
    if (label) return label.textContent?.trim() ?? '';
  }

  const parentLabel = element.closest('label');
  if (parentLabel) {
    const clone = parentLabel.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('input, select, textarea').forEach((el) => el.remove());
    return clone.textContent?.trim() ?? '';
  }

  const ariaLabel = element.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;

  const ariaLabelledBy = element.getAttribute('aria-labelledby');
  if (ariaLabelledBy) {
    const parts = ariaLabelledBy.split(/\s+/).map((lid) => {
      const el = document.getElementById(lid);
      return el?.textContent?.trim() ?? '';
    });
    return parts.filter(Boolean).join(' ');
  }

  return '';
}

export function getNearbyText(element: HTMLElement, maxDepth = 3): string {
  const texts: string[] = [];

  let sibling = element.previousElementSibling;
  while (sibling && texts.length < 2) {
    const t = sibling.textContent?.trim();
    if (t && t.length < 100) texts.push(t);
    sibling = sibling.previousElementSibling;
  }

  let parent = element.parentElement;
  let depth = 0;
  while (parent && depth < maxDepth) {
    for (const child of parent.children) {
      if (child === element || child.contains(element)) continue;
      if (child.tagName === 'INPUT' || child.tagName === 'SELECT' || child.tagName === 'TEXTAREA') continue;
      const t = child.textContent?.trim();
      if (t && t.length > 0 && t.length < 80) texts.push(t);
    }
    parent = parent.parentElement;
    depth++;
  }

  return texts.join(' ');
}

export function collectFieldSignals(element: HTMLElement): string[] {
  const signals: string[] = [];
  const attrs = ['id', 'name', 'class', 'placeholder', 'autocomplete', 'type', 'data-testid', 'data-field'];

  for (const attr of attrs) {
    const val = element.getAttribute(attr);
    if (val) signals.push(val);
  }

  const label = getAssociatedLabel(element);
  if (label) signals.push(label);

  const nearby = getNearbyText(element);
  if (nearby) signals.push(nearby);

  return signals.map(normalizeText);
}

export function isVisible(element: HTMLElement): boolean {
  if (!(element instanceof HTMLElement)) return false;
  const style = window.getComputedStyle(element);
  if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

export function isSearchField(element: HTMLElement): boolean {
  if (element instanceof HTMLInputElement) {
    const type = (element.type || 'text').toLowerCase();
    if (type === 'search') return true;
    if (element.getAttribute('role') === 'searchbox') return true;
  }

  const placeholder = (element.getAttribute('placeholder') ?? '').toLowerCase();
  if (/\bsearch\b/i.test(placeholder)) return true;

  const ariaLabel = (element.getAttribute('aria-label') ?? '').toLowerCase();
  if (/\bsearch\b/i.test(ariaLabel)) return true;

  const signals = collectFieldSignals(element);
  const combined = signals.join(' ');
  if (/\bsearch\b/.test(combined)) return true;

  const searchContainer = element.closest('[role="search"]');
  if (searchContainer && !element.closest('form')) return true;

  let node = element.parentElement;
  while (node) {
    const id = (node.id ?? '').toLowerCase();
    const cls = (typeof node.className === 'string' ? node.className : '').toLowerCase();
    const testId = (node.getAttribute('data-testid') ?? '').toLowerCase();
    if (id.includes('search') || cls.includes('search') || testId.includes('search')) {
      if (!element.closest('form')) return true;
      break;
    }
    node = node.parentElement;
  }

  return false;
}

export function isFillableInput(element: Element): element is HTMLInputElement {
  if (!(element instanceof HTMLInputElement)) return false;
  const type = (element.type || 'text').toLowerCase();
  const skipTypes = ['hidden', 'submit', 'button', 'reset', 'image', 'file', 'search'];
  if (skipTypes.includes(type) || element.disabled || element.readOnly) return false;
  if (isSearchField(element)) return false;
  return true;
}

export function isFillableSelect(element: Element): element is HTMLSelectElement {
  return element instanceof HTMLSelectElement && !element.disabled;
}

export function isFillableTextarea(element: Element): element is HTMLTextAreaElement {
  return element instanceof HTMLTextAreaElement && !element.disabled && !element.readOnly;
}
