import type { Identity, Settings } from '@/types';
import { detectField } from '@/detectors';
import { getValueForField } from '@/generators/fieldValue';
import { getFillableFields } from '@/utils/traversal';
import { shouldSkipOption, normalizeText } from '@/utils/dom';
import {
  fillInput,
  fillSelect,
  checkCheckbox,
  selectRadio,
  clearInput,
  clearSelect,
} from '@/utils/events';
import { pick, randomInt } from '@/utils/random';

export function fillForm(identity: Identity, settings: Settings): number {
  const fields = getFillableFields();
  let filled = 0;

  for (const field of fields) {
    try {
      if (fillField(field, identity, settings)) filled++;
    } catch {
      // skip problematic fields
    }
  }

  return filled;
}

export function clearForm(): number {
  const fields = getFillableFields();
  let cleared = 0;

  for (const field of fields) {
    try {
      if (field instanceof HTMLInputElement) {
        if (field.type === 'checkbox' || field.type === 'radio') {
          if (field.checked) {
            field.checked = false;
            field.dispatchEvent(new Event('change', { bubbles: true }));
            cleared++;
          }
        } else {
          clearInput(field);
          cleared++;
        }
      } else if (field instanceof HTMLTextAreaElement) {
        clearInput(field);
        cleared++;
      } else if (field instanceof HTMLSelectElement) {
        clearSelect(field);
        cleared++;
      }
    } catch {
      // skip
    }
  }

  return cleared;
}

function fillField(field: HTMLElement, identity: Identity, settings: Settings): boolean {
  if (field instanceof HTMLInputElement) {
    if (field.type === 'checkbox') {
      if (!settings.autoAcceptCheckboxes) return false;
      if (shouldAutoCheck(field)) {
        checkCheckbox(field, true);
        return true;
      }
      return false;
    }

    if (field.type === 'radio') {
      return fillRadio(field, identity, settings);
    }

    const detection = detectField(field, settings.aggressiveness);
    const value = getValueForField(detection.fieldType, identity, field);
    if (!value) return false;
    fillInput(field, value);
    return true;
  }

  if (field instanceof HTMLSelectElement) {
    return fillSelectField(field, identity, settings);
  }

  if (field instanceof HTMLTextAreaElement) {
    const detection = detectField(field, settings.aggressiveness);
    const value = getValueForField(detection.fieldType, identity, field);
    fillInput(field, value);
    return true;
  }

  return false;
}

function fillSelectField(select: HTMLSelectElement, identity: Identity, settings: Settings): boolean {
  if (!settings.autoSelectDropdowns) return false;

  const detection = detectField(select, settings.aggressiveness);
  const targetValue = getValueForField(detection.fieldType, identity, select);

  const validOptions = Array.from(select.options).filter((o) => !shouldSkipOption(o.text));

  if (validOptions.length === 0) return false;

  if (detection.fieldType === 'country') {
    const match = validOptions.find(
      (o) =>
        normalizeText(o.text).includes(normalizeText(identity.address.country)) ||
        normalizeText(o.value).includes(normalizeText(identity.address.country))
    );
    if (match) {
      fillSelect(select, match.value);
      return true;
    }
  }

  if (detection.fieldType === 'state') {
    const match = validOptions.find(
      (o) =>
        normalizeText(o.text).includes(normalizeText(identity.address.state)) ||
        normalizeText(o.value).includes(normalizeText(identity.address.state))
    );
    if (match) {
      fillSelect(select, match.value);
      return true;
    }
  }

  if (detection.fieldType === 'gender') {
    const genderOptions = validOptions.filter((o) =>
      /\b(male|female|other|non-binary|prefer not)\b/i.test(o.text)
    );
    if (genderOptions.length > 0) {
      const chosen = pick(genderOptions);
      fillSelect(select, chosen.value);
      return true;
    }
  }

  const valueMatch = validOptions.find(
    (o) =>
      normalizeText(o.text).includes(normalizeText(targetValue)) ||
      normalizeText(o.value).includes(normalizeText(targetValue))
  );
  if (valueMatch) {
    fillSelect(select, valueMatch.value);
    return true;
  }

  const meaningful = validOptions.filter((o) => o.value && o.value !== '0' && o.value !== '-1');
  const chosen = meaningful.length > 0 ? pick(meaningful) : validOptions[randomInt(0, validOptions.length - 1)];
  fillSelect(select, chosen.value);
  return true;
}

function fillRadio(radio: HTMLInputElement, _identity: Identity, settings: Settings): boolean {
  const name = radio.name;
  if (!name) return false;

  const group = document.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${CSS.escape(name)}"]`);
  const options = Array.from(group).filter((r) => !r.disabled);

  if (options.length === 0) return false;

  const detection = detectField(radio, settings.aggressiveness);

  if (detection.fieldType === 'gender') {
    const male = options.find((r) => /\bmale\b/i.test(getRadioLabel(r)) && !/\bfemale\b/i.test(getRadioLabel(r)));
    const female = options.find((r) => /\bfemale\b/i.test(getRadioLabel(r)));
    const chosen = pick([male, female].filter(Boolean) as HTMLInputElement[]) || options[0];
    selectRadio(chosen);
    return true;
  }

  if (detection.fieldType === 'yesNo') {
    const yes = options.find((r) => /\b(yes|true|accept|agree)\b/i.test(getRadioLabel(r)));
    if (yes) {
      selectRadio(yes);
      return true;
    }
  }

  const chosen = options[randomInt(0, options.length - 1)];
  selectRadio(chosen);
  return true;
}

function getRadioLabel(radio: HTMLInputElement): string {
  const id = radio.id;
  if (id) {
    const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
    if (label) return label.textContent ?? '';
  }
  const parent = radio.closest('label');
  return parent?.textContent ?? radio.value;
}

function shouldAutoCheck(checkbox: HTMLInputElement): boolean {
  const signals = [
    checkbox.id,
    checkbox.name,
    checkbox.getAttribute('aria-label'),
    getCheckboxLabel(checkbox),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return /\b(terms|accept|agree|consent|newsletter|marketing|subscribe|privacy|policy|remember)\b/.test(signals);
}

function getCheckboxLabel(checkbox: HTMLInputElement): string {
  const id = checkbox.id;
  if (id) {
    const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
    if (label) return label.textContent ?? '';
  }
  const parent = checkbox.closest('label');
  return parent?.textContent ?? '';
}
