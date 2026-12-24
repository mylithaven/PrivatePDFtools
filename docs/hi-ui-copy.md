# Hindi UI Copy — Merge PDF, Split PDF, Compress PDF

Draft translation table for review before updating `src/i18n/hi.ts`.
Common English terms (`PDF`, `file`, `ZIP`, `JPEG`, `DPI`) are kept as people naturally use them.

> **Word-order note for suffix/prefix keys:** Keys like `mergePdf.moveUpPrefix` / `mergePdf.moveUpSuffix` and `splitPdf.statusZipPrefix` / `splitPdf.statusZipSuffix` wrap a filename or count inside JSX (`{prefix} {value} {suffix}`). Where natural Hindi puts the verb at the end, the prefix can be kept brief or empty when wiring into `hi.ts`.

## Merge PDF (`mergePdf.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `mergePdf.title` | Merge PDF | PDF जोड़ें (Merge PDF) |
| `mergePdf.description` | Combine multiple PDF files into one document in the order you choose. | कई PDF file को अपने चुने हुए क्रम में एक साथ जोड़ें। |
| `mergePdf.dropzone.label` | Add PDF files | PDF file जोड़ें |
| `mergePdf.dropzone.hint` | Tap to browse or drag and drop two or more PDFs | दो या अधिक PDF चुनने के लिए टैप करें या खींचकर छोड़ें |
| `mergePdf.fileSingular` | file | file |
| `mergePdf.filePlural` | files | file |
| `mergePdf.pageSingular` | page | पेज |
| `mergePdf.pagePlural` | pages | पेज |
| `mergePdf.reorderHint` | Drag or use arrows to reorder | क्रम बदलने के लिए खींचें या तीर के बटन दबाएँ |
| `mergePdf.previewAltPrefix` | First page preview of | पहले पेज का प्रीव्यू: |
| `mergePdf.passwordRequired` | Password required | पासवर्ड ज़रूरी है |
| `mergePdf.moveUpPrefix` | Move | ऊपर ले जाएँ: |
| `mergePdf.moveUpSuffix` | up | ऊपर |
| `mergePdf.moveDownPrefix` | Move | नीचे ले जाएँ: |
| `mergePdf.moveDownSuffix` | down | नीचे |
| `mergePdf.removePrefix` | Remove | हटाएँ: |
| `mergePdf.passwordNote` | Used only in memory to unlock this file. Unlocked pages are rebuilt from rendered images when merging. | पासवर्ड सिर्फ़ आपके browser की मेमोरी में यह file खोलने के लिए उपयोग होता है। जोड़ते समय अनलॉक किए गए पेज दोबारा इमेज से बनते हैं। |
| `mergePdf.outputFilenameLabel` | Output filename | नई file का नाम |
| `mergePdf.statusPreparing` | Preparing files… | file तैयार हो रही हैं… |
| `mergePdf.actionMerging` | Merging… | जुड़ रही हैं… |
| `mergePdf.actionUnlockFirst` | Unlock locked PDFs | पहले लॉक की गई PDF खोलें |
| `mergePdf.actionNeedTwo` | Add at least 2 PDFs | कम से कम 2 PDF जोड़ें |
| `mergePdf.actionMerge` | Merge PDFs | PDF जोड़ें |
| `mergePdf.downloadPdf` | Download PDF | PDF डाउनलोड करें |

## Split PDF (`splitPdf.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `splitPdf.title` | Split PDF | PDF अलग करें (Split PDF) |
| `splitPdf.description` | Split a PDF by custom page ranges or into individual pages. Multiple outputs download as a ZIP. | किसी PDF को अपनी पसंद की पेज रेंज या हर एक पेज के हिसाब से अलग करें। एक से ज़्यादा file होने पर ZIP डाउनलोड होगी। |
| `splitPdf.dropzone.choose` | Choose a PDF file | PDF file चुनें |
| `splitPdf.dropzone.replace` | Replace PDF file | दूसरी PDF file चुनें |
| `splitPdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | एक PDF चुनने के लिए टैप करें या खींचकर छोड़ें |
| `splitPdf.previewAltPrefix` | First page preview of | पहले पेज का प्रीव्यू: |
| `splitPdf.pageSingular` | page | पेज |
| `splitPdf.pagePlural` | pages | पेज |
| `splitPdf.fileSingular` | file | file |
| `splitPdf.filePlural` | files | file |
| `splitPdf.passwordNote` | Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when splitting. | पासवर्ड सिर्फ़ आपके browser की मेमोरी में यह file खोलने के लिए उपयोग होता है। अलग करते समय अनलॉक किए गए पेज दोबारा इमेज से बनते हैं। |
| `splitPdf.modeAriaLabel` | Split mode | अलग करने का तरीका |
| `splitPdf.modeRange` | By range | पेज रेंज से |
| `splitPdf.modeEvery` | Every page | हर पेज अलग |
| `splitPdf.rangesLabel` | Page ranges | पेज रेंज |
| `splitPdf.rangesPlaceholder` | e.g. 1-3, 4-6, 7 | जैसे 1-3, 4-6, 7 |
| `splitPdf.rangeCreatesPrefix` | Creates | कुल बनेंगी: |
| `splitPdf.rangeFileSingular` | PDF file | PDF file |
| `splitPdf.rangeFilePlural` | PDF files | PDF file |
| `splitPdf.rangeZipSuffix` | (bundled as ZIP) | (एक ZIP में) |
| `splitPdf.rangesHintPrefix` | Separate each output PDF with a comma. Valid pages: | हर नई PDF को कॉमा से अलग लिखें। उपलब्ध पेज: |
| `splitPdf.everyPrefix` | Splits all | सभी |
| `splitPdf.everyInto` | into | को अलग करके बनेंगी |
| `splitPdf.everySeparateSingular` | separate PDF file | अलग PDF file |
| `splitPdf.everySeparatePlural` | separate PDF files | अलग PDF file |
| `splitPdf.everyZipSuffix` | , downloaded as a ZIP archive. | , जो ZIP file में डाउनलोड होंगी। |
| `splitPdf.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… |
| `splitPdf.statusReady` | Ready to download | डाउनलोड के लिए तैयार |
| `splitPdf.statusZipPrefix` | Created | तैयार हुईं |
| `splitPdf.statusZipSuffix` | PDFs in a ZIP archive | PDF एक ZIP में |
| `splitPdf.actionSplitting` | Splitting… | अलग हो रही है… |
| `splitPdf.actionSplit` | Split PDF | PDF अलग करें |
| `splitPdf.downloadZip` | Download ZIP | ZIP डाउनलोड करें |
| `splitPdf.downloadPdf` | Download PDF | PDF डाउनलोड करें |

