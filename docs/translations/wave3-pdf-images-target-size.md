# Wave 3 Steps 1 & 2 (`/pdf/to-images` & `/pdf/images-to-pdf`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Do not load new fallbacks without review.** New keys below currently use English fallbacks in `src/i18n/dicts/{hi,mr}/pdfSecuritySign.ts`, and updated `routeMeta` EN copy in `src/routeMeta/pdf/convertAndOptimize.ts` awaits Hindi and Marathi SEO review.

---

## PDF to Images (`src/i18n/dicts/{en,hi,mr}/pdfSecuritySign.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `pdfToImages.description` | Convert one or more PDFs into JPG, PNG, or WebP images at your chosen DPI or target size. Pages render one at a time. | एक या ज़्यादा PDF के पेज अपनी चुनी DPI या तय साइज़ में JPG, PNG या WebP फ़ोटो में बदलें। एक बार में एक पेज बनता है। | एक किंवा अनेक PDF ची पाने निवडलेल्या DPI किंवा ठरलेल्या साइजनुसार JPG, PNG किंवा WebP फोटोमध्ये बदला. एका वेळी एकच पान तयार होते. |
| `pdfToImages.dropzone.choose` | Choose PDF files | PDF फ़ाइलें चुनें | PDF फाइल्स निवडा |
| `pdfToImages.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `pdfToImages.dropzone.hint` | Tap to browse or drag and drop one or more PDFs | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pdfToImages.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `pdfToImages.passwordNote` | Used only in memory to read pages from this PDF. | इस PDF के पेज पढ़ने के लिए पासवर्ड सिर्फ़ मेमोरी में इस्तेमाल होता है। | या PDF मधील पाने वाचण्यासाठी पासवर्ड फक्त मेमोरीमध्ये वापरला जातो. |
| `pdfToImages.pngLosslessNote` | PNG is lossless — switch to JPG or WebP to set a target size per image. | PNG लॉसलेस फ़ॉर्मेट है — हर फ़ोटो के लिए तय साइज़ रखने हेतु JPG या WebP चुनें। | PNG हे लॉसलेस फॉरमॅट आहे — प्रत्येक फोटोसाठी ठराविक साइज ठरवायला JPG किंवा WebP निवडा. |
| `pdfToImages.targetLabel` | Max size per image | हर फ़ोटो का अधिकतम साइज़ | प्रत्येक फोटोचा कमाल साइज |
| `pdfToImages.targetHint` | Adjusts {format} quality per page to try to stay under this size. | इस सीमा में रहने के लिए हर पेज की {format} क्वालिटी अपने-आप कम-ज़्यादा की जाती है। | या मर्यादेत राहण्यासाठी प्रत्येक पानाची {format} क्वालिटी आपोआप समायोजित केली जाते. |
| `pdfToImages.itemTargetNotMet` | Could not reach target even at minimum quality | कम से कम क्वालिटी पर भी तय साइज़ तक छोटा नहीं हो सका | किमान क्वालिटीवरही ठरलेल्या साइजपर्यंत लहान झाले नाही |
| `pdfToImages.statusZip` | Converted {count} pages to {format} — ready as ZIP or separate downloads | {count} पेज {format} में बदले गए — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} पाने {format} मध्ये बदलली — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |

---

## Photos & Images to PDF (`src/i18n/dicts/{en,hi,mr}/pdfSecuritySign.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `imagesToPdf.description` | Combine multiple JPG, PNG, or WebP images into one PDF, with optional target PDF size. | कई JPG, PNG या WebP फ़ोटो को जोड़कर एक PDF बनाएँ, वैकल्पिक तय PDF साइज़ के साथ। | अनेक JPG, PNG किंवा WebP फोटो एकत्र करून एक PDF बनवा, ऐच्छिक PDF फाइल साइज मर्यादेसह। |
| `imagesToPdf.sizeModeLabel` | PDF file size | PDF फ़ाइल साइज़ | PDF फाइल साइज |
| `imagesToPdf.sizeModeStandard` | Standard quality | सामान्य क्वालिटी | नेहमीची क्वालिटी |
| `imagesToPdf.sizeModeTarget` | Target PDF size | तय PDF साइज़ | ठरलेला PDF साइज |
| `imagesToPdf.targetLabel` | Max final PDF size | अंतिम PDF का अधिकतम साइज़ | अंतिम PDF चा कमाल साइज |
| `imagesToPdf.targetHint` | Re-encodes images as JPEG and scales dimensions if needed to stay under this limit. | इस सीमा में रहने के लिए फ़ोटो को JPEG में बदला और ज़रूरत पड़ने पर छोटा किया जाता है। | या मर्यादेत राहण्यासाठी फोटो JPEG मध्ये बदलून गरजेनुसार लहान केले जातात. |
| `imagesToPdf.targetNotMetWarning` | Could not shrink the combined PDF below {target}. Smallest PDF ({actual}) is ready below—try fewer images or a higher limit. | जुड़ी हुई PDF को {target} से छोटा नहीं किया जा सका। सबसे छोटी PDF ({actual}) नीचे तैयार है—कम फ़ोटो या बड़ी सीमा चुनकर देखें। | एकत्र केलेली PDF {target} पेक्षा लहान होऊ शकली नाही. सर्वात लहान PDF ({actual}) खाली तयार आहे—कमी फोटो किंवा मोठी मर्यादा वापरून पहा. |
