export function setNativeValue(element: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  const proto =
    element instanceof HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
  if (descriptor?.set) {
    descriptor.set.call(element, value);
  } else {
    element.value = value;
  }
}

export function dispatchInputEvents(element: HTMLElement): void {
  const events = ['input', 'change', 'blur', 'keyup'];
  for (const type of events) {
    element.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
  }

  const inputEvent = new InputEvent('input', {
    bubbles: true,
    cancelable: true,
    inputType: 'insertText',
  });
  element.dispatchEvent(inputEvent);
}

export function fillInput(element: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  element.focus();
  setNativeValue(element, value);
  dispatchInputEvents(element);
}

export function fillSelect(element: HTMLSelectElement, value: string): void {
  const options = Array.from(element.options);
  let matched = options.find((o) => o.value === value || o.text.trim() === value);

  if (!matched) {
    matched = options.find(
      (o) =>
        o.value.toLowerCase().includes(value.toLowerCase()) ||
        o.text.toLowerCase().includes(value.toLowerCase())
    );
  }

  if (matched) {
    element.value = matched.value;
    element.selectedIndex = matched.index;
    dispatchInputEvents(element);
  }
}

export function checkCheckbox(element: HTMLInputElement, checked = true): void {
  element.checked = checked;
  dispatchInputEvents(element);
  element.dispatchEvent(new Event('click', { bubbles: true }));
}

export function selectRadio(element: HTMLInputElement): void {
  element.checked = true;
  dispatchInputEvents(element);
  element.dispatchEvent(new Event('click', { bubbles: true }));
}

export function clearInput(element: HTMLInputElement | HTMLTextAreaElement): void {
  setNativeValue(element, '');
  dispatchInputEvents(element);
}

export function clearSelect(element: HTMLSelectElement): void {
  if (element.options.length > 0) {
    element.selectedIndex = 0;
    dispatchInputEvents(element);
  }
}
