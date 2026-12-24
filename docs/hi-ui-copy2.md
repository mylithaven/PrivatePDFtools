# Hindi UI Copy (Batch 2) — Image Compress, Image Resize, QR Generator, UPI QR

Draft translation table for review before updating `src/i18n/hi.ts`.
Common English words (`PDF`, `file`, `JPG`, `PNG`, `WebP`, `QR`, `UPI`, `INR`, `ZIP`, `browser`) are kept as people naturally use them.

> **Word-order note for prefix/suffix keys:** Keys such as `imageCompress.actionCompressManyPrefix` / `Suffix` and `qrPanel.errorPrefix` wrap a count or detail in JSX. Adjust phrasing cleanly when wiring into `hi.ts` if needed.

## Image Compress (`imageCompress.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `imageCompress.title` | Image Compress | फ़ोटो छोटी करें (Image Compress) |
| `imageCompress.description` | Compress single or batch images to JPG or WebP directly in your browser. | एक या कई फ़ोटो को सीधे अपने browser में JPG या WebP बनाकर छोटा करें। |
| `imageCompress.dropzone.label` | Add images | फ़ोटो चुनें |
| `imageCompress.dropzone.hint` | Tap to browse or drag and drop one or more images | एक या अधिक फ़ोटो चुनने के लिए टैप करें या खींचकर छोड़ें |
| `imageCompress.savedSuffix` | saved | कम हुआ |
| `imageCompress.largerSuffix` | larger | बड़ा हुआ |
| `imageCompress.targetNotMetPrefix` | Smallest possible at full resolution | पूरे साइज़ में सबसे छोटा संभव साइज़ |
| `imageCompress.targetNotMetSuffix` | Try WebP or resize smaller. | WebP चुनें या फ़ोटो का साइज़ थोड़ा छोटा करें। |
| `imageCompress.removePrefix` | Remove | हटाएँ: |
| `imageCompress.outputFormatLabel` | Output format | नई file का फ़ॉर्मेट |
| `imageCompress.compressionModeLabel` | Compression mode | छोटा करने का तरीका |
| `imageCompress.modeQuality` | Quality slider | क्वालिटी स्लाइडर |
| `imageCompress.modeTarget` | Target file size | तय file साइज़ |
| `imageCompress.qualityLabel` | Quality | क्वालिटी |
| `imageCompress.qualityHint` | Lower values create smaller files. 70–85% usually balances size and clarity well. | कम मान से file छोटी बनती है। 70–85% पर साइज़ और साफ़-सुथराई दोनों ठीक रहते हैं। |
| `imageCompress.targetLabel` | Max size per image | हर फ़ोटो का ज़्यादा से ज़्यादा साइज़ |
| `imageCompress.sizeUnitAriaLabel` | Size unit | साइज़ की इकाई |
| `imageCompress.targetHint` | Automatically searches quality (5–96%) to find the highest quality that fits under your target. | अपने-आप 5–96% में से वह सबसे अच्छी क्वालिटी चुनता है जो आपके तय साइज़ के अंदर फ़िट हो। |
| `imageCompress.statusPreparing` | Preparing images… | फ़ोटो तैयार हो रही हैं… |
| `imageCompress.statusReady` | Ready to download | डाउनलोड के लिए तैयार |
| `imageCompress.statusZipPrefix` | Compressed | छोटी हुईं |
| `imageCompress.statusZipSuffix` | images (ZIP ready) | फ़ोटो (ZIP तैयार है) |
| `imageCompress.actionCompressing` | Compressing… | छोटी हो रही है… |
| `imageCompress.actionCompressOne` | Compress image | फ़ोटो छोटी करें |
| `imageCompress.actionCompressManyPrefix` | Compress | छोटी करें: |
| `imageCompress.actionCompressManySuffix` | images | फ़ोटो |
| `imageCompress.downloadZip` | Download ZIP | ZIP डाउनलोड करें |
| `imageCompress.downloadImage` | Download image | फ़ोटो डाउनलोड करें |

