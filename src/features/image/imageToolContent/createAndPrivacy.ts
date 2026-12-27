import type { ToolGuideContent } from '../../pdf/pdfToolContent';

export const CREATE_PRIVACY_IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  '/image/watermark': {
    steps: [
      'Choose one or more JPG, PNG, WebP, or BMP images to watermark.',
      'Pick Text or Logo image, customize position (9-point grid or tiled), size, opacity, rotation, and edge margin.',
      'Click Apply watermark to export at full resolution and download files individually or together in a ZIP.',
    ],
    privacyLines: [
      'Watermarking and ZIP packaging run strictly inside your browser using Canvas and JSZip.',
      'Your photos and logo file never leave your device or touch a server.',
    ],
    faqs: [
      {
        question: 'Can I watermark a batch of photos at once?',
        answer: 'Yes. Select multiple images to apply the same watermark proportionally across every file and download the entire batch as a single ZIP archive.',
      },
      {
        question: 'What kind of logo file works best?',
        answer: 'A transparent PNG or WebP logo blends cleanly onto photos, and the opacity slider lets you make it subtle or prominent.',
      },
      {
        question: 'Does the watermark size match across differently sized photos?',
        answer: 'Yes. Size and margin scale as percentages of each image’s smaller dimension so previews and batch exports stay balanced.',
      },
    ],
    hi: {
      steps: [
        'वॉटरमार्क लगाने के लिए अपने डिवाइस से एक या अधिक JPG, PNG, WebP या BMP फ़ोटो चुनें।',
        'Text या Logo इमेज चुनें, जगह (9-पॉइंट ग्रिड या टाइल), साइज़, पारदर्शिता, घुमाव और किनारे की दूरी सेट करें।',
        'Apply watermark दबाएँ और पूरे रिज़ॉल्यूशन में फ़ोटो अलग-अलग या ZIP में एक साथ डाउनलोड करें।',
      ],
      privacyLines: [
        'वॉटरमार्क लगाना और ZIP बनाना पूरी तरह आपके browser में Canvas और JSZip की मदद से होता है।',
        'आपकी फ़ोटो और लोगो file कभी आपके डिवाइस से बाहर नहीं जातीं और न किसी सर्वर तक पहुँचती हैं।',
      ],
      faqs: [
        {
          question: 'क्या मैं एक साथ कई फ़ोटो पर वॉटरमार्क लगा सकता हूँ?',
          answer: 'हाँ। एक साथ कई फ़ोटो चुनें ताकि हर फ़ोटो पर समान अनुपात में वॉटरमार्क लगे और पूरा बैच एक ही ZIP फ़ाइल में डाउनलोड हो सके।',
        },
        {
          question: 'किस तरह की लोगो file सबसे अच्छी लगती है?',
          answer: 'पारदर्शी PNG या WebP लोगो फ़ोटो पर साफ़ दिखता है, और आप पारदर्शिता स्लाइडर से इसे हल्का या गहरा रख सकते हैं।',
        },
        {
          question: 'क्या अलग-अलग साइज़ की फ़ोटो पर वॉटरमार्क एक जैसा दिखता है?',
          answer: 'हाँ। साइज़ और मार्जिन हर फ़ोटो के छोटे किनारे के प्रतिशत से तय होते हैं, इसलिए हर आकार की फ़ोटो में संतुलन बना रहता है।',
        },
      ],
    },
    mr: {
      steps: [
        'वॉटरमार्क लावण्यासाठी तुमच्या डिवाइसवरून एक किंवा अनेक JPG, PNG, WebP किंवा BMP फोटो निवडा.',
        'Text किंवा Logo निवडा, जागा (9-पॉइंट ग्रिड किंवा टाइल), आकार, पारदर्शकता, फिरवणे आणि कडेचे अंतर सेट करा.',
        'Apply watermark दाबा आणि मूळ रिझोल्यूशनमध्ये फोटो एकेक करून किंवा ZIP मध्ये एकत्र डाउनलोड करा.',
      ],
      privacyLines: [
        'वॉटरमार्क लावणे आणि ZIP तयार करणे पूर्णपणे तुमच्या browser मध्ये Canvas आणि JSZip वापरून होते.',
        'तुमचे फोटो आणि लोगो file कधीही तुमच्या डिवाइसबाहेर जात नाहीत किंवा सर्व्हरवर पोहोचत नाहीत.',
      ],
      faqs: [
        {
          question: 'एकाच वेळी अनेक फोटोंवर वॉटरमार्क लावता येतो का?',
          answer: 'हो. एकाच वेळी अनेक फोटो निवडा, म्हणजे प्रत्येक फोटोवर सारख्या प्रमाणात वॉटरमार्क बसेल आणि सर्व फोटो एकाच ZIP मध्ये डाउनलोड करता येतील.',
        },
        {
          question: 'कोणत्या प्रकारची लोगो file सर्वात चांगली दिसते?',
          answer: 'पारदर्शक PNG किंवा WebP लोगो फोटोवर स्वच्छ दिसतो आणि पारदर्शकता स्लायडरने तुम्ही तो फिका किंवा गडद करू शकता.',
        },
        {
          question: 'वेगवेगळ्या आकाराच्या फोटोंवर वॉटरमार्क सारखाच दिसतो का?',
          answer: 'हो. आकार आणि मार्जिन प्रत्येक फोटोच्या लहान बाजूच्या टक्केवारीनुसार ठरतात, त्यामुळे प्रिव्ह्यू आणि डाउनलोड केलेले फोटो संतुलित राहतात.',
        },
      ],
    },
  },
  '/image/favicon': {
    steps: [
      'Upload a logo or square image (512×512 PNG or SVG works best).',
      'Adjust fit mode (contain or cover), background color or transparency, padding, and corner radius while checking the live previews.',
      'Click Generate favicon ZIP to download all five PNG icons (16, 32, 180, 192, 512 px) and copy the HTML snippet for your site head.',
    ],
    privacyLines: [
      'All five PNG icons and the ZIP file are generated locally in your browser using Canvas and JSZip.',
      'Your brand artwork is never uploaded to any external server.',
    ],
    faqs: [
      {
        question: 'Which icon sizes are included in the ZIP?',
        answer: 'You get favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png, and icon-512.png.',
      },
      {
        question: 'How do I keep tiny 16×16 and 32×32 icons looking sharp?',
        answer: 'Use a simple, high-contrast symbol with minimal text and leave little or no padding. The generator also uses multi-step downsampling for crisper edges.',
      },
      {
        question: 'Where do I paste the HTML snippet?',
        answer: 'Upload the extracted PNG files to your website root folder and paste the copied <link> tags inside the <head> section of your HTML.',
      },
    ],
    hi: {
      steps: [
        'एक लोगो या चौकोर फ़ोटो चुनें (512×512 PNG या SVG से सबसे साफ़ नतीजा मिलता है)।',
        'लाइव प्रीव्यू देखते हुए फ़िट मोड (अंदर फ़िट या पूरा भरें), बैकग्राउंड रंग या पारदर्शी, पैडिंग और गोल कोने सेट करें।',
        'फ़ेविकॉन ZIP बनाएँ दबाएँ ताकि पाँचों PNG आइकॉन (16, 32, 180, 192, 512 px) डाउनलोड हों और HTML कोड कॉपी करें।',
      ],
      privacyLines: [
        'पाँचों PNG आइकॉन और ZIP file आपके browser के अंदर ही Canvas और JSZip से बनाए जाते हैं।',
        'आपका लोगो या ब्रांड इमेज कभी किसी बाहरी सर्वर पर अपलोड नहीं होती।',
      ],
      faqs: [
        {
          question: 'ZIP में कौन-कौन से साइज़ के आइकॉन मिलते हैं?',
          answer: 'आपको favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png और icon-512.png मिलते हैं।',
        },
        {
          question: 'छोटे 16×16 और 32×32 आइकॉन साफ़ कैसे दिखेंगे?',
          answer: 'कम text और तेज़ कंट्रास्ट वाला साधारण चिह्न चुनें व पैडिंग कम रखें। यह टूल बेहतर शार्पनेस के लिए कई चरणों में छोटा करता है।',
        },
        {
          question: 'कॉपी किया हुआ HTML कोड कहाँ पेस्ट करना है?',
          answer: 'निकाली गई PNG files अपनी वेबसाइट के रूट फ़ोल्डर में डालें और कॉपी किए <link> टैग HTML के <head> हिस्से में पेस्ट करें।',
        },
      ],
    },
    mr: {
      steps: [
        'एक लोगो किंवा चौरस फोटो निवडा (512×512 PNG किंवा SVG वर सर्वोत्तम स्पष्टता मिळते).',
        'लाइव्ह प्रिव्ह्यू पाहत फिट मोड (आत बसवा किंवा पूर्ण भरा), बॅकग्राउंड रंग किंवा पारदर्शक, पॅडिंग आणि गोल कोपरे सेट करा.',
        'फेव्हिकॉन ZIP बनवा वर क्लिक करून पाचही PNG आयकॉन (16, 32, 180, 192, 512 px) डाउनलोड करा आणि HTML कोड कॉपी करा.',
      ],
      privacyLines: [
        'पाचही PNG आयकॉन आणि ZIP file तुमच्या browser मध्येच Canvas आणि JSZip ने बनवली जाते.',
        'तुमचा लोगो किंवा ब्रँड इमेज कधीही कोणत्याही बाहेरील सर्व्हरवर अपलोड होत नाही.',
      ],
      faqs: [
        {
          question: 'ZIP मध्ये कोणत्या आकाराचे आयकॉन मिळतात?',
          answer: 'तुम्हाला favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180×180), icon-192.png आणि icon-512.png मिळतात.',
        },
        {
          question: 'लहान 16×16 आणि 32×32 आयकॉन स्पष्ट कसे दिसतील?',
          answer: 'कमी text आणि चांगला कॉन्ट्रास्ट असलेले साधे चिन्ह वापरा व पॅडिंग कमी ठेवा. हा टूल स्पष्ट कडांसाठी टप्प्याटप्प्याने आकार लहान करतो.',
        },
        {
          question: 'कॉपी केलेला HTML कोड कुठे पेस्ट करायचा?',
          answer: 'बाहेर काढलेल्या PNG files तुमच्या वेबसाइटच्या रूट फोल्डरमध्ये ठेवा आणि कॉपी केलेले <link> टॅग HTML च्या <head> भागात पेस्ट करा.',
        },
      ],
    },
  },
  '/image/id-card-merger': {
    steps: [
      'Choose the front photo and the back photo of your ID card (Aadhaar, driving licence, voter ID, or PAN).',
      'Pick Stacked (portrait A4) or Side by side (landscape A4), choose Actual size (85.6 × 54 mm) or Fit to page, adjust margins, and add an optional purpose line such as "For [purpose] only - [date]".',
      'Check the live A4 preview and download your print-ready sheet as PDF or 300 DPI PNG.',
    ],
    privacyLines: [
      'Your ID card photos are combined strictly inside your browser using HTML Canvas and pdf-lib.',
      'No ID image, number, or purpose text is ever uploaded to any server or stored outside memory.',
    ],
    faqs: [
      {
        question: 'How do I print the cards at exact physical size?',
        answer: 'Choose "Actual size (85.6 × 54 mm)", download as PDF, and select "Actual size / 100%" in your printer dialog instead of "Fit to page".',
      },
      {
        question: 'Why add a "For [purpose] only - [date]" line across the cards?',
        answer: 'Marking photocopies with the specific purpose and date helps prevent misuse if a KYC copy is ever misplaced or shared beyond that request.',
      },
      {
        question: 'Will corners or numbers on my ID card be cropped?',
        answer: 'No. Both photos are contain-fitted to preserve their original proportions so every corner, photo, QR code, and digit stays visible.',
      },
    ],
    hi: {
      steps: [
        'अपने ID कार्ड (Aadhaar, ड्राइविंग लाइसेंस, वोटर ID या PAN) की आगे और पीछे की फ़ोटो चुनें।',
        'ऊपर-नीचे (खड़ा A4) या अगल-बगल (आड़ा A4), असली साइज़ (85.6 × 54 mm) या पेज में फ़िट चुनें, मार्जिन सेट करें और चाहें तो "केवल [उद्देश्य] के लिए - [तारीख]" जैसी लाइन जोड़ें।',
        'लाइव A4 प्रीव्यू देखें और प्रिंट के लिए तैयार शीट को PDF या 300 DPI PNG में डाउनलोड करें।',
      ],
      privacyLines: [
        'आपके ID कार्ड की फ़ोटो आपके browser के अंदर ही HTML Canvas और pdf-lib की मदद से जोड़ी जाती हैं।',
        'कोई भी ID फ़ोटो, नंबर या उद्देश्य वाली लाइन कभी किसी सर्वर पर upload नहीं होती और न मेमोरी के बाहर सेव होती है।',
      ],
      faqs: [
        {
          question: 'कार्ड को ठीक असली साइज़ में कैसे प्रिंट करें?',
          answer: '"Actual size (85.6 × 54 mm)" चुनें, PDF डाउनलोड करें और प्रिंटर सेटिंग में "Fit to page" के बजाय "Actual size / 100%" चुनें।',
        },
        {
          question: 'कार्ड पर "केवल [उद्देश्य] के लिए - [तारीख]" लाइन क्यों लिखें?',
          answer: 'KYC कॉपी पर खास उद्देश्य और तारीख लिखने से कॉपी गुम होने या गलत जगह इस्तेमाल होने का जोखिम कम हो जाता है।',
        },
        {
          question: 'क्या मेरे ID कार्ड के कोने या नंबर कट जाएँगे?',
          answer: 'नहीं। दोनों फ़ोटो पूरे अनुपात के साथ फ़िट की जाती हैं ताकि हर कोना, फ़ोटो, QR कोड और अंक साफ़ दिखते रहें।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या ID कार्डचा (Aadhaar, ड्रायव्हिंग लायसन्स, वोटर ID किंवा PAN) पुढचा आणि मागचा फोटो निवडा.',
        'एकाखाली एक (उभे A4) किंवा शेजारी-शेजारी (आडवे A4), मूळ आकार (85.6 × 54 mm) किंवा पानात बसणारे निवडा, मार्जिन ठरवा आणि हवी असल्यास "फक्त [कारणासाठी] - [तारीख]" अशी ओळ जोडा.',
        'लाइव्ह A4 प्रिव्ह्यू तपासा आणि प्रिंटसाठी तयार शीट PDF किंवा 300 DPI PNG म्हणून डाउनलोड करा.',
      ],
      privacyLines: [
        'तुमच्या ID कार्डचे फोटो तुमच्या browser मध्येच HTML Canvas आणि pdf-lib वापरून जोडले जातात.',
        'कोणताही ID फोटो, नंबर किंवा वापराची ओळ कधीही कोणत्याही सर्व्हरवर upload होत नाही किंवा मेमरीबाहेर सेव्ह होत नाही.',
      ],
      faqs: [
        {
          question: 'कार्ड अचूक मूळ आकारात कसे प्रिंट करावे?',
          answer: '"Actual size (85.6 × 54 mm)" निवडा, PDF डाउनलोड करा आणि प्रिंटर डायलॉगमध्ये "Fit to page" ऐवजी "Actual size / 100%" निवडा.',
        },
        {
          question: 'कार्डवर "फक्त [कारणासाठी] - [तारीख]" ओळ का लिहावी?',
          answer: 'KYC प्रतीवर ठराविक कारण आणि तारीख लिहिल्याने ती प्रत हरवल्यास किंवा इतरत्र वापरली गेल्यास गैरवापर टाळण्यास मदत होते.',
        },
        {
          question: 'माझ्या ID कार्डचे कोपरे किंवा नंबर कापले जातील का?',
          answer: 'नाही. दोन्ही फोटो मूळ प्रमाण राखून बसवले जातात, त्यामुळे प्रत्येक कोपरा, फोटो, QR कोड आणि अंक स्पष्ट दिसतात.',
        },
      ],
    },
  },
  '/image/passport-photo-sheet': {
    steps: [
      'Choose one clear portrait photo and drag or zoom inside the frame to center your face.',
      'Select a preset size (35×45 mm, 2×2 inch, 35×35 mm, 25×35 mm) or enter custom millimetre dimensions. Check the size your form requires.',
      'Pick a 4×6 inch or A4 sheet with 6, 8, or 12 copies, toggle cut guides if needed, and download at 300 DPI as PDF or PNG.',
    ],
    privacyLines: [
      'Cropping, 300 DPI sheet rendering, and PDF generation run strictly inside your browser using Canvas and pdf-lib.',
      'Your portrait photo never leaves your device or touches an external server.',
    ],
    faqs: [
      {
        question: 'Which photo size should I pick?',
        answer: 'Check the size your form requires. 35 × 45 mm is common for Indian passports and many forms, while 2 × 2 inch (50.8 × 50.8 mm) is used for US visas and OCI applications.',
      },
      {
        question: 'Why do 12 copies of 2×2 inch not fit on a 4×6 inch sheet?',
        answer: 'A 4×6 inch sheet is physically 101.6 × 152.4 mm, which holds at most 6 true-size 2×2 inch (50.8 × 50.8 mm) photos. Switch to A4 to print 8 or 12 copies without shrinking them.',
      },
      {
        question: 'How do I make sure printed copies match exact millimetre dimensions?',
        answer: 'Download as PDF and print at "Actual size / 100%" (disable "Scale to fit" or "Borderless scaling") so every tile stays true to its millimetre measurements.',
      },
    ],
    hi: {
      steps: [
        'एक साफ़ पोर्ट्रेट फ़ोटो चुनें और फ़्रेम के अंदर खींचकर या ज़ूम करके चेहरे को बीच में सेट करें।',
        'तैयार साइज़ (35×45 mm, 2×2 इंच, 35×35 mm, 25×35 mm) चुनें या मिलीमीटर में खुद नाप लिखें। अपने फ़ॉर्म की ज़रूरत के अनुसार साइज़ जाँच लें।',
        '6, 8 या 12 कॉपी के साथ 4×6 इंच या A4 शीट चुनें, चाहें तो काटने की लाइनें चालू करें और 300 DPI पर PDF या PNG डाउनलोड करें।',
      ],
      privacyLines: [
        'क्रॉपिंग, 300 DPI शीट बनाना और PDF तैयार करना पूरी तरह आपके browser में Canvas और pdf-lib से होता है।',
        'आपकी फ़ोटो कभी आपके डिवाइस से बाहर नहीं जाती और न किसी बाहरी सर्वर तक पहुँचती है।',
      ],
      faqs: [
        {
          question: 'मुझे किस साइज़ की फ़ोटो चुननी चाहिए?',
          answer: 'अपने फ़ॉर्म के निर्देश देखें। भारतीय पासपोर्ट और कई फ़ॉर्म में 35 × 45 mm चलता है, जबकि US वीज़ा और OCI आवेदन में 2 × 2 इंच (50.8 × 50.8 mm) माँगा जाता है।',
        },
        {
          question: '4×6 इंच शीट पर 2×2 इंच की 12 कॉपी क्यों नहीं आ पातीं?',
          answer: '4×6 इंच शीट असल में 101.6 × 152.4 mm की होती है, जिसमें पूरे साइज़ की 2×2 इंच (50.8 × 50.8 mm) की ज़्यादा से ज़्यादा 6 फ़ोटो ही आती हैं। छोटा किए बिना 8 या 12 कॉपी प्रिंट करने के लिए A4 चुनें।',
        },
        {
          question: 'प्रिंट करने पर मिलीमीटर का नाप बिल्कुल सही कैसे रहेगा?',
          answer: 'PDF डाउनलोड करें और प्रिंटर में "Actual size / 100%" चुनकर प्रिंट करें ("Scale to fit" या "Borderless scaling" बंद रखें) ताकि हर फ़ोटो असली नाप की रहे।',
        },
      ],
    },
    mr: {
      steps: [
        'एक स्पष्ट पोर्ट्रेट फोटो निवडा आणि फ्रेममध्ये ओढून किंवा झूम करून चेहरा मध्यभागी बसवा.',
        'तयार आकार (35×45 mm, 2×2 इंच, 35×35 mm, 25×35 mm) निवडा किंवा मिलीमीटरमध्ये स्वतः माप टाका. तुमच्या फॉर्मची आवश्यकता तपासून घ्या.',
        '6, 8 किंवा 12 प्रतींसह 4×6 इंच किंवा A4 शीट निवडा, हव्या असल्यास कापण्याच्या रेषा चालू करा आणि 300 DPI वर PDF किंवा PNG डाउनलोड करा.',
      ],
      privacyLines: [
        'क्रॉपिंग, 300 DPI शीट तयार करणे आणि PDF बनवणे पूर्णपणे तुमच्या browser मध्ये Canvas आणि pdf-lib वापरून होते.',
        'तुमचा फोटो कधीही तुमच्या डिवाइसबाहेर जात नाही किंवा बाहेरील सर्व्हरवर पोहोचत नाही.',
      ],
      faqs: [
        {
          question: 'मी कोणता फोटो आकार निवडावा?',
          answer: 'तुमच्या फॉर्मला कोणता आकार हवा ते तपासा. भारतीय पासपोर्ट आणि अनेक फॉर्मसाठी 35 × 45 mm वापरतात, तर US व्हिसा आणि OCI अर्जासाठी 2 × 2 इंच (50.8 × 50.8 mm) वापरतात.',
        },
        {
          question: '4×6 इंच शीटवर 2×2 इंचाच्या 12 प्रती का बसत नाहीत?',
          answer: '4×6 इंच शीट प्रत्यक्षात 101.6 × 152.4 mm असते, ज्यात खऱ्या आकाराच्या 2×2 इंच (50.8 × 50.8 mm) च्या जास्तीत जास्त 6 प्रतीच बसतात. लहान न करता 8 किंवा 12 प्रतींसाठी A4 निवडा.',
        },
        {
          question: 'प्रिंट केलेल्या प्रती अचूक मिलीमीटर आकारात कशा येतील?',
          answer: 'PDF म्हणून डाउनलोड करा आणि "Actual size / 100%" वर प्रिंट करा ("Scale to fit" किंवा "Borderless scaling" बंद ठेवा), म्हणजे प्रत्येक फोटो अचूक मापात राहील.',
        },
      ],
    },
  },
  '/image/screenshot-splitter': {
    steps: [
      'Choose a tall scrolling screenshot or wide image (PNG, JPG, or WebP). Direction is detected automatically and can be switched between Vertical and Horizontal.',
      'Split by an equal number of parts (2–50) or by a fixed tile height/width in pixels, checking the dashed cut lines in the preview.',
      'Choose PNG or JPG tiles and download everything as a ZIP archive or as a multi-page A4 PDF with auto, portrait, or landscape pages.',
    ],
    privacyLines: [
      'Image slicing, ZIP creation, and multi-page A4 PDF generation run strictly inside your browser using Canvas, JSZip, and pdf-lib.',
      'Your screenshots and images never leave your device or touch any external server.',
    ],
    faqs: [
      {
        question: 'When should I split by equal parts vs tile height?',
        answer: 'Use equal parts when you want a fixed number of slides or pages (for example 4 carousel panels or 3 equal strips). Use tile height/width when you want each slice to match a specific pixel size, with the last tile holding any remainder.',
      },
      {
        question: 'Should I choose PNG or JPG?',
        answer: 'Choose PNG for screenshots, chats, invoices, or text-heavy pages so lettering stays razor sharp. Choose JPG if you want a smaller ZIP or PDF file for photographic banners.',
      },
      {
        question: 'How are vertical tiles placed on A4 PDF pages?',
        answer: 'Each tile gets its own A4 page, scaled proportionally to fit inside your chosen margin without cropping. Vertical tiles align to the top margin so scrolling screenshots read naturally from page to page.',
      },
    ],
    hi: {
      steps: [
        'कोई लंबा स्क्रॉलिंग स्क्रीनशॉट या चौड़ी इमेज (PNG, JPG या WebP) चुनें। काटने की दिशा अपने-आप तय होती है और आप Vertical या Horizontal बदल सकते हैं।',
        'बराबर हिस्सों की संख्या (2–50) या पिक्सल में तय ऊँचाई/चौड़ाई चुनें, और प्रीव्यू में डॉटेड कट लाइनें देखें।',
        'PNG या JPG फ़ॉर्मेट चुनें और सभी हिस्से ZIP आर्काइव या ऑटो, पोर्ट्रेट व लैंडस्केप पेजों वाले मल्टी-पेज A4 PDF में डाउनलोड करें।',
      ],
      privacyLines: [
        'इमेज के टुकड़े करना, ZIP बनाना और मल्टी-पेज A4 PDF तैयार करना पूरी तरह आपके browser में Canvas, JSZip और pdf-lib से होता है।',
        'आपके स्क्रीनशॉट और फ़ोटो कभी आपके डिवाइस से बाहर नहीं जाते और न किसी बाहरी सर्वर तक पहुँचते हैं।',
      ],
      faqs: [
        {
          question: 'बराबर हिस्से चुनना कब सही है और पिक्सल ऊँचाई कब?',
          answer: 'जब आपको तय संख्या में स्लाइड या पेज चाहिए (जैसे 4 कैरोसेल पैनल या 3 बराबर पट्टियाँ) तब बराबर हिस्से चुनें। जब हर टुकड़ा तय पिक्सल माप का चाहिए तब ऊँचाई/चौड़ाई चुनें — बचा हिस्सा आखिरी टुकड़े में रहता है।',
        },
        {
          question: 'PNG चुनना चाहिए या JPG?',
          answer: 'स्क्रीनशॉट, चैट, बिल या ज़्यादा text वाले पेजों के लिए PNG चुनें ताकि अक्षर बिल्कुल साफ़ रहें। फ़ोटो वाले बैनर की छोटी ZIP या PDF file के लिए JPG चुनें।',
        },
        {
          question: 'A4 PDF पेजों पर खड़े टुकड़े कैसे रखे जाते हैं?',
          answer: 'हर टुकड़े को अलग A4 पेज मिलता है, जो बिना कटे आपके चुने हुए मार्जिन के अंदर समान अनुपात में फ़िट होता है। खड़े हिस्से ऊपर के मार्जिन से जुड़ते हैं ताकि लंबा स्क्रीनशॉट एक पेज से दूसरे पेज तक आसानी से पढ़ा जाए।',
        },
      ],
    },
    mr: {
      steps: [
        'उंच स्क्रोलिंग स्क्रीनशॉट किंवा रुंद इमेज (PNG, JPG किंवा WebP) निवडा. दिशा आपोआप ओळखली जाते आणि ती Vertical किंवा Horizontal मध्ये बदलता येते.',
        'समान भागांची संख्या (2–50) किंवा पिक्सेलमधील ठराविक उंची/रुंदी ठरवा आणि प्रिव्ह्यूमधील तुटक रेषा पहा.',
        'PNG किंवा JPG भाग निवडा आणि सर्व काही ZIP किंवा ऑटो, उभ्या व आडव्या पानांच्या मल्टी-पेज A4 PDF मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'इमेज कापणे, ZIP बनवणे आणि मल्टी-पेज A4 PDF तयार करणे पूर्णपणे तुमच्या browser मध्ये Canvas, JSZip आणि pdf-lib वापरून होते.',
        'तुमचे स्क्रीनशॉट आणि इमेजेस कधीही तुमच्या डिवाइसबाहेर जात नाहीत किंवा कोणत्याही बाहेरील सर्व्हरवर पोहोचत नाहीत.',
      ],
      faqs: [
        {
          question: 'समान भाग आणि पिक्सेल उंची यापैकी कधी काय निवडावे?',
          answer: 'ठराविक संख्येच्या स्लाइड्स किंवा पाने हवी असल्यास (उदा. 4 पॅनेल किंवा 3 समान पट्ट्या) समान भाग वापरा. प्रत्येक तुकडा ठराविक पिक्सेल मापाचा हवा असल्यास उंची/रुंदी निवडा — उरलेला भाग शेवटच्या तुकड्यात येतो.',
        },
        {
          question: 'PNG निवडावे की JPG?',
          answer: 'स्क्रीनशॉट्स, चॅट्स, बिले किंवा मजकूर असलेल्या पानांसाठी PNG निवडा म्हणजे अक्षरे अगदी स्पष्ट राहतील. फोटोंच्या बॅनरसाठी लहान ZIP किंवा PDF file हवी असल्यास JPG निवडा.',
        },
        {
          question: 'उभे भाग A4 PDF पानांवर कसे बसवले जातात?',
          answer: 'प्रत्येक तुकड्याला स्वतंत्र A4 पान मिळते आणि कोणतीही कापछाट न करता तुमच्या निवडलेल्या मार्जिनमध्ये ते प्रमाणबद्ध बसते. उभे भाग वरच्या मार्जिनला जुळतात जेणेकरून लांब स्क्रीनशॉट सलग वाचता येतो.',
        },
      ],
    },
  },
  '/image/remove-background': {
    steps: [
      'Click Download model to cache the local Xenova/modnet model and ONNX Runtime in your browser (~20–23 MB, stored under toolkit-models-v1).',
      'Choose a portrait or photo of a person (images are automatically resized to at most 1024 px for smooth local processing).',
      'Click Remove background, preview the transparent result on the checkerboard, and download as a PNG.',
    ],
    privacyLines: [
      'The AI model runs strictly inside a browser Web Worker using self-hosted files under /models/ and /ort/ with remote downloads disabled.',
      'Your photos never leave your device, and no third-party CDNs or Hugging Face servers are contacted.',
    ],
    faqs: [
      {
        question: 'What types of photos work best?',
        answer: 'Best for people and portraits. Because the lightweight MODNet model is trained for portrait matting, complex objects or products may have rough edges.',
      },
      {
        question: 'Is the model downloaded every time I visit the site?',
        answer: 'No. It is only downloaded when you click "Download model" and cached under "toolkit-models-v1" so future visits work immediately (and app updates do not wipe it). It is never precached during normal site visits.',
      },
      {
        question: 'Why are images resized to 1024 px before removing the background?',
        answer: 'Resizing the longest edge to 1024 px keeps memory use and processing time practical on laptops and mobile phones, while WebGPU acceleration is used when supported with automatic WASM fallback.',
      },
    ],
    hi: {
      steps: [
        'पहली बार मॉडल डाउनलोड बटन पर क्लिक करके लोकल MODNet मॉडल (~20–23 MB) अपने browser में सेव करें।',
        'किसी व्यक्ति या पोर्ट्रेट की फ़ोटो चुनें (आसान प्रोसेसिंग के लिए बड़ी फ़ोटो अपने-आप 1024 px तक छोटी हो जाती है)।',
        'बैकग्राउंड हटाएँ, चेकरबोर्ड पर पारदर्शी प्रीव्यू देखें और PNG में डाउनलोड करें।',
      ],
      privacyLines: [
        'AI मॉडल आपके browser के अंदर Web Worker में चलता है और इसी साइट पर होस्ट की गई files इस्तेमाल करता है।',
        'आपकी फ़ोटो डिवाइस से बाहर नहीं जाती और किसी बाहरी सर्वर या CDN से संपर्क नहीं होता।',
      ],
      faqs: [
        {
          question: 'किस तरह की फ़ोटो पर सबसे अच्छा रिज़ल्ट मिलता है?',
          answer: 'यह टूल लोगों और पोर्ट्रेट फ़ोटो के लिए सबसे अच्छा काम करता है। मॉडल हल्का और पोर्ट्रेट के लिए बना है, इसलिए बाकी चीज़ों या प्रोडक्ट के किनारे थोड़े रफ़ दिख सकते हैं।',
        },
        {
          question: 'क्या हर बार साइट खोलने पर मॉडल डाउनलोड होगा?',
          answer: 'नहीं। मॉडल केवल आपके क्लिक करने पर डाउनलोड होता है और browser के कैश में सेव रहता है, इसलिए अगली बार तुरंत काम करता है।',
        },
        {
          question: 'बैकग्राउंड हटाने से पहले फ़ोटो 1024 px क्यों की जाती है?',
          answer: 'ऐसा करने से फ़ोन और लैपटॉप की मेमोरी ज़्यादा नहीं भरती और काम जल्दी पूरा होता है। सपोर्ट होने पर WebGPU, वरना WASM का उपयोग होता है।',
        },
      ],
    },
    mr: {
      steps: [
        'पहिल्यांदा मॉडेल डाउनलोड बटणावर क्लिक करून लोकल MODNet मॉडेल (~20–23 MB) तुमच्या browser मध्ये सेव्ह करा.',
        'माणसाचा किंवा पोर्ट्रेट फोटो निवडा (सोप्या प्रोसेसिंगसाठी मोठा फोटो आपोआप 1024 px पर्यंत लहान होतो).',
        'बॅकग्राउंड काढा, चेकरबोर्डवर पारदर्शक प्रिव्ह्यू पहा आणि PNG मध्ये डाउनलोड करा.',
      ],
      privacyLines: [
        'AI मॉडेल तुमच्या browser मधील Web Worker मध्ये चालतं आणि या साइटवरच ठेवलेल्या files वापरतं.',
        'तुमचा फोटो डिवाइसच्या बाहेर जात नाही आणि कोणत्याही बाहेरच्या सर्व्हर किंवा CDN शी संपर्क होत नाही.',
      ],
      faqs: [
        {
          question: 'कोणत्या प्रकारच्या फोटोवर सर्वात चांगलं काम होतं?',
          answer: 'हा टूल माणसांच्या आणि पोर्ट्रेट फोटोवर सर्वात चांगला चालतो. मॉडेल हलकं आणि पोर्ट्रेटसाठी बनवलं असल्यामुळे इतर वस्तू किंवा प्रॉडक्टच्या कडा थोड्या खरबरीत दिसू शकतात.',
        },
        {
          question: 'प्रत्येक वेळी साइट उघडल्यावर मॉडेल डाउनलोड होतं का?',
          answer: 'नाही. मॉडेल फक्त तुम्ही क्लिक केल्यावर डाउनलोड होतं आणि browser कॅशमध्ये सेव्ह राहतं, त्यामुळे पुढच्या वेळी लगेच चालतं.',
        },
        {
          question: 'बॅकग्राउंड काढण्याआधी फोटो 1024 px का केला जातो?',
          answer: 'असं केल्यामुळे फोन आणि लॅपटॉपची मेमरी जास्त भरत नाही आणि काम लवकर होतं. सपोर्ट असेल तेव्हा WebGPU, नाहीतर WASM वापरलं जातं.',
        },
      ],
    },
  },
  '/image/metadata': {
    steps: [
      'Drop a JPG, PNG, or WebP photo to inspect readable EXIF, camera, and GPS tags.',
      'Pick an output format (PNG, JPG, or WebP) and quality setting.',
      'Re-encode via Canvas and download the cleaned image.',
    ],
    privacyLines: [
      'EXIF parsing and Canvas re-encoding happen strictly inside browser memory.',
      'Your photos and any embedded GPS coordinates never leave your device.',
    ],
    faqs: [
      {
        question: 'How does metadata removal work?',
        answer: 'The image pixels are drawn onto a fresh HTML Canvas and re-encoded, stripping EXIF, GPS, XMP, IPTC, and text chunks.',
      },
      {
        question: 'Does re-encoding remove everything from a file?',
        answer: 'Standard metadata blocks are stripped, though visual information inside the pixels themselves (such as visible timestamps or watermarks) stays.',
      },
      {
        question: 'Will my photo turn sideways after stripping EXIF orientation?',
        answer: 'No. Orientation is baked into the exported pixel layout so the cleaned photo stays upright.',
      },
    ],
    hi: {
      steps: [
        'JPG, PNG या WebP फ़ोटो डालें और उसमें छुपी EXIF, कैमरे और GPS जानकारी देखें।',
        'नई file का फ़ॉर्मेट (PNG, JPG या WebP) और quality चुनें।',
        'Canvas से दोबारा बनाकर साफ़ की गई फ़ोटो डाउनलोड करें।',
      ],
      privacyLines: [
        'EXIF जाँचने और नई फ़ोटो बनाने का पूरा काम आपके browser की मेमोरी में होता है।',
        'आपकी फ़ोटो और उसकी GPS location कभी डिवाइस से बाहर नहीं जाती।',
      ],
      faqs: [
        {
          question: 'फ़ोटो से जानकारी हटाने का काम कैसे होता है?',
          answer: 'फ़ोटो के पिक्सल एक नए HTML Canvas पर बनाए जाते हैं और दोबारा सेव किए जाते हैं, जिससे EXIF, GPS, XMP और IPTC डेटा हट जाता है।',
        },
        {
          question: 'क्या इससे फ़ोटो में दिखने वाली तारीख या वॉटरमार्क भी हट जाते हैं?',
          answer: 'नहीं। केवल फ़ोटो के अंदर छुपा डेटा हटता है। जो जानकारी फ़ोटो के ऊपर तस्वीर में दिखती है, वह वहीं रहती है।',
        },
        {
          question: 'EXIF हटाने के बाद क्या मेरी फ़ोटो टेढ़ी हो जाएगी?',
          answer: 'नहीं। सही दिशा (orientation) पहले ही पिक्सल में सेव हो जाती है, इसलिए साफ़ की गई फ़ोटो सीधी ही रहती है।',
        },
      ],
    },
    mr: {
      steps: [
        'JPG, PNG किंवा WebP फोटो निवडा आणि त्यातील लपलेली EXIF, कॅमेरा आणि GPS माहिती पहा.',
        'नवीन file चा फॉरमॅट (PNG, JPG किंवा WebP) आणि quality निवडा.',
        'Canvas वरून पुन्हा तयार करून स्वच्छ केलेला फोटो डाउनलोड करा.',
      ],
      privacyLines: [
        'EXIF तपासण्याचं आणि नवीन फोटो तयार करण्याचं सगळं काम तुमच्या browser मेमरीमध्ये होतं.',
        'तुमचा फोटो आणि त्याची GPS location कधीही डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'फोटोमधून माहिती कशी काढली जाते?',
          answer: 'फोटोचे पिक्सेल एका नवीन HTML Canvas वर काढून पुन्हा सेव्ह केले जातात, त्यामुळे EXIF, GPS, XMP आणि IPTC डेटा निघून जातो.',
        },
        {
          question: 'याने फोटोवर दिसणारी तारीख किंवा वॉटरमार्कही निघतो का?',
          answer: 'नाही. फक्त फोटोच्या आत लपलेला डेटा निघतो. जी माहिती थेट फोटोवर चित्रात दिसते, ती तशीच राहते.',
        },
        {
          question: 'EXIF काढल्यावर माझा फोटो वाकडा होईल का?',
          answer: 'नाही. फोटोची योग्य दिशा (orientation) आधीच पिक्सेलमध्ये सेव्ह होते, त्यामुळे स्वच्छ केलेला फोटो सरळच राहतो.',
        },
      ],
    },
  },
  '/image/blur': {
    steps: [
      'Choose a JPG, PNG, WebP, or BMP image from your device.',
      'Select Blur, Pixelate, or Solid black, then drag rectangles over the areas you want to hide.',
      'Drag boxes to reposition, use Undo or Remove box as needed, pick an output format, and click Apply & download.',
    ],
    privacyLines: [
      'All drawing, blurring, pixelation, black-out rendering, and image exports run locally on browser Canvas.',
      'Re-encoding through Canvas also strips original EXIF metadata, and your image never leaves your device.',
    ],
    faqs: [
      {
        question: 'Is blur safe for hiding passwords, IDs, or private numbers?',
        answer: 'No. Blur and pixelation are weaker than a solid black block because blurred text or faces can sometimes be guessed or partially recovered. Always use Solid black for sensitive information.',
      },
      {
        question: 'Does the download keep my image’s original resolution?',
        answer: 'Yes. The live preview scales large images to fit smoothly on screen, while the exported file renders every box at full original pixel dimensions.',
      },
      {
        question: 'Does this work with touch screens on phones and tablets?',
        answer: 'Yes. Pointer events with touch-action disabled on the canvas let you draw and move rectangles smoothly with a finger without scrolling the page.',
      },
    ],
    hi: {
      steps: [
        'अपने डिवाइस से कोई JPG, PNG, WebP या BMP फ़ोटो चुनें।',
        'ब्लर, पिक्सल या ठोस काला बॉक्स चुनें, फिर फ़ोटो पर छिपाने वाली जगह पर बॉक्स खींचें।',
        'बॉक्स को खिसकाकर सही सेट करें, PNG या JPG फ़ॉर्मेट चुनें और डाउनलोड करें।',
      ],
      privacyLines: [
        'बॉक्स बनाना, ब्लर या काला करना और नई फ़ोटो सेव करना सीधे आपके browser में होता है।',
        'दोबारा सेव करने से पुरानी EXIF जानकारी भी हट जाती है और फ़ोटो डिवाइस से बाहर नहीं जाती।',
      ],
      faqs: [
        {
          question: 'चेतावनी: क्या पासवर्ड, नंबर या ID छिपाने के लिए ब्लर सुरक्षित है?',
          answer: 'नहीं। ब्लर या पिक्सल किए गए अक्षर कभी-कभी पढ़े जा सकते हैं। पासवर्ड, Aadhaar, PAN या बैंक नंबर के लिए हमेशा ठोस काला बॉक्स (Solid black) चुनें।',
        },
        {
          question: 'क्या डाउनलोड की गई फ़ोटो असली साइज़ जितनी साफ़ रहती है?',
          answer: 'हाँ। स्क्रीन पर प्रीव्यू फ़िट दिखता है, लेकिन डाउनलोड होने वाली फ़ोटो पूरे असली रिज़ॉल्यूशन में बनती है।',
        },
        {
          question: 'सुझाव: क्या यह फ़ोन और टैबलेट की टच स्क्रीन पर भी चलता है?',
          answer: 'हाँ। फ़ोटो पर उँगली से बॉक्स खींचते समय पेज ऊपर-नीचे नहीं खिसकता, इसलिए मोबाइल पर भी आसानी से चलता है।',
        },
      ],
    },
    mr: {
      steps: [
        'तुमच्या डिवाइसवरून कोणताही JPG, PNG, WebP किंवा BMP फोटो निवडा.',
        'ब्लर, पिक्सेल किंवा काळा बॉक्स निवडा आणि लपवायच्या भागावर बोटाने किंवा माउसने चौकोन काढा.',
        'बॉक्स सरकवून नीट बसवा, PNG किंवा JPG फॉरमॅट निवडा आणि डाउनलोड करा.',
      ],
      privacyLines: [
        'चौकोन काढणं, ब्लर किंवा काळा करणं आणि नवीन फोटो सेव्ह करणं हे सगळं थेट तुमच्या browser मध्ये होतं.',
        'पुन्हा सेव्ह केल्यामुळे जुनी EXIF माहितीही निघून जाते आणि फोटो डिवाइसच्या बाहेर जात नाही.',
      ],
      faqs: [
        {
          question: 'चेतावणी: पासवर्ड, नंबर किंवा ID लपवण्यासाठी ब्लर सुरक्षित आहे का?',
          answer: 'नाही. ब्लर किंवा पिक्सेल केलेला भाग कधीकधी ओळखता येऊ शकतो. पासवर्ड, Aadhaar, PAN किंवा बँक नंबरसाठी नेहमी काळा बॉक्स (Solid black) वापरा.',
        },
        {
          question: 'डाउनलोड केलेल्या फोटोची मूळ स्पष्टता टिकून राहते का?',
          answer: 'हो. स्क्रीनवर प्रिव्ह्यू लहान दिसला तरी डाउनलोड होणारा फोटो मूळ पूर्ण आकारात तयार होतो.',
        },
        {
          question: 'टीप: हे फोन आणि टॅबलेटच्या टच स्क्रीनवर चालतं का?',
          answer: 'हो. फोटोवर बोटाने चौकोन काढताना पान वर-खाली हलत नाही, त्यामुळे फोनवरही सहज वापरता येतं.',
        },
      ],
    },
  },
};
