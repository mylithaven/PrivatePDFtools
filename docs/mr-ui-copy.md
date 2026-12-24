# Marathi UI Copy — Merge PDF, Split PDF, Compress PDF

Draft translation table for review before updating `src/i18n/mr.ts`.
Common English terms (`PDF`, `file`, `ZIP`, `JPEG`, `DPI`) are kept as people naturally use them. Written in natural Marathi (not copied Hindi).

> **Word-order note for suffix/prefix keys:** Keys like `mergePdf.moveUpPrefix` / `mergePdf.moveUpSuffix` and `splitPdf.statusZipPrefix` / `splitPdf.statusZipSuffix` wrap a filename or count inside JSX (`{prefix} {value} {suffix}`). Where natural Marathi puts the verb at the end, adjust prefix/suffix spacing cleanly when wiring into `mr.ts`.

## Merge PDF (`mergePdf.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `mergePdf.title` | Merge PDF | PDF जोडा (Merge PDF) |
| `mergePdf.description` | Combine multiple PDF files into one document in the order you choose. | अनेक PDF file तुम्हाला हव्या त्या क्रमाने एकाच file मध्ये जोडा. |
| `mergePdf.dropzone.label` | Add PDF files | PDF file जोडा |
| `mergePdf.dropzone.hint` | Tap to browse or drag and drop two or more PDFs | दोन किंवा जास्त PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `mergePdf.fileSingular` | file | file |
| `mergePdf.filePlural` | files | file |
| `mergePdf.pageSingular` | page | पान |
| `mergePdf.pagePlural` | pages | पाने |
| `mergePdf.reorderHint` | Drag or use arrows to reorder | क्रम बदलण्यासाठी ओढा किंवा बाणांची बटणे वापरा |
| `mergePdf.previewAltPrefix` | First page preview of | पहिल्या पानाचा प्रिव्ह्यू: |
| `mergePdf.passwordRequired` | Password required | पासवर्ड आवश्यक आहे |
| `mergePdf.moveUpPrefix` | Move | वर घ्या: |
| `mergePdf.moveUpSuffix` | up | वर |
| `mergePdf.moveDownPrefix` | Move | खाली घ्या: |
| `mergePdf.moveDownSuffix` | down | खाली |
| `mergePdf.removePrefix` | Remove | काढा: |
| `mergePdf.passwordNote` | Used only in memory to unlock this file. Unlocked pages are rebuilt from rendered images when merging. | ही file उघडण्यासाठी पासवर्ड फक्त तुमच्या browser मेमरीमध्ये वापरला जातो. जोडताना अनलॉक केलेली पाने पुन्हा इमेजमधून तयार होतात. |
| `mergePdf.outputFilenameLabel` | Output filename | नवीन file चे नाव |
| `mergePdf.statusPreparing` | Preparing files… | file तयार होत आहेत… |
| `mergePdf.actionMerging` | Merging… | जोडल्या जात आहेत… |
| `mergePdf.actionUnlockFirst` | Unlock locked PDFs | आधी लॉक केलेल्या PDF उघडा |
| `mergePdf.actionNeedTwo` | Add at least 2 PDFs | किमान 2 PDF जोडा |
| `mergePdf.actionMerge` | Merge PDFs | PDF जोडा |
| `mergePdf.downloadPdf` | Download PDF | PDF डाउनलोड करा |

## Split PDF (`splitPdf.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `splitPdf.title` | Split PDF | PDF वेगळ्या करा (Split PDF) |
| `splitPdf.description` | Split a PDF by custom page ranges or into individual pages. Multiple outputs download as a ZIP. | कोणतीही PDF पान क्रमांकानुसार किंवा प्रत्येक पान वेगळे करून विभागा. एकापेक्षा जास्त file असल्यास ZIP डाउनलोड होते. |
| `splitPdf.dropzone.choose` | Choose a PDF file | PDF file निवडा |
| `splitPdf.dropzone.replace` | Replace PDF file | दुसरी PDF file निवडा |
| `splitPdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | एक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `splitPdf.previewAltPrefix` | First page preview of | पहिल्या पानाचा प्रिव्ह्यू: |
| `splitPdf.pageSingular` | page | पान |
| `splitPdf.pagePlural` | pages | पाने |
| `splitPdf.fileSingular` | file | file |
| `splitPdf.filePlural` | files | file |
| `splitPdf.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when splitting. | ही file उघडण्यासाठी पासवर्ड फक्त तुमच्या browser मेमरीमध्ये वापरला जातो. वेगळे करताना अनलॉक केलेली पाने पुन्हा इमेजमधून तयार होतात. |
| `splitPdf.modeAriaLabel` | Split mode | वेगळे करण्याची पद्धत |
| `splitPdf.modeRange` | By range | पान क्रमांकानुसार |
| `splitPdf.modeEvery` | Every page | प्रत्येक पान वेगळे |
| `splitPdf.rangesLabel` | Page ranges | पान क्रमांक (Range) |
| `splitPdf.rangesPlaceholder` | e.g. 1-3, 4-6, 7 | उदा. 1-3, 4-6, 7 |
| `splitPdf.rangeCreatesPrefix` | Creates | एकूण तयार होतील: |
| `splitPdf.rangeFileSingular` | PDF file | PDF file |
| `splitPdf.rangeFilePlural` | PDF files | PDF file |
| `splitPdf.rangeZipSuffix` | (bundled as ZIP) | (एका ZIP मध्ये) |
| `splitPdf.rangesHintPrefix` | Separate each output PDF with a comma. Valid pages: | प्रत्येक नवीन PDF साठी स्वल्पविराम (comma) द्या. उपलब्ध पाने: |
| `splitPdf.everyPrefix` | Splits all | सर्व |
| `splitPdf.everyInto` | into | वेगळी करून बनतील |
| `splitPdf.everySeparateSingular` | separate PDF file | स्वतंत्र PDF file |
| `splitPdf.everySeparatePlural` | separate PDF files | स्वतंत्र PDF file |
| `splitPdf.everyZipSuffix` | , downloaded as a ZIP archive. | , जी ZIP file म्हणून डाउनलोड होईल. |
| `splitPdf.statusPreparing` | Preparing PDF… | PDF तयार होत आहे… |
| `splitPdf.statusReady` | Ready to download | डाउनलोडसाठी तयार |
| `splitPdf.statusZipPrefix` | Created | तयार झाल्या |
| `splitPdf.statusZipSuffix` | PDFs in a ZIP archive | PDF एका ZIP मध्ये |
| `splitPdf.actionSplitting` | Splitting… | वेगळे केले जात आहे… |
| `splitPdf.actionSplit` | Split PDF | PDF वेगळी करा |
| `splitPdf.downloadZip` | Download ZIP | ZIP डाउनलोड करा |
| `splitPdf.downloadPdf` | Download PDF | PDF डाउनलोड करा |

