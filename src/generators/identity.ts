import type { Identity, Settings } from '@/types';
import { setSeed } from '@/utils/random';
import {
  generateNames,
  generateAddress,
  generateCompany,
  generateTitle,
  generateNickname,
  generateEmail,
  generateUsername,
  generatePhone,
  generateGST,
  generatePAN,
  generateVAT,
  generateEIN,
  generateIFSC,
  generateAccountNumber,
  generateRoutingNumber,
  generateDate,
  generateUrl,
  generateSocialUrl,
} from './data';

export function createIdentity(settings: Settings, seed?: number): Identity {
  if (seed !== undefined) setSeed(seed);

  const { firstName, lastName, middleName, fullName } = generateNames(settings.countryMode);
  const address = generateAddress(settings.countryMode);
  const company = generateCompany();
  const username = generateUsername(firstName, lastName);
  const email = generateEmail(firstName, lastName, settings.tempEmailProvider);

  return {
    firstName,
    lastName,
    middleName,
    fullName,
    username,
    nickname: generateNickname(firstName),
    title: generateTitle(),
    email,
    phone: generatePhone(settings.countryMode),
    company,
    address,
    gst: generateGST(),
    vat: generateVAT(),
    pan: generatePAN(),
    ein: generateEIN(),
    taxNumber: generateEIN(),
    accountNumber: generateAccountNumber(),
    routingNumber: generateRoutingNumber(),
    ifsc: generateIFSC(),
    birthDate: generateDate('DD/MM/YYYY'),
    eventDate: generateDate('YYYY-MM-DD'),
    joinDate: generateDate('MM/DD/YYYY'),
    password: settings.defaultPassword,
    url: generateUrl(company),
    linkedin: generateSocialUrl('linkedin', username),
    github: generateSocialUrl('github', username),
    instagram: generateSocialUrl('instagram', username),
    twitter: generateSocialUrl('twitter', username),
  };
}
