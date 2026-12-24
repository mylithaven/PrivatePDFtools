# Marathi UI Copy (Batch 2) — Image Compress, Image Resize, QR Generator, UPI QR

Draft translation table for review before updating `src/i18n/mr.ts`.
Common English words (`PDF`, `file`, `JPG`, `PNG`, `WebP`, `QR`, `UPI`, `INR`, `ZIP`, `browser`) are kept as people naturally use them. Written in natural Marathi (not copied Hindi).

> **Word-order note for prefix/suffix keys:** Keys such as `imageCompress.actionCompressManyPrefix` / `Suffix` and `qrPanel.errorPrefix` wrap a count or detail in JSX. Adjust phrasing cleanly when wiring into `mr.ts` if needed.

## Image Compress (`imageCompress.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `imageCompress.title` | Image Compress | फोटो साइज कमी करा (Image Compress) |
| `imageCompress.description` | Compress single or batch images to JPG or WebP directly in your browser. | एक किंवा अनेक फोटो थेट तुमच्या browser मध्ये JPG किंवा WebP बनवून लहान करा. |
| `imageCompress.dropzone.label` | Add images | फोटो निवडा |
| `imageCompress.dropzone.hint` | Tap to browse or drag and drop one or more images | एक किंवा जास्त फोटो निवडण्यासाठी टॅप करा किंवा ओढून सोडा |
| `imageCompress.savedSuffix` | saved | कमी झाला |
| `imageCompress.largerSuffix` | larger | मोठा झाला |
| `imageCompress.targetNotMetPrefix` | Smallest possible at full resolution | मूळ आकारात शक्य असलेला सर्वात लहान साइज |
| `imageCompress.targetNotMetSuffix` | Try WebP or resize smaller. | WebP वापरून पहा किंवा फोटोचा आकार लहान करा. |
| `imageCompress.removePrefix` | Remove | काढा: |
| `imageCompress.outputFormatLabel` | Output format | नवीन file चा फॉरमॅट |
| `imageCompress.compressionModeLabel` | Compression mode | साइज कमी करण्याची पद्धत |
| `imageCompress.modeQuality` | Quality slider | दर्जा स्लायडर |
| `imageCompress.modeTarget` | Target file size | ठरलेला file साइज |
| `imageCompress.qualityLabel` | Quality | दर्जा |
| `imageCompress.qualityHint` | Lower values create smaller files. 70–85% usually balances size and clarity well. | कमी मूल्यामुळे file लहान होते. 70–85% वर साइज आणि स्पष्टता दोन्ही योग्य राहतात. |
| `imageCompress.targetLabel` | Max size per image | प्रत्येक फोटोचा जास्तीत जास्त साइज |
| `imageCompress.sizeUnitAriaLabel` | Size unit | साइजचे एकक |
| `imageCompress.targetHint` | Automatically searches quality (5–96%) to find the highest quality that fits under your target. | ठरलेल्या साइजमध्ये बसणारा सर्वोत्तम दर्जा 5–96% मधून आपोआप निवडला जातो. |
| `imageCompress.statusPreparing` | Preparing images… | फोटो तयार होत आहेत… |
| `imageCompress.statusReady` | Ready to download | डाउनलोडसाठी तयार |
| `imageCompress.statusZipPrefix` | Compressed | लहान झाले |
| `imageCompress.statusZipSuffix` | images (ZIP ready) | फोटो (ZIP तयार आहे) |
| `imageCompress.actionCompressing` | Compressing… | साइज कमी होत आहे… |
| `imageCompress.actionCompressOne` | Compress image | फोटो लहान करा |
| `imageCompress.actionCompressManyPrefix` | Compress | लहान करा: |
| `imageCompress.actionCompressManySuffix` | images | फोटो |
| `imageCompress.downloadZip` | Download ZIP | ZIP डाउनलोड करा |
| `imageCompress.downloadImage` | Download image | फोटो डाउनलोड करा |

