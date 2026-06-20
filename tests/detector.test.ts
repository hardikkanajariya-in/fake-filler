import { describe, it, expect } from 'vitest';
import { detectFieldType } from '@/detectors/fieldDetector';

describe('fieldDetector', () => {
  it('detects first name from id', () => {
    const result = detectFieldType(['fname'], 'text', null, false, 'medium');
    expect(result.fieldType).toBe('firstName');
    expect(result.confidence).toBeGreaterThan(5);
  });

  it('detects email from placeholder', () => {
    const result = detectFieldType(['your email'], 'text', null, false, 'medium');
    expect(result.fieldType).toBe('email');
  });

  it('detects address from billing_address_1', () => {
    const result = detectFieldType(['billing address 1'], 'text', null, false, 'medium');
    expect(result.fieldType).toBe('addressLine1');
  });

  it('detects phone from autocomplete', () => {
    const result = detectFieldType(['contact'], 'text', 'tel', false, 'medium');
    expect(result.fieldType).toBe('phone');
  });

  it('detects password fields', () => {
    const result = detectFieldType([''], 'password', null, false, 'medium');
    expect(result.fieldType).toBe('password');
  });

  it('detects confirm password', () => {
    const result = detectFieldType(['confirm password'], 'password', null, false, 'medium');
    expect(result.fieldType).toBe('confirmPassword');
  });

  it('detects GST for India tax fields', () => {
    const result = detectFieldType(['gstin number'], 'text', null, false, 'medium');
    expect(result.fieldType).toBe('gst');
  });

  it('defaults textarea to textarea type', () => {
    const result = detectFieldType(['random field'], 'text', null, true, 'medium');
    expect(result.fieldType).toBe('textarea');
  });

  it('respects low aggressiveness threshold', () => {
    const result = detectFieldType(['misc'], 'text', null, false, 'low');
    expect(result.fieldType).toBe('unknown');
  });
});
