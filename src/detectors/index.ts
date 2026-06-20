import type { DetectionResult, Aggressiveness } from '@/types';
import { collectFieldSignals } from '@/utils/dom';
import { detectFieldType } from './fieldDetector';

export function detectField(
  element: HTMLElement,
  aggressiveness: Aggressiveness = 'medium'
): DetectionResult {
  const signals = collectFieldSignals(element);
  const inputType = element instanceof HTMLInputElement ? element.type : undefined;
  const autocomplete = element.getAttribute('autocomplete');
  const isTextarea = element instanceof HTMLTextAreaElement;

  const result = detectFieldType(signals, inputType, autocomplete, isTextarea, aggressiveness);
  return {
    fieldType: result.fieldType,
    confidence: result.confidence,
    signals: result.signals,
  };
}