## Image Resize (`imageResize.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `imageResize.title` | Image Resize | फ़ोटो की लंबाई-चौड़ाई बदलें (Image Resize) |
| `imageResize.description` | Resize an image by exact pixels, percentage, or ready-made presets. | फ़ोटो का साइज़ सही पिक्सल, प्रतिशत या तैयार प्रीसेट चुनकर बदलें। |
| `imageResize.dropzone.choose` | Choose an image | फ़ोटो चुनें |
| `imageResize.dropzone.replace` | Replace image | दूसरी फ़ोटो चुनें |
| `imageResize.dropzone.hint` | Tap to browse or drag and drop an image | एक फ़ोटो चुनने के लिए टैप करें या खींचकर छोड़ें |
| `imageResize.modeAriaLabel` | Resize mode | रीसाइज़ करने का तरीका |
| `imageResize.modePixels` | Pixels | पिक्सल |
| `imageResize.modePercent` | Percent | प्रतिशत |
| `imageResize.modePresets` | Presets | प्रीसेट |
| `imageResize.widthLabel` | Width (px) | चौड़ाई (px) |
| `imageResize.heightLabel` | Height (px) | ऊँचाई (px) |
| `imageResize.keepAspect` | Keep aspect ratio | लंबाई-चौड़ाई का अनुपात लॉक रखें |
| `imageResize.scaleLabel` | Scale | स्केल |
| `imageResize.preset.profile` | Profile | प्रोफ़ाइल |
| `imageResize.preset.socialSquare` | Social Post | सोशल पोस्ट |
| `imageResize.preset.socialLink` | Social Share | सोशल शेयर |
| `imageResize.preset.socialStory` | Story | स्टोरी |
| `imageResize.preset.thumbHd` | Thumbnail | थंबनेल |
| `imageResize.preset.thumbYt` | Video Cover | वीडियो कवर |
| `imageResize.outputFormatLabel` | Output format | नई file का फ़ॉर्मेट |
| `imageResize.statusResizing` | Resizing image… | फ़ोटो का साइज़ बदल रहा है… |
| `imageResize.statusResizedPrefix` | Resized to | नया साइज़ बना: |
| `imageResize.actionResizing` | Resizing… | साइज़ बदल रहा है… |
| `imageResize.actionResize` | Resize image | फ़ोटो का साइज़ बदलें |
| `imageResize.downloadImage` | Download image | फ़ोटो डाउनलोड करें |

## Shared QR Panel (`qrPanel.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `qrPanel.unknownError` | Unknown error | अज्ञात त्रुटि |
| `qrPanel.tooLongError` | This data is too long for a QR code at the selected error correction level. Shorten the fields or pick L (7%). | चुने गए एरर करेक्शन लेवल पर यह डेटा QR कोड के लिए बहुत लंबा है। जानकारी छोटी करें या L (7%) चुनें। |
| `qrPanel.errorPrefix` | Could not generate QR code | QR कोड नहीं बन सका |
| `qrPanel.detailLabel` | detail | विवरण |
| `qrPanel.pngSizeLabel` | PNG size | PNG साइज़ |
| `qrPanel.sizeAriaLabel` | QR code size | QR कोड का साइज़ |
| `qrPanel.ecLabel` | Error correction | एरर करेक्शन |
| `qrPanel.ecAriaLabel` | Error correction level | एरर करेक्शन लेवल |
| `qrPanel.ecTitlePrefix` | Error correction | एरर करेक्शन |
| `qrPanel.quietMarginLabel` | Quiet margin | खाली किनारा (Margin) |
| `qrPanel.foregroundLabel` | Foreground | QR का रंग |
| `qrPanel.foregroundAriaLabel` | QR foreground color | QR का आगे का रंग |
| `qrPanel.backgroundLabel` | Background | बैकग्राउंड का रंग |
| `qrPanel.backgroundAriaLabel` | QR background color | QR के पीछे का रंग |
| `qrPanel.outputFilenameLabel` | Output filename | नई file का नाम |
| `qrPanel.encodedPreviewSummary` | Preview encoded QR data | QR में सेव किया गया डेटा देखें |
| `qrPanel.canvasAriaLabel` | Generated QR code preview | तैयार QR कोड का प्रीव्यू |
| `qrPanel.downloadPng` | Download PNG | PNG डाउनलोड करें |

