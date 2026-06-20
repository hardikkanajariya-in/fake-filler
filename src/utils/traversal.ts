import { isFillableInput, isFillableSelect, isFillableTextarea, isVisible, isSearchField } from './dom';

const FILLABLE_SELECTOR =
  'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):not([type="search"]), select, textarea';

export function queryAllElements(root: Document | ShadowRoot | Element): Element[] {
  const results: Element[] = [];

  try {
    results.push(...root.querySelectorAll(FILLABLE_SELECTOR));
  } catch {
    // invalid selector in some contexts
  }

  const allElements = root.querySelectorAll('*');
  for (const el of allElements) {
    if (el.shadowRoot) {
      results.push(...queryAllElements(el.shadowRoot));
    }
  }

  return results;
}

export function queryAllInDocument(doc: Document): Element[] {
  const results = queryAllElements(doc);

  const iframes = doc.querySelectorAll('iframe');
  for (const iframe of iframes) {
    try {
      const iframeDoc = iframe.contentDocument;
      if (iframeDoc) {
        results.push(...queryAllInDocument(iframeDoc));
      }
    } catch {
      // cross-origin iframe
    }
  }

  return results;
}

export function getFillableFields(doc: Document = document): HTMLElement[] {
  const elements = queryAllInDocument(doc);
  const seen = new Set<Element>();
  const fields: HTMLElement[] = [];

  for (const el of elements) {
    if (seen.has(el)) continue;
    seen.add(el);

    if (!(el instanceof HTMLElement)) continue;
    if (!isVisible(el)) continue;
    if (isSearchField(el)) continue;

    if (isFillableInput(el) || isFillableSelect(el) || isFillableTextarea(el)) {
      fields.push(el);
    } else if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) {
      if (!el.disabled) fields.push(el);
    }
  }

  return fields;
}

export function findForms(doc: Document = document): HTMLFormElement[] {
  const forms: HTMLFormElement[] = [];
  forms.push(...Array.from(doc.querySelectorAll('form')));

  const iframes = doc.querySelectorAll('iframe');
  for (const iframe of iframes) {
    try {
      const iframeDoc = iframe.contentDocument;
      if (iframeDoc) forms.push(...findForms(iframeDoc));
    } catch {
      // cross-origin
    }
  }

  return forms;
}
