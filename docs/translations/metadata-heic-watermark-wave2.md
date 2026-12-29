# Wave 2 Steps 2 & 3 (Image Metadata, HEIC Converter & Watermark) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Do not load yet.** These keys currently use English fallbacks in `src/i18n/dicts/hi/{image,imageEdit,imageWatermarkAndSplit}.ts` and `src/i18n/dicts/mr/{image,imageEdit,imageWatermarkAndSplit}.ts`. Marathi drafts should be reviewed by a native Marathi reader before loading.

---

## Image Metadata (`src/i18n/dicts/{en,hi,mr}/imageEdit.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `imageMetadata.dropzone.label` | Add images | फ़ोटो जोड़ें | फोटो जोडा |
| `imageMetadata.dropzone.hintMultiple` | Inspects EXIF and GPS tags for JPG, PNG, and WebP locally | JPG, PNG और WebP फ़ोटो के EXIF और GPS टैग ब्राउज़र में ही जाँचता है | JPG, PNG आणि WebP फोटोमधील EXIF आणि GPS टॅग ब्राउझरमध्येच तपासते |
| `imageMetadata.cleanBadge` | Metadata stripped | मेटाडेटा हट गया | मेटाडेटा काढला |
| `imageMetadata.statusRemovingMany` | Removing metadata… ({completed}/{total}) | मेटाडेटा हट रहा है… ({completed}/{total}) | मेटाडेटा काढत आहे… ({completed}/{total}) |
| `imageMetadata.statusZipReady` | Removed metadata from {count} images (ZIP ready) | {count} फ़ोटो से मेटाडेटा हट गया (ZIP तैयार है) | {count} फोटोंमधून मेटाडेटा काढला (ZIP तयार आहे) |
| `imageMetadata.actionRemovingMany` | Removing metadata… | मेटाडेटा हट रहा है… | मेटाडेटा काढत आहे… |
| `imageMetadata.actionRemoveMany` | Remove metadata from {count} images | सभी {count} फ़ोटो से मेटाडेटा हटाएँ | सर्व {count} फोटोंमधून मेटाडेटा काढा |
| `imageMetadata.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |

## HEIC, AVIF & SVG Converter (`src/i18n/dicts/{en,hi,mr}/image.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `heicConverter.webpTransparencyHint` | WebP keeps transparency intact and supports target file size limits. | WebP में पारदर्शी हिस्से सुरक्षित रहते हैं और तय फ़ाइल साइज़ की सीमा भी काम करती है। | WebP मध्ये पारदर्शकता कायम राहते आणि लक्ष्य फाइल साइज मर्यादाही काम करते. |
| `heicConverter.losslessTargetHint` | Target file size and quality apply to JPG and WebP. PNG is lossless. | तय फ़ाइल साइज़ और क्वालिटी JPG व WebP पर लागू होते हैं। PNG लॉसलेस है। | लक्ष्य फाइल साइज आणि क्वालिटी JPG व WebP वर लागू होतात. PNG लॉसलेस आहे. |
| `heicConverter.targetNotMet` | Could not reach the target size at full resolution ({size}). Try WebP or resize smaller. | पूरे रेज़ोल्यूशन पर तय साइज़ तक नहीं पहुँच सका ({size})। WebP चुनें या साइज़ थोड़ा छोटा करें। | मूळ रेझोल्यूशनवर लक्ष्य साइजपर्यंत पोहोचता आले नाही ({size}). WebP वापरा किंवा आकार लहान करा. |
| `heicConverter.statusZipReady` | Converted {count} files (ZIP ready) | {count} फ़ाइलें बदल गईं (ZIP तैयार है) | {count} फाइल्स बदलल्या (ZIP तयार आहे) |
| `heicConverter.downloadImage` | Download image | फ़ोटो डाउनलोड करें | फोटो डाउनलोड करा |
| `heicConverter.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |

## Image Watermark (`src/i18n/dicts/{en,hi,mr}/imageWatermarkAndSplit.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `imageWatermark.losslessOrOriginalHint` | Target file size applies when Output format is set to JPG or WebP. | तय फ़ाइल साइज़ तब लागू होता है जब आउटपुट फ़ॉर्मेट JPG या WebP चुना हो। | जेव्हा आउटपुट फॉरमॅट JPG किंवा WebP निवडलेला असेल तेव्हाच लक्ष्य फाइल साइज लागू होतो. |
| `imageWatermark.targetNotMet` | Could not reach the target size at full resolution ({size}). Try WebP or resize smaller. | पूरे रेज़ोल्यूशन पर तय साइज़ तक नहीं पहुँच सका ({size})। WebP चुनें या साइज़ थोड़ा छोटा करें। | मूळ रेझोल्यूशनवर लक्ष्य साइजपर्यंत पोहोचता आले नाही ({size}). WebP वापरा किंवा आकार लहान करा. |
| `imageWatermark.statusZipReady` | Watermarked {count} images (ZIP ready) | {count} फ़ोटो पर वॉटरमार्क लग गया (ZIP तैयार है) | {count} फोटोंवर वॉटरमार्क लागला (ZIP तयार आहे) |
