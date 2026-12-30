import type { TranslationKey } from '../../en';

export const mrUtilities: Partial<Record<TranslationKey, string>> = {
  // ZIP Create & Extract
  'zipTool.title': 'ZIP बनवा व उघडा',
  'zipTool.description':
    'अनेक फाइलपासून ZIP बनवा किंवा कोणतीही ZIP उघडून त्यातील फाइल पहा व डाउनलोड करा—पूर्णपणे तुमच्या ब्राउझरमध्ये, अपलोड न करता.',
  'zipTool.encryptedNoticeTitle': 'पासवर्ड असलेल्या ZIP फाइल सपोर्ट होत नाहीत.',
  'zipTool.encryptedNoticeBody':
    'ब्राउझर मेमरीमध्ये फक्त पासवर्ड नसलेल्या सामान्य ZIP फाइलच बनवता किंवा उघडता येतात.',
  'zipTool.modeAriaLabel': 'ZIP टूल मोड',
  'zipTool.mode.create': 'ZIP बनवा',
  'zipTool.mode.open': 'ZIP उघडा',
  'zipTool.create.dropzoneLabel': 'ZIP करण्यासाठी फाइल निवडा',
  'zipTool.create.dropzoneHint':
    'कोणत्याही प्रकारच्या अनेक फाइल निवडा किंवा ड्रॅग करून सोडा—त्या तुमच्या ब्राउझरमध्येच राहतात.',
  'zipTool.create.selectedOne': '{count} फाइल निवडली',
  'zipTool.create.selectedMany': '{count} फाइल निवडल्या',
  'zipTool.removeFileAria': '{name} काढा',
  'zipTool.create.archiveNameLabel': 'ZIP फाइलचे नाव',
  'zipTool.create.compressionLabel': 'कॉम्प्रेशन',
  'zipTool.create.compressionAriaLabel': 'ZIP कॉम्प्रेशन मोड',
  'zipTool.create.compressionDeflate': 'सामान्य (Deflate)',
  'zipTool.create.compressionStore': 'स्टोर (वेगवान)',
  'zipTool.create.errorWithReason': 'ZIP बनवता आली नाही: {reason}',
  'zipTool.create.errorGeneric': 'ब्राउझर मेमरीमध्ये ZIP बनवता आली नाही.',
  'zipTool.create.actionCreating': 'ZIP बनवत आहे… {progress}%',
  'zipTool.create.actionCreate': 'ZIP बनवा',
  'zipTool.create.download': '{name} डाउनलोड करा',
  'zipTool.open.dropzoneLabel': 'उघडण्यासाठी ZIP फाइल निवडा',
  'zipTool.open.dropzoneHint':
    'आतील फाइल पहा आणि वेगवेगळ्या फाइल थेट ब्राउझरमधून डाउनलोड करा.',
  'zipTool.open.reading': 'ZIP फाइल वाचत आहे…',
  'zipTool.open.errorEncrypted':
    'ही ZIP उघडता आली नाही. पासवर्ड असलेल्या किंवा एन्क्रिप्ट केलेल्या ZIP फाइल सपोर्ट होत नाहीत.',
  'zipTool.open.errorRead':
    'ही ZIP फाइल वाचता आली नाही. फाइल खराब असू शकते किंवा तिचा फॉरमॅट सपोर्ट नाही.',
  'zipTool.open.errorNotFound': 'ZIP मध्ये “{name}” फाइल सापडली नाही.',
  'zipTool.open.errorExtractEncrypted':
    '“{name}” काढता आली नाही. पासवर्ड असलेल्या ZIP फाइल सपोर्ट होत नाहीत.',
  'zipTool.open.errorExtract': '“{name}” काढता आली नाही.',
  'zipTool.open.empty': 'या ZIP फाइलमध्ये कोणतीही फाइल नाही.',
  'zipTool.open.countOne': 'ZIP मध्ये {count} फाइल',
  'zipTool.open.countMany': 'ZIP मध्ये {count} फाइल',
  'zipTool.open.clickToDownload': 'डाउनलोड करण्यासाठी कोणत्याही फाइलवर क्लिक करा',
  'zipTool.open.saving': 'सेव्ह होत आहे…',
  'zipTool.open.download': 'डाउनलोड',
  'zipTool.mode.extract': 'काढा (Extract)',
  'zipTool.extract.dropzoneLabel': 'काढण्यासाठी ZIP फाइल निवडा',
  'zipTool.extract.dropzoneHint':
    'फोल्डर ट्री पहा, फाइल्स निवडा, नवीन ZIP सेव्ह करा, वेगवेगळ्या डाउनलोड करा, किंवा दुसऱ्या टूलमध्ये पाठवा. पासवर्ड असलेल्या ZIP फाइल्स सपोर्ट होत नाहीत.',
  'zipTool.extract.limitsNote':
    'सुरक्षा मर्यादा: कमाल 2,000 नोंदी आणि अनझिप झाल्यावर 1 GB (300 MB पेक्षा जास्त चेतावणी). आतील ZIP फाइल्स एकच फाइल म्हणून ठेवल्या जातात आणि कधीही उघडल्या जात नाहीत.',
  'zipTool.extract.sendToTool': 'निवडलेल्या फाइल्स टूलमध्ये पाठवा',
  'zipTool.extract.downloadSeparate': 'निवडलेल्या फाइल्स वेगवेगळ्या डाउनलोड करा',
  'zipTool.extract.downloadedSeparateOne': '1 फाइलचा डाउनलोड सुरू केला.',
  'zipTool.extract.downloadedSeparateMany': '{count} फाइल्सचे वेगवेगळे डाउनलोड सुरू केले.',
  'zipTool.extract.workingSeparate': 'वेगवेगळे डाउनलोड तयार केले जात आहेत…',

  // Word & Character Counter
  'wordCounter.title': 'शब्द आणि अक्षर मोजणी (Word Counter)',
  'wordCounter.description':
    'शब्द, अक्षरे, वाक्ये आणि परिच्छेद मोजा, मजकुराचा केस बदला, जादा स्पेस काढा आणि फॉर्मच्या सामान्य मर्यादा तपासा—सर्व ब्राउझरमध्येच.',
  'wordCounter.stat.words': 'शब्द',
  'wordCounter.stat.characters': 'अक्षरे',
  'wordCounter.stat.noSpaces': 'स्पेसशिवाय',
  'wordCounter.stat.sentences': 'वाक्ये',
  'wordCounter.stat.paragraphs': 'परिच्छेद',
  'wordCounter.stat.lines': 'ओळी',
  'wordCounter.stat.readTime': 'वाचण्याचा वेळ',
  'wordCounter.readTimeValue': '~{minutes} मिनिटे',
  'wordCounter.readTimeZero': '0 मिनिटे',
  'wordCounter.inputLabel': 'तुमचा मजकूर पेस्ट करा किंवा टाइप करा',
  'wordCounter.inputPlaceholder':
    'तुमचा निबंध, अर्जाचे उत्तर, कॅप्शन किंवा नोंद येथे पेस्ट करा…',
  'wordCounter.action.uppercase': 'UPPERCASE',
  'wordCounter.action.lowercase': 'lowercase',
  'wordCounter.action.titleCase': 'Title Case',
  'wordCounter.action.cleanSpaces': 'जादा स्पेस काढा',
  'wordCounter.action.copy': 'मजकूर कॉपी करा',
  'wordCounter.action.copied': 'कॉपी झाले',
  'wordCounter.limitsHeading': 'सामान्य फॉर्म मर्यादा',
  'wordCounter.limit.seoTitle': 'SEO शीर्षक',
  'wordCounter.limit.metaDesc': 'SMS / Meta वर्णन',
  'wordCounter.limit.linkedinHeadline': 'LinkedIn हेडलाइन',
  'wordCounter.limit.xPost': 'X / Twitter पोस्ट',
  'wordCounter.limit.shortBio': 'लहान फॉर्म / बायो',
  'wordCounter.limit.shortAnswer': 'थोडक्यात उत्तर',
  'wordCounter.limit.essay': 'निवेदन / निबंध',
  'wordCounter.unit.chars': 'अक्षरे',
  'wordCounter.unit.words': 'शब्द',
  'wordCounter.overLimit': 'मर्यादेपेक्षा {count} {unit} जास्त',
  'wordCounter.remaining': '{count} {unit} शिल्लक',
  'wordCounter.privacyNote':
    'सर्व काही तुमच्या ब्राउझरमध्येच राहते—कोणताही मजकूर सेव्ह किंवा कुठेही पाठवला जात नाही.',

  // Age Calculator
  'ageCalc.title': 'वय कॅल्क्युलेटर (Age Calculator)',
  'ageCalc.description':
    'कोणत्याही तारखेला अचूक वय (वर्षे, महिने, दिवस) काढा आणि परीक्षा किंवा नोकरी फॉर्मसाठी किमान व कमाल वयाची तपासणी करा.',
  'ageCalc.dobLabel': 'जन्मतारीख',
  'ageCalc.asOnLabel': 'या तारखेपर्यंत वय',
  'ageCalc.today': 'आज',
  'ageCalc.eligibilityHeading': 'परीक्षा / नोकरी वय तपासणी (ऐच्छिक, वर्षांत)',
  'ageCalc.minAgeLabel': 'किमान वय (वर्षे)',
  'ageCalc.minAgePlaceholder': 'उदा. 18',
  'ageCalc.maxAgeLabel': 'कमाल वय (वर्षे)',
  'ageCalc.maxAgePlaceholder': 'उदा. 30',
  'ageCalc.error.invalidDob': 'कृपया योग्य जन्मतारीख निवडा.',
  'ageCalc.error.invalidAsOn': 'कृपया “या तारखेपर्यंत वय” मध्ये योग्य तारीख निवडा.',
  'ageCalc.error.asOnBeforeDob':
    '“या तारखेपर्यंत वय” ही तारीख जन्मतारखेएवढी किंवा त्यानंतरची असावी.',
  'ageCalc.eligibility.invalidYears':
    'किमान आणि कमाल वयासाठी योग्य धन संख्या टाका.',
  'ageCalc.eligibility.minGreaterThanMax':
    'किमान वय कमाल वयापेक्षा जास्त असू शकत नाही.',
  'ageCalc.eligibility.belowMin': 'किमान वयापेक्षा ({years} वर्षे) कमी आहे.',
  'ageCalc.eligibility.aboveMax': 'कमाल वयापेक्षा ({years} वर्षे) जास्त आहे.',
  'ageCalc.eligibility.pass': 'दिलेल्या वयोमर्यादेत बसते.',
  'ageCalc.result.years': 'वर्षे',
  'ageCalc.result.months': 'महिने',
  'ageCalc.result.days': 'दिवस',
  'ageCalc.totalMonths': 'एकूण महिने: {count}',
  'ageCalc.totalWeeksOne': 'एकूण आठवडे: {weeks} आठवडे, {days} दिवस',
  'ageCalc.totalWeeksMany': 'एकूण आठवडे: {weeks} आठवडे, {days} दिवस',
  'ageCalc.totalDays': 'एकूण दिवस: {count}',
  'ageCalc.leapDayNotice':
    'लीप वर्षातील जन्मतारीख (29 फेब्रुवारी) आढळली. महिने व दिवसांचा फरक प्रत्येक महिन्याच्या व वर्षाच्या अचूक दिवसांनुसार काढला आहे.',
  'ageCalc.disclaimerTitle': 'नेहमी अधिकृत अधिसूचना तपासा.',
  'ageCalc.disclaimerBody':
    'कट-ऑफ तारीख, लीप-डे वाढदिवस आणि प्रवर्गनिहाय वयोमर्यादा सवलतीचे नियम परीक्षा किंवा संस्थेनुसार वेगळे असू शकतात.',
};
