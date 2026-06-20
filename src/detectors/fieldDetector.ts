import type { FieldType, Aggressiveness } from '@/types';

interface PatternRule {
  fieldType: FieldType;
  patterns: RegExp[];
  weight: number;
}

const PATTERN_RULES: PatternRule[] = [
  { fieldType: 'firstName', patterns: [/\bfirst[\s_-]?name\b/, /\bfname\b/, /\bgiven[\s_-]?name\b/, /^first$/], weight: 10 },
  { fieldType: 'lastName', patterns: [/\blast[\s_-]?name\b/, /\blname\b/, /\bsurname\b/, /\bfamily[\s_-]?name\b/, /^last$/], weight: 10 },
  { fieldType: 'middleName', patterns: [/\bmiddle[\s_-]?name\b/, /\bmname\b/], weight: 10 },
  { fieldType: 'fullName', patterns: [/\bfull[\s_-]?name\b/, /\bdisplay[\s_-]?name\b/, /\bname\b(?!\s*(of|company|business))/], weight: 6 },
  { fieldType: 'username', patterns: [/\buser[\s_-]?name\b/, /\blogin\b/, /\buserid\b/], weight: 9 },
  { fieldType: 'nickname', patterns: [/\bnick[\s_-]?name\b/, /\bhandle\b/, /\balias\b/], weight: 9 },
  { fieldType: 'title', patterns: [/\btitle\b(?!\s*case)/, /\bprefix\b/, /\bsalutation\b/, /\bmr\b|\bms\b|\bmrs\b/], weight: 7 },
  { fieldType: 'email', patterns: [/\be[\s-]?mail\b/, /\bemail[\s_-]?address\b/, /\bwork[\s_-]?email\b/, /\bbusiness[\s_-]?email\b/], weight: 10 },
  { fieldType: 'phone', patterns: [/\bphone\b/, /\bmobile\b/, /\btelephone\b/, /\bcontact[\s_-]?number\b/, /\bcell\b/, /\btel\b/], weight: 10 },
  { fieldType: 'company', patterns: [/\bcompany\b/, /\bbusiness\b/, /\borganization\b/, /\borganisation\b/, /\bemployer\b/, /\bfirm\b/], weight: 10 },
  { fieldType: 'addressLine1', patterns: [/\baddress[\s_-]?line[\s_-]?1\b/, /\baddress[\s_-]?1\b/, /\bstreet[\s_-]?address\b/, /\baddress\b(?!\s*line\s*2)/], weight: 9 },
  { fieldType: 'addressLine2', patterns: [/\baddress[\s_-]?line[\s_-]?2\b/, /\baddress[\s_-]?2\b/, /\bapt\b/, /\bsuite\b/, /\bunit\b/], weight: 10 },
  { fieldType: 'street', patterns: [/\bstreet\b/, /\broad\b/, /\blane\b/], weight: 8 },
  { fieldType: 'city', patterns: [/\bcity\b/, /\btown\b/, /\blocality\b/, /\bdistrict\b/], weight: 10 },
  { fieldType: 'state', patterns: [/\bstate\b/, /\bprovince\b/, /\bregion\b/], weight: 10 },
  { fieldType: 'country', patterns: [/\bcountry\b/, /\bnation\b/], weight: 10 },
  { fieldType: 'zip', patterns: [/\bzip[\s_-]?code\b/, /\bzip\b/, /\bpin[\s_-]?code\b/, /\bpincode\b/], weight: 10 },
  { fieldType: 'postalCode', patterns: [/\bpostal[\s_-]?code\b/, /\bpostcode\b/], weight: 10 },
  { fieldType: 'gst', patterns: [/\bgst\b/, /\bgstin\b/, /\bgst[\s_-]?number\b/, /\bgst[\s_-]?no\b/], weight: 10 },
  { fieldType: 'vat', patterns: [/\bvat\b/, /\bvat[\s_-]?number\b/, /\bvat[\s_-]?no\b/], weight: 10 },
  { fieldType: 'pan', patterns: [/\bpan\b/, /\bpan[\s_-]?card\b/, /\bpan[\s_-]?number\b/], weight: 10 },
  { fieldType: 'ein', patterns: [/\bein\b/, /\bemployer[\s_-]?id\b/, /\btax[\s_-]?id\b/], weight: 9 },
  { fieldType: 'taxNumber', patterns: [/\btax[\s_-]?number\b/, /\btax[\s_-]?no\b/, /\btin\b/], weight: 8 },
  { fieldType: 'accountNumber', patterns: [/\baccount[\s_-]?number\b/, /\baccount[\s_-]?no\b/, /\bbank[\s_-]?account\b/, /\bacct\b/], weight: 10 },
  { fieldType: 'routingNumber', patterns: [/\brouting[\s_-]?number\b/, /\brouting[\s_-]?no\b/, /\baba\b/, /\bifsc\b/], weight: 9 },
  { fieldType: 'ifsc', patterns: [/\bifsc\b/, /\bifsc[\s_-]?code\b/], weight: 10 },
  { fieldType: 'birthDate', patterns: [/\bbirth[\s_-]?date\b/, /\bdob\b/, /\bdate[\s_-]?of[\s_-]?birth\b/, /\bbirthday\b/], weight: 10 },
  { fieldType: 'eventDate', patterns: [/\bevent[\s_-]?date\b/, /\bappointment[\s_-]?date\b/, /\bschedule[\s_-]?date\b/], weight: 9 },
  { fieldType: 'joinDate', patterns: [/\bjoin[\s_-]?date\b/, /\bstart[\s_-]?date\b/, /\bhired[\s_-]?date\b/, /\bemployment[\s_-]?date\b/], weight: 9 },
  { fieldType: 'password', patterns: [/\bpassword\b/, /\bpasswd\b/, /\bpwd\b/], weight: 8 },
  { fieldType: 'confirmPassword', patterns: [/\bconfirm[\s_-]?password\b/, /\bre[\s_-]?enter[\s_-]?password\b/, /\bpassword[\s_-]?confirm\b/, /\bverify[\s_-]?password\b/], weight: 10 },
  { fieldType: 'url', patterns: [/\bwebsite\b/, /\burl\b/, /\bhomepage\b/, /\bweb[\s_-]?site\b/, /\blink\b/], weight: 8 },
  { fieldType: 'linkedin', patterns: [/\blinkedin\b/, /\blinked[\s_-]?in\b/], weight: 10 },
  { fieldType: 'github', patterns: [/\bgithub\b/, /\bgit[\s_-]?hub\b/], weight: 10 },
  { fieldType: 'instagram', patterns: [/\binstagram\b/, /\binsta\b/], weight: 10 },
  { fieldType: 'twitter', patterns: [/\btwitter\b/, /\bx\.com\b/, /\bhandle\b/], weight: 8 },
  { fieldType: 'gender', patterns: [/\bgender\b/, /\bsex\b/], weight: 10 },
  { fieldType: 'yesNo', patterns: [/\byes[\s\/]?no\b/, /\baccept\b/, /\bagree\b/, /\bconsent\b/], weight: 5 },
];

