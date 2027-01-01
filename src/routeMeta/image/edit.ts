import type { ToolRouteMeta } from '../types';

export const IMAGE_EDIT_META: ToolRouteMeta[] = [
  {
    path: '/image/editor',
    category: 'image',
    group: 'Edit',
    title: 'Crop & Edit Image',
    description: 'Crop, rotate, flip, adjust, and export images with optional target size for JPG and WebP.',
    keywords: ['crop photo', 'cut image', 'rotate image', 'flip photo', 'black and white', 'grayscale', 'brightness', 'contrast', 'target size'],
    accepts: ['image'],
    boostSubtypes: ['svg'],
    inputMode: 'single',
    layout: 'workspace',
    smartDropRank: 5,
    seoTitle: 'Crop & Edit Image Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Crop, rotate, flip, and adjust images with live preview, plus optional target KB/MB size for JPG and WebP export locally in your browser.',
    staticDescription:
      'Crop, rotate, flip, and adjust brightness, contrast, or black-and-white on pictures with a live preview, and optionally target a KB or MB size for JPG and WebP export. All edits stay local on your device.',
    hi: {
      heading: 'फ़ोटो क्रॉप और एडिट करें',
      staticDescription:
        'फ़ोटो को क्रॉप करें, घुमाएँ, पलटें और ब्राइटनेस, कॉन्ट्रास्ट या ब्लैक एंड वाइट रंग बदलें। JPG व WebP के लिए आप तय फ़ाइल साइज़ (KB/MB) भी सेट कर सकते हैं—सब काम बिना file upload के browser में ही होता है।',
    },
    mr: {
      heading: 'फोटो क्रॉप आणि एडिट करा',
      staticDescription:
        'फोटो क्रॉप करा, फिरवा, उलटवा आणि ब्राइटनेस, कॉन्ट्रास्ट किंवा ब्लॅक अँड व्हाइट बदला. JPG व WebP साठी तुम्ही लक्ष्य फाइल साइज (KB/MB) देखील देऊ शकता—सर्व काम अपलोडशिवाय browser मध्येच होते.',
    },
  },
  {
    path: '/image/watermark',
    category: 'image',
    group: 'Edit',
    title: 'Watermark Image',
    description: 'Add a text or logo watermark with custom placement, optional JPG/WebP target size, and ZIP or separate exports.',
    keywords: ['watermark image', 'add logo', 'stamp photo', 'copyright', 'batch watermark', 'tiled watermark', 'zip'],
    accepts: ['image'],
    inputMode: 'multiple',
    layout: 'workspace',
    smartDropRank: 10,
    seoTitle: 'Watermark Image (Text & Logo) | Private Toolkit',
    seoDescription:
      'Add text or logo watermarks to single or batch images with optional target KB/MB size for JPG/WebP. Export separately or as a ZIP locally.',
    staticDescription:
      'Stamp a text or logo watermark across one or multiple photos with 9-point placement, tiling, size, opacity, rotation, and optional target KB/MB size when exporting JPG or WebP. Download clean single files, separate batch files, or a ZIP archive right inside your browser.',
    hi: {
      heading: 'फ़ोटो पर वॉटरमार्क लगाएँ (Text व लोगो)',
      staticDescription:
        'एक या कई फ़ोटो पर text या लोगो वॉटरमार्क लगाएँ, 9 जगहों या टाइल पैटर्न में सेट करें, और साइज़, पारदर्शिता व घुमाव बदलें। कई फ़ोटो एक साथ ZIP में सेव होती हैं।',
    },
    mr: {
      heading: 'फोटोवर वॉटरमार्क लावा (Text व लोगो)',
      staticDescription:
        'एक किंवा अनेक फोटोवर text किंवा लोगो वॉटरमार्क लावा, 9 जागा किंवा टाइल पॅटर्नमध्ये बसवा, आणि आकार, पारदर्शकता व कोन बदला. अनेक फोटो एकत्र ZIP मध्ये सेव्ह होतात.',
    },
  },
  {
    path: '/image/favicon',
    category: 'image',
    group: 'Edit',
    title: 'Favicon Generator',
    description: 'Create 16, 32, 180, 192, and 512 px PNG favicons—download separately or as a ZIP—with HTML snippet.',
    keywords: ['favicon', 'favicon generator', 'app icon', 'apple touch icon', 'pwa icon', 'png icons', 'site icon', 'zip'],
    accepts: ['image'],
    inputMode: 'single',
    layout: 'workspace',
    seoTitle: 'Favicon Generator (PNG & ZIP) | Private Toolkit',
    seoDescription:
      'Generate crisp 16, 32, 180, 192, and 512 px PNG favicons from a single image—download separately or as a ZIP—with a copyable HTML link snippet.',
    staticDescription:
      'Turn one logo or image into standard 16×16, 32×32, 180×180, 192×192, and 512×512 PNG icons—downloadable individually, all separately, or bundled in a ZIP alongside a short HTML snippet to paste into your site head.',
    hi: {
      heading: 'फ़ेविकॉन जनरेटर (Favicon Generator)',
      staticDescription:
        'एक लोगो या फ़ोटो से 16×16, 32×32, 180×180, 192×192 और 512×512 px के PNG आइकॉन बनाएँ। सभी आइकॉन एक ZIP में डाउनलोड होते हैं और साथ में वेबसाइट के head टैग में पेस्ट करने के लिए छोटा HTML कोड भी मिलता है।',
    },
    mr: {
      heading: 'फेव्हिकॉन जनरेटर (Favicon Generator)',
      staticDescription:
        'एका लोगो किंवा फोटोतून 16×16, 32×32, 180×180, 192×192 आणि 512×512 px चे PNG आयकॉन बनवा. सर्व आयकॉन एका ZIP मध्ये डाउनलोड होतात आणि वेबसाइटच्या head भागात पेस्ट करण्यासाठी छोटा HTML कोडही मिळतो.',
    },
  },
  {
    path: '/image/id-card-merger',
    layout: 'wide',
    category: 'image',
    group: 'Edit',
    title: 'ID Card Merger',
    description: 'Combine front and back photos of an ID card onto one A4 page as PDF or PNG.',
    keywords: [
      'id card merger',
      'aadhaar front and back',
      'driving licence',
      'voter id',
      'pan card',
      'id card on a4',
      '85.6 x 54 mm',
      'kyc copy',
    ],
    accepts: ['image'],
    inputMode: 'two',
    minFiles: 2,
    seoTitle: 'ID Card Front & Back Merger | Private Toolkit',
    seoDescription:
      'Place front and back photos of Aadhaar, licence, or voter ID on one A4 page (stacked or side by side) at actual card size with optional purpose text.',
    staticDescription:
      'Place the front and back photos of an ID card (Aadhaar, driving licence, voter ID, or PAN) onto a single A4 page—stacked or side by side—at actual 85.6 × 54 mm card size or fitted to page, with margins and an optional purpose line. Download locally as PDF or PNG.',
    hi: {
      heading: 'ID कार्ड मर्जर (आगे-पीछे एक A4 पेज पर)',
      staticDescription:
        'Aadhaar, ड्राइविंग लाइसेंस, वोटर ID या PAN कार्ड के आगे और पीछे की फ़ोटो एक ही A4 पेज पर ऊपर-नीचे या अगल-बगल सजाएँ — असली 85.6 × 54 mm साइज़ या फ़िट टू पेज में, तारीख व कारण लिखकर PDF या PNG डाउनलोड करें।',
    },
    mr: {
      heading: 'ID कार्ड मर्जर (दोन्ही बाजू एका A4 पानावर)',
      staticDescription:
        'Aadhaar, ड्रायव्हिंग लायसन्स, मतदान कार्ड किंवा PAN कार्डची पुढची आणि मागची बाजू एकाच A4 पानावर वर-खाली किंवा शेजारी-शेजारी लावा — मूळ 85.6 × 54 mm आकारात किंवा पानानुसार फिट करून कारण-तारीख लिहून PDF किंवा PNG डाउनलोड करा.',
    },
  },
  {
    path: '/image/passport-photo-sheet',
    category: 'image',
    group: 'Edit',
    title: 'Passport Photo Sheet',
    description: 'Crop one photo and tile 6, 8, or 12 copies on a 300 DPI 4×6 or A4 sheet.',
    keywords: [
      'passport photo sheet',
      'passport size photo maker',
      '35x45 mm',
      '2x2 inch',
      '4x6 sheet',
      'a4 passport photos',
      '300 dpi',
      'cut guides',
      'visa photo',
    ],
    accepts: ['image'],
    inputMode: 'single',
    layout: 'workspace',
    seoTitle: 'Passport Photo Sheet Maker | Private Toolkit',
    seoDescription:
      'Crop a portrait to 35×45 mm, 2×2 inch, or custom size and arrange 6, 8, or 12 copies on a 300 DPI 4×6 inch or A4 sheet with optional cut guides.',
    staticDescription:
      'Crop and position one photo inside a passport frame (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm, or custom mm) and fill a 4×6 inch or A4 sheet with 6, 8, or 12 copies at 300 DPI with optional cut guides. Download as PDF or PNG. Check the size your form requires.',
    hi: {
      heading: 'पासपोर्ट फ़ोटो शीट (300 DPI प्रिंट शीट)',
      staticDescription:
        'एक फ़ोटो को पासपोर्ट फ़्रेम (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm या कस्टम mm) में क्रॉप करें और 300 DPI पर 4×6 या A4 शीट में 6, 8 या 12 कॉपी कट गाइड के साथ PDF या PNG में सेव करें। अपने फ़ॉर्म का सही साइज़ ज़रूर जाँचें।',
    },
    mr: {
      heading: 'पासपोर्ट फोटो शीट (300 DPI प्रिंट शीट)',
      staticDescription:
        'एक फोटो पासपोर्ट फ्रेममध्ये (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm किंवा कस्टम mm) क्रॉप करा आणि 300 DPI वर 4×6 किंवा A4 शीटवर 6, 8 किंवा 12 प्रती कट गाइडसह PDF किंवा PNG मध्ये सेव्ह करा. तुमच्या फॉर्मसाठी लागणारा अचूक आकार नक्की तपासा.',
    },
  },
  {
    path: '/image/screenshot-splitter',
    category: 'image',
    group: 'Edit',
    title: 'Screenshot Splitter',
    description: 'Split a tall screenshot or wide image into equal tiles—download separately, as a ZIP, or as an A4 PDF.',
    keywords: [
      'screenshot splitter',
      'split tall screenshot',
      'split long image',
      'image slicer',
      'split image to pdf',
      'split image to zip',
      'multi page a4 pdf',
      'carousel slicer',
    ],
    accepts: ['image'],
    inputMode: 'single',
    layout: 'workspace',
    seoTitle: 'Screenshot Splitter (ZIP/PDF) | Private Toolkit',
    seoDescription:
      'Split a tall screenshot or wide image into equal tiles by parts or pixel height. Download PNG/JPG tiles separately, as a ZIP, or as a multi-page A4 PDF.',
    staticDescription:
      'Split tall scrolling screenshots or wide panoramic images into equal vertical or horizontal tiles by number of parts or exact pixel height/width. Download PNG/JPG tiles separately, as a ZIP archive, or as a multi-page A4 PDF locally with zero uploads.',
    hi: {
      heading: 'स्क्रीनशॉट स्प्लिटर (बराबर हिस्से काटें)',
      staticDescription:
        'लंबे स्क्रॉलिंग स्क्रीनशॉट या चौड़ी फ़ोटो को बराबर हिस्सों की संख्या या तय पिक्सल ऊँचाई/चौड़ाई से अलग-अलग टुकड़ों में काटें। सीधे browser से PNG/JPG फ़ोटो का ZIP या मल्टी-पेज A4 PDF डाउनलोड करें।',
    },
    mr: {
      heading: 'स्क्रीनशॉट स्प्लिटर (समान भाग कापा)',
      staticDescription:
        'लांब स्क्रॉलिंग स्क्रीनशॉट किंवा रुंद फोटोचे ठराविक भाग किंवा पिक्सेल उंची/रुंदीनुसार समान तुकडे करा. थेट browser मधूनच PNG/JPG फोटोचा ZIP किंवा मल्टी-पेज A4 PDF डाउनलोड करा.',
    },
  },
  {
    path: '/image/remove-background',
    category: 'image',
    group: 'Edit',
    title: 'Remove Background',
    description: 'Cut out backgrounds from up to 20 portraits locally with AI (ZIP or separate PNGs). Best for people and portraits.',
    keywords: ['remove background', 'cutout', 'transparent background', 'portrait cutout', 'bg remover', 'modnet', 'png', 'batch'],
    accepts: ['image'],
    inputMode: 'multiple',
    smartDropRank: 6,
    seoTitle: 'Remove Portrait Background | Private Toolkit',
    seoDescription:
      'Remove backgrounds from up to 20 portraits right in your browser with no uploads. Download transparent PNGs separately or as a ZIP. Best for portraits.',
    staticDescription:
      'Remove backgrounds from up to 20 people and portrait photos one at a time directly in your browser using a locally cached MODNet model at max 1024 px. Download transparent PNGs individually, separately, or as a ZIP with zero uploads or external CDNs.',
    hi: {
      heading: 'फ़ोटो का बैकग्राउंड हटाएँ',
      staticDescription:
        'बिना upload के सीधे ब्राउज़र में 20 तक पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाएँ। पारदर्शी PNG अलग-अलग या ZIP में डाउनलोड करें। पोर्ट्रेट के लिए सबसे अच्छा।',
    },
    mr: {
      heading: 'फोटोचा बॅकग्राउंड काढा',
      staticDescription:
        'अपलोडशिवाय थेट ब्राउझरमध्ये 20 पर्यंत पोर्ट्रेट फोटोचा बॅकग्राउंड काढा. पारदर्शक PNG वेगवेगळे किंवा ZIP मध्ये डाउनलोड करा. पोर्ट्रेटसाठी सर्वोत्तम.',
    },
  },
];
