# Wave 6 — Bulk QR & Barcode Mode (Unreviewed Drafts)

Status: **UNREVIEWED DRAFT** — do not load into `src/i18n/dicts/hi/` or `src/i18n/dicts/mr/` until reviewed by a native speaker.

## New UI keys (`src/i18n/dicts/{hi,mr}/qr.ts`)

| Key | English | Hindi (draft) | Marathi (draft) |
| --- | --- | --- | --- |
| `qrBulk.modeAriaLabel` | Generation mode | बनाने का तरीका | तयार करण्याची पद्धत |
| `qrBulk.modeSingle` | Single | एक बार में एक | एकच |
| `qrBulk.modeBulk` | Bulk (up to 200) | एक साथ कई (अधिकतम 200) | एकत्र अनेक (कमाल 200) |
| `qrBulk.qrInputLabel` | One text or link per line (max {max}) | हर लाइन में एक टेक्स्ट या लिंक लिखें (अधिकतम {max}) | प्रत्येक ओळीत एक मजकूर किंवा लिंक लिहा (कमाल {max}) |
| `qrBulk.qrInputPlaceholder` | https://example.com / Product SKU-001 / https://example.org/menu | https://example.com / Product SKU-001 / https://example.org/menu | https://example.com / Product SKU-001 / https://example.org/menu |
| `qrBulk.barcodeInputLabel` | One code per line (max {max}) | हर लाइन में एक कोड लिखें (अधिकतम {max}) | प्रत्येक ओळीत एक कोड लिहा (कमाल {max}) |
| `qrBulk.barcodePlaceholderCode128` | ITEM-001 / ITEM-002 / BOX-A12 | ITEM-001 / ITEM-002 / BOX-A12 | ITEM-001 / ITEM-002 / BOX-A12 |
| `qrBulk.barcodePlaceholderEan13` | 8901234567890 / 5901234123457 | 8901234567890 / 5901234123457 | 8901234567890 / 5901234123457 |
| `qrBulk.lineCount` | {count} of {max} lines | {max} में से {count} लाइन | {max} पैकी {count} ओळी |
| `qrBulk.limitExceeded` | Maximum {max} non-empty lines per batch (found {count}). Split your list into smaller batches. | एक बार में अधिकतम {max} लाइन ही बन सकती हैं (अभी {count} हैं)। सूची को छोटे हिस्सों में बाँटें। | एका वेळी कमाल {max} ओळी तयार होऊ शकतात (सध्या {count} आहेत). यादीचे छोटे भाग करा. |
| `qrBulk.lineErrorPrefix` | Line {line}: | लाइन {line}: | ओळ {line}: |
| `qrBulk.fixAllHint` | Fix the {count} invalid line(s) above before generating. | बनाने से पहले ऊपर की {count} गलत लाइन ठीक करें। | तयार करण्यापूर्वी वरील {count} चुकीच्या ओळी दुरुस्त करा. |
| `qrBulk.generateQr` | Generate {count} QR PNGs | {count} QR PNG बनाएँ | {count} QR PNG तयार करा |
| `qrBulk.generateBarcode` | Generate {count} barcode PNGs | {count} बारकोड PNG बनाएँ | {count} बारकोड PNG तयार करा |
| `qrBulk.generatingProgress` | Generating {done} of {total}… | {total} में से {done} बन रहे हैं… | {total} पैकी {done} तयार होत आहेत… |
| `qrBulk.cancel` | Cancel | रद्द करें | रद्द करा |
| `qrBulk.cancelledNote` | Generation cancelled. | बनाना रद्द कर दिया गया। | तयार करणे रद्द केले. |
| `qrBulk.readySummary` | Generated {count} PNGs. Download as ZIP or separate files. | {count} PNG तैयार हैं। ZIP या अलग-अलग फ़ाइल डाउनलोड करें। | {count} PNG तयार आहेत. ZIP किंवा वेगवेगळ्या फाइल्स डाउनलोड करा. |
| `qrBulk.partialSummary` | Generated {done} PNGs ({failed} line(s) failed). | {done} PNG तैयार हुए ({failed} लाइन असफल रहीं)। | {done} PNG तयार झाले ({failed} ओळी अयशस्वी झाल्या). |
| `qrBulk.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |
| `qrBulk.upiSingleNote` | UPI payment QR codes are excluded from bulk mode—use the UPI QR tool one at a time. | UPI पेमेंट QR कोड बल्क मोड में शामिल नहीं हैं—UPI QR टूल में एक-एक करके बनाएँ। | UPI पेमेंट QR कोड बल्क मोडमध्ये समाविष्ट नाहीत—UPI QR टूलमध्ये एक-एक करून तयार करा. |
| `qrBulk.barcodeErrorsHeading` | Validation errors ({count}) | जाँच में मिली गलतियाँ ({count}) | तपासणीत आढळलेल्या त्रुटी ({count}) |

## Route metadata (`src/routeMeta/qr.ts`)

- **`/qr/qr-generator` HI `staticDescription` (draft):**
  PNG में एक या एक साथ 200 तक QR कोड बनाएँ — हर लाइन में एक text या link लिखें और ZIP या अलग-अलग PNG डाउनलोड करें। साइज़, रंग, मार्जिन और error correction बदलें। UPI पेमेंट QR बल्क मोड से बाहर हैं।
- **`/qr/qr-generator` MR `staticDescription` (draft):**
  PNG मध्ये एक किंवा एका वेळी 200 पर्यंत QR कोड बनवा — प्रत्येक ओळीत एक text किंवा लिंक लिहा आणि ZIP किंवा वेगवेगळ्या PNG डाउनलोड करा. साइज, रंग, मार्जिन आणि error correction ठरवा. UPI पेमेंट QR बल्क मोडमधून वगळले आहेत.
- **`/qr/barcode-generator` HI `staticDescription` (draft):**
  सीधे browser में JsBarcode से एक या एक साथ 200 तक Code 128 और EAN-13 बारकोड बनाएँ। EAN-13 चेक-अंक की हर लाइन पर जाँच होती है; PNG को ZIP या अलग-अलग फ़ाइल डाउनलोड करें। यहाँ बने बारकोड से GS1 नंबर नहीं मिलता।
- **`/qr/barcode-generator` MR `staticDescription` (draft):**
  थेट browser मध्ये JsBarcode ने एक किंवा एका वेळी 200 पर्यंत Code 128 आणि EAN-13 बारकोड बनवा. EAN-13 चेक-अंकाची प्रत्येक ओळीवर तपासणी होते; PNG फाइल्स ZIP किंवा वेगवेगळ्या डाउनलोड करा. इथे बनवलेल्या बारकोडने GS1 नंबर मिळत नाही.
