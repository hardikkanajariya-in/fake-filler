export type CountryMode = 'india' | 'usa' | 'global';

export type TempEmailProvider = 'example.com' | 'yopmail.com' | 'mailinator.com';

export type ThemeMode = 'dark' | 'light' | 'system';

export type Aggressiveness = 'low' | 'medium' | 'high';

export interface Settings {
  countryMode: CountryMode;
  tempEmailProvider: TempEmailProvider;
  defaultPassword: string;
  autoFillOnPageLoad: boolean;
  autoAcceptCheckboxes: boolean;
  autoSelectDropdowns: boolean;
  aggressiveness: Aggressiveness;
  theme: ThemeMode;
}

export const DEFAULT_SETTINGS: Settings = {
  countryMode: 'global',
  tempEmailProvider: 'example.com',
  defaultPassword: 'Test@123456',
  autoFillOnPageLoad: false,
  autoAcceptCheckboxes: true,
  autoSelectDropdowns: true,
  aggressiveness: 'medium',
  theme: 'dark',
};

export type FieldType =
  | 'firstName'
  | 'lastName'
  | 'middleName'
  | 'fullName'
  | 'username'
  | 'nickname'
  | 'title'
  | 'email'
  | 'phone'
  | 'company'
  | 'street'
  | 'addressLine1'
  | 'addressLine2'
  | 'city'
  | 'state'
  | 'country'
  | 'zip'
  | 'postalCode'
  | 'gst'
  | 'vat'
  | 'pan'
  | 'ein'
  | 'taxNumber'
  | 'accountNumber'
  | 'routingNumber'
  | 'ifsc'
  | 'birthDate'
  | 'eventDate'
  | 'joinDate'
  | 'password'
  | 'confirmPassword'
  | 'url'
  | 'linkedin'
  | 'github'
  | 'instagram'
  | 'twitter'
  | 'textarea'
  | 'gender'
  | 'yesNo'
  | 'unknown';

export interface DetectionResult {
  fieldType: FieldType;
  confidence: number;
  signals: string[];
}

export interface Address {
  street: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  zip: string;
  postalCode: string;
}

export interface Identity {
  firstName: string;
  lastName: string;
  middleName: string;
  fullName: string;
  username: string;
  nickname: string;
  title: string;
  email: string;
  phone: string;
  company: string;
  address: Address;
  gst: string;
  vat: string;
  pan: string;
  ein: string;
  taxNumber: string;
  accountNumber: string;
  routingNumber: string;
  ifsc: string;
  birthDate: string;
  eventDate: string;
  joinDate: string;
  password: string;
  url: string;
  linkedin: string;
  github: string;
  instagram: string;
  twitter: string;
}

export type MessageAction =
  | 'FILL_FORM'
  | 'CLEAR_FORM'
  | 'GENERATE_IDENTITY'
  | 'GET_STATUS'
  | 'PING'
  | 'FILL_RESULT';

export interface FillResult {
  success: boolean;
  fieldsFilled: number;
  message: string;
}

export interface ExtensionMessage {
  action: MessageAction;
  payload?: unknown;
}