## QR Code Generator (`qrGenerator.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `qrGenerator.title` | QR Code Generator | QR कोड बनाएँ |
| `qrGenerator.description` | Create downloadable PNG QR codes from any text or URL locally in your browser—no uploads, no tracking redirects. | किसी भी टेक्स्ट या लिंक से सीधे अपने browser में PNG QR कोड बनाएँ — बिना upload और बिना ट्रैकिंग के। |
| `qrGenerator.emptyMessage` | Enter text or a URL to preview your QR code. | QR कोड देखने के लिए कोई टेक्स्ट या लिंक लिखें। |
| `qrGenerator.inputLabel` | Text or URL | टेक्स्ट या लिंक (URL) |
| `qrGenerator.inputPlaceholder` | https://example.com or any text… | https://example.com या कोई भी टेक्स्ट… |
| `qrGenerator.hintBeforeCode` | Generated locally in your browser using the | यह आपके browser में |
| `qrGenerator.hintAfterCode` | library. Quick presets: | लाइब्रेरी से बनता है। अन्य विकल्प: |
| `qrGenerator.presetUpi` | UPI QR | UPI QR |
| `qrGenerator.presetWifi` | Wi-Fi QR | Wi-Fi QR |
| `qrGenerator.presetContact` | Contact QR | कॉन्टैक्ट QR |
| `qrGenerator.presetOr` | or | या |
| `qrGenerator.presetReader` | QR Code Reader | QR कोड रीडर |

## UPI QR Code Generator (`upiQr.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `upiQr.title` | UPI QR Code Generator | UPI QR कोड बनाएँ |
| `upiQr.description` | Create a scannable UPI payment QR code from your UPI ID, payee name, and optional amount directly in your browser—no uploads, no redirects. | अपनी UPI ID, नाम और वैकल्पिक राशि से सीधे अपने browser में स्कैन करने लायक UPI QR कोड बनाएँ — बिना upload के। |
| `upiQr.warningTitle` | Check the UPI ID carefully before printing or sharing. We do not process payments. | प्रिंट या शेयर करने से पहले UPI ID ध्यान से जाँच लें। हम कोई पेमेंट प्रोसेस नहीं करते। |
| `upiQr.warningBody` | Test with a ₹1 payment before printing. | प्रिंट करने से पहले ₹1 भेजकर जाँच लें। |
| `upiQr.emptyMessage` | Enter a UPI ID and payee name to preview your UPI QR code. | UPI QR कोड देखने के लिए UPI ID और पाने वाले का नाम भरें। |
| `upiQr.previewNote` | Scan with your UPI app once to confirm the payee name before printing or sharing. | प्रिंट या शेयर करने से पहले अपने UPI ऐप से एक बार स्कैन करके नाम की जाँच कर लें। |
| `upiQr.upiIdLabel` | UPI ID | UPI ID |
| `upiQr.upiIdPlaceholder` | yourname@okaxis | yourname@okaxis |
| `upiQr.nameLabel` | Payee name | पाने वाले का नाम |
| `upiQr.namePlaceholder` | Your name or shop name | आपका नाम या दुकान का नाम |
| `upiQr.amountLabel` | Amount in INR (optional) | राशि रुपये में (वैकल्पिक) |
| `upiQr.amountPlaceholder` | e.g. 250 or 99.50 | जैसे 250 या 99.50 |
| `upiQr.noteLabel` | Note (optional) | नोट (वैकल्पिक) |
| `upiQr.notePlaceholder` | Invoice or order note | बिल या ऑर्डर नोट |
| `upiQr.error.missingUpiId` | Enter a UPI ID (for example, name@bank). | कृपया UPI ID लिखें (जैसे name@bank)। |
| `upiQr.error.invalidUpiId` | Enter a valid UPI ID format like name@okaxis or shop@ybl. | कृपया सही UPI ID लिखें, जैसे name@okaxis या shop@ybl। |
| `upiQr.error.missingName` | Enter the payee name. | कृपया पाने वाले का नाम लिखें। |
| `upiQr.error.invalidAmount` | Enter a positive amount with up to 2 decimal places (or leave it blank). | सही राशि लिखें (शून्य से बड़ी, अधिकतम 2 दशमलव अंक), या इसे खाली छोड़ दें। |