## Compress PDF (`compressPdf.*`)

| key | English | Marathi translation |
| --- | --- | --- |
| `compressPdf.title` | Compress PDF | PDF लहान करा (Compress PDF) |
| `compressPdf.description` | Shrink image-heavy PDFs by re-rendering each page as a compressed JPEG into a new PDF. | जास्त फोटो असलेल्या PDF मधील प्रत्येक पान लहान JPEG इमेज करून नवीन PDF बनवा. |
| `compressPdf.warningTitle` | Text becomes non-selectable. | यातील मजकूर निवडता किंवा कॉपी करता येणार नाही. |
| `compressPdf.warningBody` | Pages are converted to JPEG images, so selectable text, clickable links, and vector graphics will be flattened. | पाने JPEG इमेजमध्ये बदलली जातात, त्यामुळे निवडण्याजोगा मजकूर, लिंक्स आणि वेक्टर ग्राफिक्स साध्या इमेज बनतात. |
| `compressPdf.dropzone.choose` | Choose a PDF file | PDF file निवडा |
| `compressPdf.dropzone.replace` | Replace PDF file | दुसरी PDF file निवडा |
| `compressPdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | एक PDF निवडण्यासाठी टॅप करा किंवा ओढून सोडा |
| `compressPdf.previewAltPrefix` | First page preview of | पहिल्या पानाचा प्रिव्ह्यू: |
| `compressPdf.pageSingular` | page | पान |
| `compressPdf.pagePlural` | pages | पाने |
| `compressPdf.passwordNote` | Used only in memory to unlock this file for compression. | ही file लहान करण्यासाठी पासवर्ड फक्त तुमच्या browser मेमरीमध्ये वापरला जातो. |
| `compressPdf.dpiLabel` | Resolution (DPI) | स्पष्टता (DPI) |
| `compressPdf.dpiHint.72` | Smallest | सर्वात लहान |
| `compressPdf.dpiHint.100` | Low | कमी |
| `compressPdf.dpiHint.120` | Balanced | समतोल |
| `compressPdf.dpiHint.150` | Sharp | स्पष्ट |
| `compressPdf.dpiHint.200` | High | अतिशय स्पष्ट |
| `compressPdf.qualityLabel` | JPEG quality | JPEG दर्जा |
| `compressPdf.memoryHint` | Pages are processed one at a time to keep browser memory usage low. | browser ची मेमरी कमी वापरावी म्हणून एका वेळी एकच पान तयार केले जाते. |
| `compressPdf.statusPreparing` | Preparing PDF… | PDF तयार होत आहे… |
| `compressPdf.actionCompressing` | Compressing… | लहान होत आहे… |
| `compressPdf.actionCompress` | Compress PDF | PDF लहान करा |
| `compressPdf.actionCancel` | Cancel | रद्द करा |
| `compressPdf.statOriginal` | Original | मूळ file |
| `compressPdf.statResult` | Result | नवीन file |
| `compressPdf.statChange` | Change | फरक |
| `compressPdf.largerWarning` | The compressed file is larger than the original (common for text-based or already-optimized PDFs). Try lowering DPI/quality, or keep your original file below. | नवीन file मूळ file पेक्षा मोठी झाली आहे (जास्त मजकूर असलेल्या किंवा आधीच लहान केलेल्या PDF मध्ये असे होते). DPI किंवा दर्जा कमी करून पुन्हा प्रयत्न करा, किंवा खालील मूळ file डाउनलोड करा. |
| `compressPdf.downloadAnyway` | Download result anyway | तरीही नवीन file डाउनलोड करा |
| `compressPdf.downloadOriginal` | Download original | मूळ file डाउनलोड करा |
| `compressPdf.downloadCompressed` | Download compressed PDF | लहान PDF डाउनलोड करा |
