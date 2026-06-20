import type { CountryMode } from '@/types';
import { pick, randomInt, digits, alphanumeric, slugify } from '@/utils/random';

const USA_FIRST = ['John', 'James', 'Robert', 'Michael', 'David', 'William', 'Emily', 'Sarah', 'Jessica', 'Ashley'];
const USA_LAST = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Taylor'];
const USA_CITIES = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'Austin'];
const USA_STATES = ['California', 'Texas', 'Florida', 'New York', 'Illinois', 'Pennsylvania', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'];
const USA_STREETS = ['Oak Street', 'Maple Avenue', 'Pine Road', 'Cedar Lane', 'Elm Drive', 'Main Street', 'Park Avenue', 'Washington Blvd'];

const INDIA_FIRST = ['Hardik', 'Rahul', 'Amit', 'Priya', 'Ananya', 'Vikram', 'Sneha', 'Arjun', 'Kavya', 'Rohan'];
const INDIA_LAST = ['Patel', 'Sharma', 'Singh', 'Kumar', 'Gupta', 'Reddy', 'Mehta', 'Shah', 'Joshi', 'Desai'];
const INDIA_CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Surat'];
const INDIA_STATES = ['Maharashtra', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'Rajasthan', 'Delhi', 'West Bengal', 'Telangana', 'Uttar Pradesh', 'Kerala'];
const INDIA_STREETS = ['MG Road', 'Ring Road', 'Station Road', 'Gandhi Nagar', 'Nehru Street', 'Park Street', 'Commercial Street'];

const GLOBAL_FIRST = [...USA_FIRST, ...INDIA_FIRST, 'Carlos', 'Yuki', 'Hans', 'Fatima', 'Olga'];
const GLOBAL_LAST = [...USA_LAST, ...INDIA_LAST, 'Mueller', 'Tanaka', 'Silva', 'Khan', 'Ivanov'];
const GLOBAL_CITIES = [...USA_CITIES, ...INDIA_CITIES, 'London', 'Berlin', 'Tokyo', 'Sydney', 'Toronto'];
const GLOBAL_STATES = [...USA_STATES, ...INDIA_STATES, 'Ontario', 'Bavaria', 'New South Wales'];
const GLOBAL_STREETS = [...USA_STREETS, ...INDIA_STREETS, 'High Street', 'King Road', 'Queen Avenue'];

const COMPANIES = [
  'Acme Technologies',
  'Nimbus Solutions',
  'Pixel Labs',
  'Vertex Systems',
  'Horizon Digital',
  'Summit Innovations',
  'BluePeak Analytics',
  'Nova Enterprises',
  'Catalyst Software',
  'Pinnacle Group',
];

const TITLES = ['Mr', 'Ms', 'Mrs', 'Dr', 'Prof'];

const TEXTAREA_SAMPLES = [
  'We are a forward-thinking company dedicated to delivering exceptional products and services. Our team combines innovation with expertise to solve complex challenges.',
  'Thank you for reaching out. I wanted to share some feedback regarding the recent update. Overall the experience has been positive, though there are a few areas that could be improved.',
  'I am writing to request support with an issue I encountered while using the platform. The problem occurs when attempting to complete the checkout process.',
  'Great product! The interface is intuitive and the performance is excellent. Would definitely recommend to colleagues and friends.',
  'Please find below my comments on the proposal. I believe the timeline is realistic and the budget allocation seems appropriate for the scope outlined.',
];

function getNames(mode: CountryMode) {
  switch (mode) {
    case 'india':
      return { first: INDIA_FIRST, last: INDIA_LAST };
    case 'usa':
      return { first: USA_FIRST, last: USA_LAST };
    default:
      return { first: GLOBAL_FIRST, last: GLOBAL_LAST };
  }
}

function getLocation(mode: CountryMode) {
  switch (mode) {
    case 'india':
      return { cities: INDIA_CITIES, states: INDIA_STATES, streets: INDIA_STREETS, country: 'India', zipLen: 6 };
    case 'usa':
      return { cities: USA_CITIES, states: USA_STATES, streets: USA_STREETS, country: 'United States', zipLen: 5 };
    default:
      return { cities: GLOBAL_CITIES, states: GLOBAL_STATES, streets: GLOBAL_STREETS, country: pick(['United States', 'India', 'United Kingdom', 'Canada']), zipLen: 5 };
  }
}

export function generatePhone(mode: CountryMode): string {
  if (mode === 'india') {
    const prefixes = ['98', '97', '96', '95', '94', '93', '91', '90', '89', '88'];
    return `+91 ${pick(prefixes)}${digits(8)}`;
  }
  if (mode === 'usa') {
    return `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${randomInt(1000, 9999)}`;
  }
  return pick([
    `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${randomInt(1000, 9999)}`,
    `+91 ${randomInt(90, 99)}${digits(8)}`,
    `+44 ${randomInt(7000, 7999)} ${randomInt(100000, 999999)}`,
  ]);
}

export function generateGST(): string {
  const stateCode = digits(2);
  const pan = alphanumeric(5).toUpperCase() + digits(4) + pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']);
  const entity = digits(1);
  const z = 'Z';
  const check = alphanumeric(1).toUpperCase();
  return `${stateCode}${pan}${entity}${z}${check}`;
}

export function generatePAN(): string {
  return `${pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'])}${pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'])}${pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'])}${pick(['P', 'C', 'H', 'F', 'A', 'T', 'B', 'L', 'J', 'G'])}${pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'])}${digits(4)}${pick(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'])}`;
}

export function generateVAT(): string {
  return `GB${digits(9)}`;
}

export function generateEIN(): string {
  return `${randomInt(10, 99)}-${randomInt(1000000, 9999999)}`;
}

export function generateIFSC(): string {
  const banks = ['HDFC', 'ICIC', 'SBIN', 'AXIS', 'KKBK', 'PUNB', 'UTIB', 'CBIN'];
  return `${pick(banks)}0${alphanumeric(6).toUpperCase()}`;
}

export function generateAccountNumber(): string {
  return digits(randomInt(9, 12));
}

export function generateRoutingNumber(): string {
  return digits(9);
}

export function generateDate(format?: string): string {
  const year = randomInt(1970, 2005);
  const month = randomInt(1, 12);
  const day = randomInt(1, 28);
  const mm = month.toString().padStart(2, '0');
  const dd = day.toString().padStart(2, '0');

  if (format === 'YYYY-MM-DD' || format === 'iso') return `${year}-${mm}-${dd}`;
  if (format === 'MM/DD/YYYY' || format === 'us') return `${mm}/${dd}/${year}`;
  return `${dd}/${mm}/${year}`;
}

export function detectDateFormat(element: HTMLElement): string {
  const placeholder = element.getAttribute('placeholder') ?? '';
  const pattern = element.getAttribute('pattern') ?? '';
  const combined = `${placeholder} ${pattern}`.toLowerCase();

  if (combined.includes('yyyy-mm-dd') || combined.includes('yyyy/mm/dd')) return 'YYYY-MM-DD';
  if (combined.includes('mm/dd') || combined.includes('mm-dd')) return 'MM/DD/YYYY';
  if (combined.includes('dd/mm') || combined.includes('dd-mm')) return 'DD/MM/YYYY';

  if (element instanceof HTMLInputElement && element.type === 'date') return 'YYYY-MM-DD';
  return 'DD/MM/YYYY';
}

export function generateEmail(firstName: string, lastName: string, provider: string): string {
  const local = `${slugify(firstName)}.${slugify(lastName)}`.replace(/\./g, '.');
  return `${local}@${provider}`;
}

export function generateUsername(firstName: string, lastName: string): string {
  return `${firstName.toLowerCase()}${lastName.toLowerCase()}${randomInt(1, 99)}`;
}

export function generateUrl(company: string): string {
  const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `https://${slug || 'example'}.com`;
}

export function generateSocialUrl(platform: string, username: string): string {
  const bases: Record<string, string> = {
    linkedin: 'https://linkedin.com/in/',
    github: 'https://github.com/',
    instagram: 'https://instagram.com/',
    twitter: 'https://x.com/',
  };
  return `${bases[platform] ?? 'https://example.com/'}${username}`;
}

export function generateTextarea(): string {
  return pick(TEXTAREA_SAMPLES);
}

export function generateStreetNumber(): string {
  return randomInt(1, 9999).toString();
}

export function generateNames(mode: CountryMode) {
  const names = getNames(mode);
  const firstName = pick(names.first);
  const lastName = pick(names.last);
  const middleName = pick(names.first);
  return { firstName, lastName, middleName, fullName: `${firstName} ${lastName}` };
}

export function generateAddress(mode: CountryMode) {
  const loc = getLocation(mode);
  const streetNum = generateStreetNumber();
  const streetName = pick(loc.streets);
  const street = `${streetNum} ${streetName}`;
  return {
    street,
    addressLine1: street,
    addressLine2: `Apt ${randomInt(1, 500)}`,
    city: pick(loc.cities),
    state: pick(loc.states),
    country: loc.country,
    zip: digits(loc.zipLen),
    postalCode: digits(loc.zipLen),
  };
}

export function generateCompany(): string {
  return pick(COMPANIES);
}

export function generateTitle(): string {
  return pick(TITLES);
}

export function generateNickname(firstName: string): string {
  return `${firstName.toLowerCase()}${randomInt(10, 99)}`;
}
