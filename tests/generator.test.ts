import { describe, it, expect, beforeEach } from 'vitest';
import { setSeed } from '@/utils/random';
import { createIdentity } from '@/generators/identity';
import { generatePhone, generateGST, generatePAN, generateEmail } from '@/generators/data';
import { DEFAULT_SETTINGS } from '@/types';

describe('generators', () => {
  beforeEach(() => {
    setSeed(12345);
  });

  it('creates consistent identity with same seed', () => {
    const a = createIdentity(DEFAULT_SETTINGS, 42);
    const b = createIdentity(DEFAULT_SETTINGS, 42);
    expect(a.firstName).toBe(b.firstName);
    expect(a.email).toBe(b.email);
  });

  it('generates related email from name', () => {
    const email = generateEmail('John', 'Smith', 'example.com');
    expect(email).toMatch(/john\.smith@example\.com/);
  });

  it('generates Indian phone format', () => {
    const phone = generatePhone('india');
    expect(phone).toMatch(/^\+91 \d{10}$/);
  });

  it('generates USA phone format', () => {
    const phone = generatePhone('usa');
    expect(phone).toMatch(/^\+1 \d{3} \d{3} \d{4}$/);
  });

  it('generates valid GST format', () => {
    const gst = generateGST();
    expect(gst).toMatch(/^\d{2}[A-Z0-9]{10}\dZ[A-Z0-9]$/);
  });

  it('generates valid PAN format', () => {
    const pan = generatePAN();
    expect(pan).toMatch(/^[A-Z]{5}\d{4}[A-Z]$/);
  });

  it('identity has all required fields', () => {
    const identity = createIdentity({ ...DEFAULT_SETTINGS, countryMode: 'india' });
    expect(identity.firstName).toBeTruthy();
    expect(identity.lastName).toBeTruthy();
    expect(identity.email).toContain('@');
    expect(identity.address.city).toBeTruthy();
    expect(identity.password).toBe(DEFAULT_SETTINGS.defaultPassword);
  });

  it('uses configured email provider', () => {
    const identity = createIdentity({
      ...DEFAULT_SETTINGS,
      tempEmailProvider: 'yopmail.com',
    });
    expect(identity.email).toContain('@yopmail.com');
  });
});
