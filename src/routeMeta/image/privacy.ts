import type { ToolRouteMeta } from '../types';

export const IMAGE_PRIVACY_META: ToolRouteMeta[] = [
  {
    path: '/image/metadata',
    category: 'image',
    group: 'Privacy',
    title: 'Remove Photo Location & Info',
    description: 'Check or remove hidden GPS location and camera details.',
    keywords: ['exif', 'gps', 'location', 'remove location from photo', 'strip exif', 'camera info', 'privacy'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 7,
    seoTitle: 'Remove Photo GPS & EXIF Data - Free | Private Toolkit',
    seoDescription:
      'Inspect hidden camera EXIF and GPS location tags across one or multiple photos and strip them locally before sharing.',
    staticDescription:
      'Inspect hidden camera EXIF and GPS location details stored inside one or multiple photos, strip metadata locally via Canvas, and download clean files separately or as a ZIP. Runs completely inside your browser.',
    hi: {
      heading: 'फ़ोटो की location और EXIF हटाएँ',
      staticDescription:
        'शेयर करने से पहले फ़ोटो में छुपी GPS location और कैमरे की EXIF जानकारी देखें और हटाएँ। पूरा काम आपके browser में होता है, फ़ोटो upload नहीं होती।',
    },
    mr: {
      heading: 'फोटोची location आणि EXIF काढा',
      staticDescription:
        'शेअर करण्याआधी फोटोमध्ये लपलेली GPS location आणि कॅमेऱ्याची EXIF माहिती पहा आणि काढा. सगळं काम तुमच्या browser मध्ये होतं, फोटो अपलोड होत नाही.',
    },
  },
  {
    path: '/image/blur',
    category: 'image',
    group: 'Privacy',
    title: 'Blur & Redact Image',
    description: 'Draw rectangles to blur, pixelate, or black out faces, text, or private info.',
    keywords: ['blur image', 'pixelate', 'mosaic', 'redact image', 'censor photo', 'black out', 'hide face', 'hide text', 'privacy', 'sensitive info'],
    accepts: ['image'],
    inputMode: 'single',
    layout: 'workspace',
    smartDropRank: 8,
    seoTitle: 'Blur & Black Out Image - No Upload | Private Toolkit',
    seoDescription:
      'Draw boxes on photos or screenshots to blur, pixelate, or black out areas locally in your browser with undo and full-resolution export. No uploads.',
    staticDescription:
      'Draw rectangles on any image using mouse or touch to blur, pixelate, or cover areas with a solid black block directly in your browser. Includes undo, full-resolution export, and zero uploads.',
    hi: {
      heading: 'फ़ोटो ब्लर और काला करें (Blur & Redact)',
      staticDescription:
        'फ़ोटो या स्क्रीनशॉट पर चेहरा, नंबर या निजी जानकारी छिपाने के लिए ब्लर, पिक्सल या ठोस काला बॉक्स बनाएँ। चेतावनी: पासवर्ड या ID के लिए हमेशा ठोस काला बॉक्स चुनें।',
    },
    mr: {
      heading: 'फोटो ब्लर आणि काळा करा (Blur & Redact)',
      staticDescription:
        'फोटो किंवा स्क्रीनशॉटवर चेहरा, नंबर किंवा खाजगी माहिती लपवण्यासाठी ब्लर, पिक्सेल किंवा काळा बॉक्स काढा. चेतावणी: पासवर्ड किंवा ID साठी नेहमी काळा बॉक्स वापरा.',
    },
  },
];