## Image Resize (`imageResize.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `imageResize.title` | Image Resize | फोटोची लांबी-रुंदी बदला (Image Resize) |
| `imageResize.description` | Resize an image by exact pixels, percentage, or ready-made presets. | अचूक पिक्सेल, टक्केवारी किंवा तयार प्रीसेट निवडून फोटोचा आकार बदला. |
| `imageResize.dropzone.choose` | Choose an image | फोटो निवडा |
| `imageResize.dropzone.replace` | Replace image | दुसरा फोटो निवडा |
| `imageResize.dropzone.hint` | Tap to browse or drag and drop an image | एक फोटो निवडण्यासाठी टॅप करा किंवा ओढून सोडा |
| `imageResize.modeAriaLabel` | Resize mode | आकार बदलण्याची पद्धत |
| `imageResize.modePixels` | Pixels | पिक्सेल |
| `imageResize.modePercent` | Percent | टक्केवारी |
| `imageResize.modePresets` | Presets | प्रीसेट |
| `imageResize.widthLabel` | Width (px) | रुंदी (px) |
| `imageResize.heightLabel` | Height (px) | उंची (px) |
| `imageResize.keepAspect` | Keep aspect ratio | लांबी-रुंदीचे प्रमाण लॉक ठेवा |
| `imageResize.scaleLabel` | Scale | प्रमाण |
| `imageResize.preset.profile` | Profile | प्रोफाइल |
| `imageResize.preset.socialSquare` | Social Post | सोशल पोस्ट |
| `imageResize.preset.socialLink` | Social Share | सोशल शेअर |
| `imageResize.preset.socialStory` | Story | स्टोरी |
| `imageResize.preset.thumbHd` | Thumbnail | थंबनेल |
| `imageResize.preset.thumbYt` | Video Cover | व्हिडिओ कव्हर |
| `imageResize.outputFormatLabel` | Output format | नवीन file चा फॉरमॅट |
| `imageResize.statusResizing` | Resizing image… | फोटोचा आकार बदलत आहे… |
| `imageResize.statusResizedPrefix` | Resized to | नवीन आकार झाला: |
| `imageResize.actionResizing` | Resizing… | आकार बदलत आहे… |
| `imageResize.actionResize` | Resize image | फोटोचा आकार बदला |
| `imageResize.downloadImage` | Download image | फोटो डाउनलोड करा |

## Shared QR Panel (`qrPanel.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `qrPanel.unknownError` | Unknown error | अज्ञात त्रुटी |
| `qrPanel.tooLongError` | This data is too long for a QR code at the selected error correction level. Shorten the fields or pick L (7%). | निवडलेल्या एरर करेक्शन पातळीवर हा डेटा QR कोडसाठी खूप मोठा आहे. माहिती कमी करा किंवा L (7%) निवडा. |
| `qrPanel.errorPrefix` | Could not generate QR code | QR कोड तयार करता आला नाही |
| `qrPanel.detailLabel` | detail | तपशील |
| `qrPanel.pngSizeLabel` | PNG size | PNG आकार |
| `qrPanel.sizeAriaLabel` | QR code size | QR कोडचा आकार |
| `qrPanel.ecLabel` | Error correction | एरर करेक्शन |
| `qrPanel.ecAriaLabel` | Error correction level | एरर करेक्शन पातळी |
| `qrPanel.ecTitlePrefix` | Error correction | एरर करेक्शन |
| `qrPanel.quietMarginLabel` | Quiet margin | मोकळी कडा (Margin) |
| `qrPanel.foregroundLabel` | Foreground | QR चा रंग |
| `qrPanel.foregroundAriaLabel` | QR foreground color | QR चा पुढील रंग |
| `qrPanel.backgroundLabel` | Background | पार्श्वभूमीचा रंग |
| `qrPanel.backgroundAriaLabel` | QR background color | QR च्या मागील रंग |
| `qrPanel.outputFilenameLabel` | Output filename | नवीन file चे नाव |
| `qrPanel.encodedPreviewSummary` | Preview encoded QR data | QR मधील डेटा पहा |
| `qrPanel.canvasAriaLabel` | Generated QR code preview | तयार QR कोडचा प्रिव्ह्यू |
| `qrPanel.downloadPng` | Download PNG | PNG डाउनलोड करा |

