import type { FieldType, Identity } from '@/types';
import { generateTextarea, detectDateFormat } from './data';

export function getValueForField(
  fieldType: FieldType,
  identity: Identity,
  element?: HTMLElement
): string {
  switch (fieldType) {
    case 'firstName':
      return identity.firstName;
    case 'lastName':
      return identity.lastName;
    case 'middleName':
      return identity.middleName;
    case 'fullName':
      return identity.fullName;
    case 'username':
      return identity.username;
    case 'nickname':
      return identity.nickname;
    case 'title':
      return identity.title;
    case 'email':
      return identity.email;
    case 'phone':
      return identity.phone;
    case 'company':
      return identity.company;
    case 'street':
      return identity.address.street;
    case 'addressLine1':
      return identity.address.addressLine1;
    case 'addressLine2':
      return identity.address.addressLine2;
    case 'city':
      return identity.address.city;
    case 'state':
      return identity.address.state;
    case 'country':
      return identity.address.country;
    case 'zip':
      return identity.address.zip;
    case 'postalCode':
      return identity.address.postalCode;
    case 'gst':
      return identity.gst;
    case 'vat':
      return identity.vat;
    case 'pan':
      return identity.pan;
    case 'ein':
      return identity.ein;
    case 'taxNumber':
      return identity.taxNumber;
    case 'accountNumber':
      return identity.accountNumber;
    case 'routingNumber':
      return identity.routingNumber;
    case 'ifsc':
      return identity.ifsc;
    case 'birthDate':
      return element ? formatDateForElement(identity.birthDate, element) : identity.birthDate;
    case 'eventDate':
      return element ? formatDateForElement(identity.eventDate, element) : identity.eventDate;
    case 'joinDate':
      return element ? formatDateForElement(identity.joinDate, element) : identity.joinDate;
    case 'password':
    case 'confirmPassword':
      return identity.password;
    case 'url':
      return identity.url;
    case 'linkedin':
      return identity.linkedin;
    case 'github':
      return identity.github;
    case 'instagram':
      return identity.instagram;
    case 'twitter':
      return identity.twitter;
    case 'textarea':
      return generateTextarea();
    default:
      return identity.fullName;
  }
}

function formatDateForElement(isoDate: string, element: HTMLElement): string {
  const format = detectDateFormat(element);
  const parts = isoDate.includes('-')
    ? isoDate.split('-')
    : isoDate.split('/').reverse();

  let year: string, month: string, day: string;
  if (parts[0].length === 4) {
    [year, month, day] = parts;
  } else {
    [day, month, year] = parts;
  }

  if (element instanceof HTMLInputElement && element.type === 'date') {
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }

  switch (format) {
    case 'YYYY-MM-DD':
      return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    case 'MM/DD/YYYY':
      return `${month.padStart(2, '0')}/${day.padStart(2, '0')}/${year}`;
    default:
      return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
  }
}
