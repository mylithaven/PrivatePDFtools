import type { Locale } from '../../i18n/seo';
import type { ToolGroup } from '../../routeMeta';
import { MEDIA_AND_DOC_HUB_CONTENT } from './mediaAndDocHubs';
import type { HubPath, LocalizedHubContent } from './types';
import { UTILITY_AND_DEV_HUB_CONTENT } from './utilityHubs';

export const HUB_CONTENT_BY_LOCALE: Record<HubPath, Record<Locale, LocalizedHubContent>> = {
  ...MEDIA_AND_DOC_HUB_CONTENT,
  ...UTILITY_AND_DEV_HUB_CONTENT,
};

export const GROUP_LABELS: Record<ToolGroup, Record<Locale, string>> = {
  Organize: { en: 'Organize', hi: 'व्यवस्थित करें', mr: 'व्यवस्थित करा' },
  Edit: { en: 'Edit', hi: 'एडिट करें', mr: 'एडिट करा' },
  Secure: { en: 'Secure', hi: 'सुरक्षा', mr: 'सुरक्षा' },
  Optimize: { en: 'Optimize', hi: 'साइज़ कम करें', mr: 'साइज कमी करा' },
  'To PDF': { en: 'To PDF', hi: 'PDF बनाएँ', mr: 'PDF बनवा' },
  'From PDF': { en: 'From PDF', hi: 'PDF से बदलें', mr: 'PDF मधून बदला' },
  'Compress & Resize': {
    en: 'Compress & Resize',
    hi: 'छोटा करें और रीसाइज़',
    mr: 'लहान करा आणि रिसाइज',
  },
  Convert: { en: 'Convert', hi: 'कन्वर्ट', mr: 'कन्व्हर्ट' },
  Privacy: { en: 'Privacy', hi: 'प्राइवेसी', mr: 'प्रायव्हसी' },
  'QR Tools': { en: 'QR Tools', hi: 'QR टूल्स', mr: 'QR टूल्स' },
  Utilities: { en: 'Utilities', hi: 'उपयोगी टूल्स', mr: 'उपयुक्त टूल्स' },
  'Developer Tools': { en: 'Developer Tools', hi: 'डेवलपर टूल्स', mr: 'डेव्हलपर टूल्स' },
  'Privacy Tools': { en: 'Privacy Tools', hi: 'प्राइवेसी टूल्स', mr: 'प्रायव्हसी टूल्स' },
};

export const IMAGE_CONVERT_PATHS = new Set([
  '/image/convert',
  '/image/ocr',
  '/image/hindi-ocr',
  '/image/marathi-ocr',
]);
