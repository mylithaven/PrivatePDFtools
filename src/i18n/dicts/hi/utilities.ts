import type { TranslationKey } from '../../en';

export const hiUtilities: Partial<Record<TranslationKey, string>> = {
  // ZIP Create & Extract
  'zipTool.title': 'ZIP बनाएँ व खोलें',
  'zipTool.description':
    'कई फ़ाइलों से ZIP बनाएँ या किसी ZIP को खोलकर उसकी फ़ाइलें देखें व डाउनलोड करें—पूरी तरह आपके ब्राउज़र में, बिना अपलोड किए।',
  'zipTool.encryptedNoticeTitle': 'पासवर्ड वाली ZIP फ़ाइलें सपोर्ट नहीं होतीं।',
  'zipTool.encryptedNoticeBody':
    'ब्राउज़र मेमोरी में सिर्फ़ बिना पासवर्ड वाली सामान्य ZIP फ़ाइलें ही बनाई या खोली जा सकती हैं।',
  'zipTool.modeAriaLabel': 'ZIP टूल मोड',
  'zipTool.mode.create': 'ZIP बनाएँ',
  'zipTool.mode.open': 'ZIP खोलें',
  'zipTool.create.dropzoneLabel': 'ZIP बनाने के लिए फ़ाइलें चुनें',
  'zipTool.create.dropzoneHint':
    'किसी भी तरह की कई फ़ाइलें चुनें या खींचकर छोड़ें—ये आपके ब्राउज़र में ही रहती हैं।',
  'zipTool.create.selectedOne': '{count} फ़ाइल चुनी गई',
  'zipTool.create.selectedMany': '{count} फ़ाइलें चुनी गईं',
  'zipTool.removeFileAria': '{name} हटाएँ',
  'zipTool.create.archiveNameLabel': 'ZIP फ़ाइल का नाम',
  'zipTool.create.compressionLabel': 'कंप्रेशन',
  'zipTool.create.compressionAriaLabel': 'ZIP कंप्रेशन मोड',
  'zipTool.create.compressionDeflate': 'सामान्य (Deflate)',
  'zipTool.create.compressionStore': 'स्टोर (तेज़)',
  'zipTool.create.errorWithReason': 'ZIP नहीं बन सकी: {reason}',
  'zipTool.create.errorGeneric': 'ब्राउज़र मेमोरी में ZIP नहीं बन सकी।',
  'zipTool.create.actionCreating': 'ZIP बन रही है… {progress}%',
  'zipTool.create.actionCreate': 'ZIP बनाएँ',
  'zipTool.create.download': '{name} डाउनलोड करें',
  'zipTool.open.dropzoneLabel': 'खोलने के लिए ZIP फ़ाइल चुनें',
  'zipTool.open.dropzoneHint':
    'अंदर की फ़ाइलें देखें और अलग-अलग फ़ाइलें सीधे ब्राउज़र से डाउनलोड करें।',
  'zipTool.open.reading': 'ZIP फ़ाइल पढ़ी जा रही है…',
  'zipTool.open.errorEncrypted':
    'यह ZIP नहीं खुल सकी। पासवर्ड लगी या एन्क्रिप्टेड ZIP फ़ाइलें सपोर्ट नहीं होतीं।',
  'zipTool.open.errorRead':
    'यह ZIP फ़ाइल पढ़ी नहीं जा सकी। शायद फ़ाइल खराब है या इसका फ़ॉर्मेट सपोर्ट नहीं है।',
  'zipTool.open.errorNotFound': 'ZIP के अंदर “{name}” फ़ाइल नहीं मिली।',
  'zipTool.open.errorExtractEncrypted':
    '“{name}” निकाली नहीं जा सकी। पासवर्ड लगी ZIP फ़ाइलें सपोर्ट नहीं होतीं।',
  'zipTool.open.errorExtract': '“{name}” निकाली नहीं जा सकी।',
  'zipTool.open.empty': 'इस ZIP फ़ाइल में कोई फ़ाइल नहीं है।',
  'zipTool.open.countOne': 'ZIP के अंदर {count} फ़ाइल',
  'zipTool.open.countMany': 'ZIP के अंदर {count} फ़ाइलें',
  'zipTool.open.clickToDownload': 'डाउनलोड करने के लिए किसी भी फ़ाइल पर क्लिक करें',
  'zipTool.open.saving': 'सेव हो रहा है…',
  'zipTool.open.download': 'डाउनलोड',
  'zipTool.mode.extract': 'निकालें (Extract)',
  'zipTool.extract.dropzoneLabel': 'निकालने के लिए ZIP फ़ाइल चुनें',
  'zipTool.extract.dropzoneHint':
    'फ़ोल्डर ट्री देखें, फ़ाइलें चुनें, नई ZIP सेव करें, अलग-अलग डाउनलोड करें, या किसी दूसरे टूल में भेजें। पासवर्ड लगी ZIP फ़ाइलें सपोर्ट नहीं होतीं।',
  'zipTool.extract.limitsNote':
    'सुरक्षा सीमाएँ: अधिकतम 2,000 फ़ाइलें/फ़ोल्डर और अनज़िप होने पर 1 GB (300 MB से ऊपर चेतावनी)। अंदर की ZIP फ़ाइलों को एकल फ़ाइल के रूप में रखा जाता है और कभी खोला नहीं जाता।',
  'zipTool.extract.sendToTool': 'चुनी हुई फ़ाइलें टूल में भेजें',
  'zipTool.extract.downloadSeparate': 'चुनी हुई फ़ाइलें अलग-अलग डाउनलोड करें',
  'zipTool.extract.downloadedSeparateOne': '1 फ़ाइल का डाउनलोड शुरू किया गया।',
  'zipTool.extract.downloadedSeparateMany': '{count} फ़ाइलों के अलग-अलग डाउनलोड शुरू किए गए।',
  'zipTool.extract.workingSeparate': 'अलग-अलग डाउनलोड तैयार किए जा रहे हैं…',

  // Word & Character Counter
  'wordCounter.title': 'शब्द और अक्षर गिनती (Word Counter)',
  'wordCounter.description':
    'शब्द, अक्षर, वाक्य और पैराग्राफ़ गिनें, टेक्स्ट का केस बदलें, फालतू स्पेस हटाएँ और फ़ॉर्म की आम सीमाएँ जाँचें—सब ब्राउज़र में ही।',
  'wordCounter.stat.words': 'शब्द',
  'wordCounter.stat.characters': 'अक्षर',
  'wordCounter.stat.noSpaces': 'बिना स्पेस',
  'wordCounter.stat.sentences': 'वाक्य',
  'wordCounter.stat.paragraphs': 'पैराग्राफ़',
  'wordCounter.stat.lines': 'लाइनें',
  'wordCounter.stat.readTime': 'पढ़ने का समय',
  'wordCounter.readTimeValue': '~{minutes} मिनट',
  'wordCounter.readTimeZero': '0 मिनट',
  'wordCounter.inputLabel': 'अपना टेक्स्ट पेस्ट करें या लिखें',
  'wordCounter.inputPlaceholder':
    'अपना निबंध, आवेदन का जवाब, कैप्शन या नोट यहाँ पेस्ट करें…',
  'wordCounter.action.uppercase': 'UPPERCASE',
  'wordCounter.action.lowercase': 'lowercase',
  'wordCounter.action.titleCase': 'Title Case',
  'wordCounter.action.cleanSpaces': 'फालतू स्पेस हटाएँ',
  'wordCounter.action.copy': 'टेक्स्ट कॉपी करें',
  'wordCounter.action.copied': 'कॉपी हो गया',
  'wordCounter.limitsHeading': 'आम फ़ॉर्म सीमाएँ',
  'wordCounter.limit.seoTitle': 'SEO शीर्षक',
  'wordCounter.limit.metaDesc': 'SMS / Meta विवरण',
  'wordCounter.limit.linkedinHeadline': 'LinkedIn हेडलाइन',
  'wordCounter.limit.xPost': 'X / Twitter पोस्ट',
  'wordCounter.limit.shortBio': 'छोटा फ़ॉर्म / बायो',
  'wordCounter.limit.shortAnswer': 'छोटा उत्तर',
  'wordCounter.limit.essay': 'विवरण / निबंध',
  'wordCounter.unit.chars': 'अक्षर',
  'wordCounter.unit.words': 'शब्द',
  'wordCounter.overLimit': 'सीमा से {count} {unit} ज़्यादा',
  'wordCounter.remaining': '{count} {unit} बाकी',
  'wordCounter.privacyNote':
    'सब कुछ आपके ब्राउज़र में ही रहता है—कोई भी टेक्स्ट सेव या कहीं भेजा नहीं जाता।',

  // Age Calculator
  'ageCalc.title': 'उम्र कैलकुलेटर (Age Calculator)',
  'ageCalc.description':
    'किसी भी तारीख़ पर सही उम्र (साल, महीने, दिन) निकालें और परीक्षा या नौकरी फ़ॉर्म के लिए न्यूनतम व अधिकतम उम्र जाँचें।',
  'ageCalc.dobLabel': 'जन्म तिथि',
  'ageCalc.asOnLabel': 'इस तारीख़ तक उम्र',
  'ageCalc.today': 'आज',
  'ageCalc.eligibilityHeading': 'परीक्षा / नौकरी उम्र जाँच (वैकल्पिक, सालों में)',
  'ageCalc.minAgeLabel': 'न्यूनतम उम्र (साल)',
  'ageCalc.minAgePlaceholder': 'जैसे 18',
  'ageCalc.maxAgeLabel': 'अधिकतम उम्र (साल)',
  'ageCalc.maxAgePlaceholder': 'जैसे 30',
  'ageCalc.error.invalidDob': 'कृपया सही जन्म तिथि चुनें।',
  'ageCalc.error.invalidAsOn': 'कृपया “इस तारीख़ तक उम्र” में सही तारीख़ चुनें।',
  'ageCalc.error.asOnBeforeDob':
    '“इस तारीख़ तक उम्र” की तारीख़ जन्म तिथि के बराबर या उसके बाद की होनी चाहिए।',
  'ageCalc.eligibility.invalidYears':
    'न्यूनतम और अधिकतम उम्र के लिए सही धनात्मक संख्या लिखें।',
  'ageCalc.eligibility.minGreaterThanMax':
    'न्यूनतम उम्र अधिकतम उम्र से ज़्यादा नहीं हो सकती।',
  'ageCalc.eligibility.belowMin': 'न्यूनतम उम्र ({years} साल) से कम है।',
  'ageCalc.eligibility.aboveMax': 'अधिकतम उम्र ({years} साल) से ज़्यादा है।',
  'ageCalc.eligibility.pass': 'दर्ज उम्र सीमा के अंदर है।',
  'ageCalc.result.years': 'साल',
  'ageCalc.result.months': 'महीने',
  'ageCalc.result.days': 'दिन',
  'ageCalc.totalMonths': 'कुल महीने: {count}',
  'ageCalc.totalWeeksOne': 'कुल सप्ताह: {weeks} सप्ताह, {days} दिन',
  'ageCalc.totalWeeksMany': 'कुल सप्ताह: {weeks} सप्ताह, {days} दिन',
  'ageCalc.totalDays': 'कुल दिन: {count}',
  'ageCalc.leapDayNotice':
    'लीप वर्ष की जन्म तिथि (29 फ़रवरी) मिली। महीने और दिन की गणना हर महीने और साल के सही दिनों से की गई है।',
  'ageCalc.disclaimerTitle': 'हमेशा आधिकारिक नोटिफ़िकेशन ज़रूर जाँचें।',
  'ageCalc.disclaimerBody':
    'कट-ऑफ़ तारीख़, लीप-डे जन्मदिन और श्रेणी के हिसाब से उम्र में छूट के नियम हर परीक्षा या संस्था में अलग हो सकते हैं।',
};