const AUTOCOMPLETE_MAP: Record<string, FieldType> = {
  'given-name': 'firstName',
  'family-name': 'lastName',
  'additional-name': 'middleName',
  name: 'fullName',
  username: 'username',
  nickname: 'nickname',
  'honorific-prefix': 'title',
  email: 'email',
  tel: 'phone',
  'tel-local': 'phone',
  organization: 'company',
  'street-address': 'addressLine1',
  'address-line1': 'addressLine1',
  'address-line2': 'addressLine2',
  'address-level2': 'city',
  'address-level1': 'state',
  country: 'country',
  'postal-code': 'zip',
  'bday': 'birthDate',
  'new-password': 'password',
  'current-password': 'password',
  url: 'url',
};

const TYPE_INPUT_MAP: Record<string, FieldType> = {
  email: 'email',
  tel: 'phone',
  url: 'url',
  password: 'password',
  date: 'birthDate',
};

const AGGRESSIVENESS_THRESHOLD: Record<Aggressiveness, number> = {
  low: 8,
  medium: 5,
  high: 3,
};

export function detectFieldType(
  signals: string[],
  inputType?: string,
  autocomplete?: string | null,
  isTextarea = false,
  aggressiveness: Aggressiveness = 'medium'
): { fieldType: FieldType; confidence: number; signals: string[] } {
  const scores = new Map<FieldType, { score: number; matched: string[] }>();
  const combined = signals.join(' ');

  if (autocomplete) {
    const ac = autocomplete.toLowerCase();
    const mapped = AUTOCOMPLETE_MAP[ac];
    if (mapped) {
      const existing = scores.get(mapped) ?? { score: 0, matched: [] };
      existing.score += 15;
      existing.matched.push(`autocomplete:${ac}`);
      scores.set(mapped, existing);
    }
  }

  for (const rule of PATTERN_RULES) {
    for (const pattern of rule.patterns) {
      if (pattern.test(combined)) {
        const existing = scores.get(rule.fieldType) ?? { score: 0, matched: [] };
        existing.score += rule.weight;
        existing.matched.push(pattern.source);
        scores.set(rule.fieldType, existing);
        break;
      }
    }
  }

  if (inputType?.toLowerCase() === 'password') {
    const confirm = scores.get('confirmPassword');
    if (!confirm || confirm.score < 8) {
      const existing = scores.get('password') ?? { score: 0, matched: [] };
      if (existing.score < 12) {
        existing.score += 12;
        existing.matched.push(`type:${inputType}`);
        scores.set('password', existing);
      }
    }
  } else if (inputType) {
    const mapped = TYPE_INPUT_MAP[inputType.toLowerCase()];
    if (mapped) {
      const existing = scores.get(mapped) ?? { score: 0, matched: [] };
      existing.score += 12;
      existing.matched.push(`type:${inputType}`);
      scores.set(mapped, existing);
    }
  }

  if (isTextarea && !scores.has('textarea')) {
    const textareaPatterns = [
      /\bdescription\b/,
      /\babout\b/,
      /\bfeedback\b/,
      /\bcomment\b/,
      /\breview\b/,
      /\bnote\b/,
      /\bmessage\b/,
      /\bbio\b/,
      /\bsummary\b/,
    ];
    for (const p of textareaPatterns) {
      if (p.test(combined)) {
        const existing = scores.get('textarea') ?? { score: 0, matched: [] };
        existing.score += 8;
        existing.matched.push(p.source);
        scores.set('textarea', existing);
        break;
      }
    }
    if (!scores.has('textarea')) {
      scores.set('textarea', { score: 4, matched: ['default-textarea'] });
    }
  }

  let bestType: FieldType = 'unknown';
  let bestScore = 0;
  let bestMatched: string[] = [];

  for (const [type, data] of scores) {
    if (data.score > bestScore) {
      bestScore = data.score;
      bestType = type;
      bestMatched = data.matched;
    }
  }

  const threshold = AGGRESSIVENESS_THRESHOLD[aggressiveness];
  if (bestScore < threshold) {
    if (isTextarea) return { fieldType: 'textarea', confidence: bestScore, signals: bestMatched };
    if (inputType === 'password') return { fieldType: 'password', confidence: bestScore, signals: bestMatched };
    return { fieldType: 'unknown', confidence: bestScore, signals: bestMatched };
  }

  return { fieldType: bestType, confidence: bestScore, signals: bestMatched };
}
