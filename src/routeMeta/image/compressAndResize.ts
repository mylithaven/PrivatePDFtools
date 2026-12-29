import type { ToolRouteMeta } from '../types';

export const IMAGE_COMPRESS_AND_RESIZE_META: ToolRouteMeta[] = [
  {
    path: '/image/compress',
    category: 'image',
    group: 'Compress & Resize',
    title: 'Compress Image',
    description: 'Make photos smaller to fit email, forms, or a file size limit.',
    keywords: ['shrink photo', 'reduce image size', 'smaller kb', 'mb', 'target size', 'compress jpg', 'webp'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 2,
    seoTitle: 'Compress Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Make JPG and WebP photos smaller locally using quality controls or a target file size limit directly in your browser.',
    staticDescription:
      'Shrink JPG and WebP images using a quality slider or an automatic target file size limit. Runs locally in your browser without uploading photos.',
    hi: {
      heading: 'फ़ोटो छोटा करें',
      staticDescription:
        'फ़ोटो का साइज़ छोटा करें — JPG और WebP फ़ोटो को quality slider या तय file साइज़ के हिसाब से कम करें। सारा काम आपके browser में होता है, फ़ोटो upload नहीं होती।',
    },
    mr: {
      heading: 'फोटो साइज कमी करा',
      staticDescription:
        'फोटोचा साइज कमी करा — JPG आणि WebP फोटो quality slider किंवा ठरलेल्या file साइजनुसार छोटे करा. सगळं काम तुमच्या browser मध्ये होतं, फोटो अपलोड होत नाही.',
    },
  },
  {
    path: '/image/resize',
    category: 'image',
    group: 'Compress & Resize',
    title: 'Resize Image',
    description: 'Change a picture’s width, height, or size for forms or social.',
    keywords: ['dimensions', 'pixels', 'scale', 'passport size', 'profile picture', 'make photo smaller', 'width height'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 3,
    seoTitle: 'Resize Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Resize single or batch images by pixels, percentage, or presets with optional target KB/MB size for JPG and WebP in your browser.',
    staticDescription:
      'Resize one or more pictures by exact pixels, percentage scale, or presets, with optional target KB/MB size for JPG/WebP and ZIP or separate downloads. Processed locally in your browser with no uploads.',
    hi: {
      heading: 'फ़ोटो की लंबाई-चौड़ाई बदलें (Resize)',
      staticDescription:
        'फ़ोटो की सही चौड़ाई-ऊँचाई, प्रतिशत या आम प्रीसेट चुनकर नया साइज़ बनाएँ। अनुपात लॉक रखने का विकल्प भी है। सारा काम आपके browser में बिना file upload के होता है।',
    },
    mr: {
      heading: 'फोटोची लांबी-रुंदी बदला (Resize)',
      staticDescription:
        'फोटोची अचूक रुंदी-उंची, टक्केवारी किंवा नेहमीचे प्रीसेट निवडून नवीन आकार बनवा. प्रमाण लॉक ठेवण्याचा पर्यायही आहे. सगळं काम तुमच्या browser मध्ये अपलोडशिवाय होतं.',
    },
  },
];