## QR Code Generator (`qrGenerator.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `qrGenerator.title` | QR Code Generator | QR कोड तयार करा |
| `qrGenerator.description` | Create downloadable PNG QR codes from any text or URL locally in your browser—no uploads, no tracking redirects. | कोणत्याही मजकुरापासून किंवा लिंकपासून थेट तुमच्या browser मध्ये PNG QR कोड बनवा — अपलोड आणि ट्रॅकिंगशिवाय. |
| `qrGenerator.emptyMessage` | Enter text or a URL to preview your QR code. | QR कोड पाहण्यासाठी मजकूर किंवा लिंक लिहा. |
| `qrGenerator.inputLabel` | Text or URL | मजकूर किंवा लिंक (URL) |
| `qrGenerator.inputPlaceholder` | https://example.com or any text… | https://example.com किंवा कोणताही मजकूर… |
| `qrGenerator.hintBeforeCode` | Generated locally in your browser using the | हे तुमच्या browser मध्ये |
| `qrGenerator.hintAfterCode` | library. Quick presets: | लायब्ररी वापरून तयार होते. इतर पर्याय: |
| `qrGenerator.presetUpi` | UPI QR | UPI QR |
| `qrGenerator.presetWifi` | Wi-Fi QR | Wi-Fi QR |
| `qrGenerator.presetContact` | Contact QR | कॉन्टॅक्ट QR |
| `qrGenerator.presetOr` | or | किंवा |
| `qrGenerator.presetReader` | QR Code Reader | QR कोड रीडर |

## UPI QR Code Generator (`upiQr.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `upiQr.title` | UPI QR Code Generator | UPI QR कोड तयार करा |
| `upiQr.description` | Create a scannable UPI payment QR code from your UPI ID, payee name, and optional amount directly in your browser—no uploads, no redirects. | तुमच्या UPI ID, नाव आणि ऐच्छिक रकमेपासून थेट तुमच्या browser मध्ये स्कॅन करता येणारा UPI QR कोड बनवा — अपलोडशिवाय. |
| `upiQr.warningTitle` | Check the UPI ID carefully before printing or sharing. We do not process payments. | प्रिंट किंवा शेअर करण्यापूर्वी UPI ID नीट तपासा. आम्ही कोणतेही पेमेंट करत नाही. |
| `upiQr.warningBody` | Test with a ₹1 payment before printing. | प्रिंट करण्यापूर्वी ₹1 पाठवून तपासून पहा. |
| `upiQr.emptyMessage` | Enter a UPI ID and payee name to preview your UPI QR code. | UPI QR कोड पाहण्यासाठी UPI ID आणि पैसे घेणाऱ्याचे नाव टाका. |
| `upiQr.previewNote` | Scan with your UPI app once to confirm the payee name before printing or sharing. | प्रिंट किंवा शेअर करण्यापूर्वी तुमच्या UPI अ‍ॅपने एकदा स्कॅन करून नाव तपासून घ्या. |
| `upiQr.upiIdLabel` | UPI ID | UPI ID |
| `upiQr.upiIdPlaceholder` | yourname@okaxis | yourname@okaxis |
| `upiQr.nameLabel` | Payee name | पैसे घेणाऱ्याचे नाव |
| `upiQr.namePlaceholder` | Your name or shop name | तुमचे नाव किंवा दुकानाचे नाव |
| `upiQr.amountLabel` | Amount in INR (optional) | रक्कम रुपयांत (ऐच्छिक) |
| `upiQr.amountPlaceholder` | e.g. 250 or 99.50 | उदा. 250 किंवा 99.50 |
| `upiQr.noteLabel` | Note (optional) | टीप (ऐच्छिक) |
| `upiQr.notePlaceholder` | Invoice or order note | बिल किंवा ऑर्डर टीप |
| `upiQr.error.missingUpiId` | Enter a UPI ID (for example, name@bank). | कृपया UPI ID टाका (उदा. name@bank). |
| `upiQr.error.invalidUpiId` | Enter a valid UPI ID format like name@okaxis or shop@ybl. | कृपया योग्य UPI ID टाका, उदा. name@okaxis किंवा shop@ybl. |
| `upiQr.error.missingName` | Enter the payee name. | कृपया पैसे घेणाऱ्याचे नाव टाका. |
| `upiQr.error.invalidAmount` | Enter a positive amount with up to 2 decimal places (or leave it blank). | कृपया योग्य रक्कम टाका (शून्यापेक्षा जास्त, जास्तीत जास्त 2 दशांश अंक), किंवा रिकामे ठेवा. |
