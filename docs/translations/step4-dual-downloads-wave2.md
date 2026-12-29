# Wave 2 Step 4 (Split PDF, Extract Pages, Favicon Generator & Screenshot Splitter) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Do not load new fallbacks without review.** New keys below currently use English fallbacks in `src/i18n/dicts/{hi,mr}/pdf.ts` and `src/i18n/dicts/{hi,mr}/imageWatermarkAndSplit.ts`, while updated English wording for dual ZIP/separate downloads is listed below so Hindi and Marathi strings can stay aligned when reviewed.

---

## Split PDF (`src/i18n/dicts/{en,hi,mr}/pdf.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `splitPdf.description` | Split a PDF by custom page ranges or into individual pages. Download separate PDFs or a ZIP archive. | किसी PDF को अपनी पसंद की पेज रेंज या हर एक पेज के हिसाब से अलग करें। अलग-अलग PDF या ZIP डाउनलोड करें। | कोणतीही PDF पान क्रमांकानुसार किंवा प्रत्येक पान वेगळे करून विभागा. स्वतंत्र PDF किंवा ZIP डाउनलोड करा. |
| `splitPdf.pageCountOne` | 1 page | 1 पेज | 1 पान |
| `splitPdf.pageCountMany` | {count} pages | {count} पेज | {count} पाने |
| `splitPdf.rangeZipSuffix` | (download separately or as ZIP) | (अलग-अलग या ZIP में डाउनलोड करें) | (वेगळ्या किंवा ZIP मध्ये डाउनलोड करा) |
| `splitPdf.everyZipSuffix` | , ready as separate files or a ZIP archive. | , जो अलग-अलग फ़ाइलों या ZIP में तैयार हैं। | , ज्या स्वतंत्र फाइल्स किंवा ZIP म्हणून तयार आहेत. |
| `splitPdf.statusZipPrefix` | Created | तैयार हैं: | तयार आहेत: |
| `splitPdf.statusZipSuffix` | PDFs — ready as ZIP or separate downloads | PDF — ZIP या अलग-अलग डाउनलोड के लिए तैयार | PDF — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |

## Extract PDF Pages (`src/i18n/dicts/{en,hi,mr}/pdfPagesMore.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `extractPages.description` | Tap page thumbnails to pick the pages you want to save as a combined PDF, separate PDFs, or a ZIP. | पेज प्रीव्यू पर क्लिक करके वे पेज चुनें जिन्हें आप एक PDF, अलग-अलग PDF या ZIP में सेव करना चाहते हैं। | पानांच्या प्रिव्ह्यूवर टॅप करून तुम्हाला एक एकत्र PDF, स्वतंत्र PDF किंवा ZIP मध्ये सेव्ह करायची पानं निवडा. |
| `extractPages.modeZip` | Separate PDFs | अलग-अलग PDF | स्वतंत्र PDF |
| `extractPages.statusExtractedZip` | Extracted {count} PDFs — ready as ZIP or separate downloads | {count} PDF निकाली गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF काढल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |

## Favicon Generator (`src/i18n/dicts/{en,hi,mr}/image.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `favicon.description` | Turn one logo or image into 16, 32, 180, 192, and 512 px PNG favicons—download separately or in a ZIP—plus a ready-to-copy HTML snippet. | एक लोगो या फ़ोटो से 16, 32, 180, 192 और 512 px के PNG फ़ेविकॉन बनाएँ—अलग-अलग या ZIP में डाउनलोड करें—साथ में कॉपी करने के लिए HTML कोड। | एका लोगो किंवा फोटोतून 16, 32, 180, 192 आणि 512 px चे PNG फेव्हिकॉन बनवा—स्वतंत्र किंवा ZIP मध्ये डाउनलोड करा—सोबत कॉपी करण्यासारखा HTML कोड. |
| `favicon.actionGenerate` | Generate favicons | फ़ेविकॉन बनाएँ | फेव्हिकॉन बनवा |
| `favicon.statusDone` | Generated 5 PNG favicons — ready as ZIP or separate downloads | 5 PNG फ़ेविकॉन बन गए — ZIP या अलग-अलग डाउनलोड के लिए तैयार | 5 PNG फेव्हिकॉन तयार झाले — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |

## Screenshot Splitter (`src/i18n/dicts/{en,hi,mr}/imageWatermarkAndSplit.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `screenshotSplitter.description` | Split a tall screenshot or wide image into equal tiles by number of parts or pixel height/width. Download tiles separately, as a ZIP, or as a multi-page A4 PDF. | लंबे स्क्रीनशॉट या चौड़ी इमेज को बराबर हिस्सों या पिक्सल ऊँचाई/चौड़ाई में बाँटें। हिस्से अलग-अलग, ZIP में या मल्टी-पेज A4 PDF में डाउनलोड करें। | उंच स्क्रीनशॉट किंवा रुंद इमेज समान भागांत किंवा पिक्सेल उंची/रुंदीनुसार कापा. भाग स्वतंत्रपणे, ZIP मध्ये किंवा मल्टी-पेज A4 PDF म्हणून डाउनलोड करा. |
| `screenshotSplitter.output.zip` | Image tiles | इमेज के टुकड़े | इमेजचे भाग |
| `screenshotSplitter.actionZip` | Split into {count} images | {count} इमेज में बाँटें | {count} इमेजेसमध्ये कापा |
| `screenshotSplitter.downloadTile` | Download | डाउनलोड करें | डाउनलोड करा |