## Compress PDF (`compressPdf.*`)

| key | English | Hindi translation |
| --- | --- | --- |
| `compressPdf.title` | Compress PDF | PDF छोटी करें (Compress PDF) |
| `compressPdf.description` | Shrink image-heavy PDFs by re-rendering each page as a compressed JPEG into a new PDF. | ज़्यादा फ़ोटो वाली PDF के हर पेज को छोटी JPEG इमेज बनाकर नई PDF में बदलें। |
| `compressPdf.warningTitle` | Text becomes non-selectable. | लिखा हुआ text कॉपी नहीं किया जा सकेगा। |
| `compressPdf.warningBody` | Pages are converted to JPEG images, so selectable text, clickable links, and vector graphics will be flattened. | पेज JPEG इमेज में बदल जाते हैं, इसलिए सिलेक्ट करने लायक text, लिंक और वेक्टर ग्राफ़िक्स सामान्य इमेज बन जाते हैं। |
| `compressPdf.dropzone.choose` | Choose a PDF file | PDF file चुनें |
| `compressPdf.dropzone.replace` | Replace PDF file | दूसरी PDF file चुनें |
| `compressPdf.dropzone.hint` | Tap to browse or drag and drop a single PDF | एक PDF चुनने के लिए टैप करें या खींचकर छोड़ें |
| `compressPdf.previewAltPrefix` | First page preview of | पहले पेज का प्रीव्यू: |
| `compressPdf.pageSingular` | page | पेज |
| `compressPdf.pagePlural` | pages | पेज |
| `compressPdf.passwordNote` | Used only in memory to unlock this file for compression. | पासवर्ड सिर्फ़ आपके browser की मेमोरी में इस file को छोटा करने के लिए उपयोग होता है। |
| `compressPdf.dpiLabel` | Resolution (DPI) | साफ़-सुथराई (DPI) |
| `compressPdf.dpiHint.72` | Smallest | सबसे छोटी |
| `compressPdf.dpiHint.100` | Low | कम |
| `compressPdf.dpiHint.120` | Balanced | संतुलित |
| `compressPdf.dpiHint.150` | Sharp | साफ़ |
| `compressPdf.dpiHint.200` | High | बहुत साफ़ |
| `compressPdf.qualityLabel` | JPEG quality | JPEG क्वालिटी |
| `compressPdf.memoryHint` | Pages are processed one at a time to keep browser memory usage low. | browser की मेमोरी कम लगे, इसलिए एक बार में एक ही पेज तैयार होता है। |
| `compressPdf.statusPreparing` | Preparing PDF… | PDF तैयार हो रही है… |
| `compressPdf.actionCompressing` | Compressing… | छोटी हो रही है… |
| `compressPdf.actionCompress` | Compress PDF | PDF छोटी करें |
| `compressPdf.actionCancel` | Cancel | रद्द करें |
| `compressPdf.statOriginal` | Original | पुरानी file |
| `compressPdf.statResult` | Result | नई file |
| `compressPdf.statChange` | Change | फ़र्क |
| `compressPdf.largerWarning` | The compressed file is larger than the original (common for text-based or already-optimized PDFs). Try lowering DPI/quality, or keep your original file below. | नई file पुरानी file से बड़ी बन गई है (ऐसा ज़्यादा text वाली या पहले से छोटी PDF में अक्सर होता है)। DPI या क्वालिटी कम करके फिर से देखें, या नीचे से पुरानी file डाउनलोड कर लें। |
| `compressPdf.downloadAnyway` | Download result anyway | फिर भी नई file डाउनलोड करें |
| `compressPdf.downloadOriginal` | Download original | पुरानी file डाउनलोड करें |
| `compressPdf.downloadCompressed` | Download compressed PDF | छोटी PDF डाउनलोड करें |
