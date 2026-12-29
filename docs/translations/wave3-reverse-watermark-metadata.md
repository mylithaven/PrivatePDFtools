# Wave 3 Step 3 (`/pdf/reverse`, `/pdf/watermark`, `/pdf/metadata`) — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Do not load new fallbacks without review.** New keys below currently use English fallbacks in `src/i18n/dicts/{hi,mr}/pdfPagesMore.ts`, `pdfOrganize.ts`, and `pdfCropAndText.ts`, and updated `routeMeta` EN copy in `src/routeMeta/pdf/{organize,secure}.ts` awaits Hindi and Marathi SEO review.

---

## Reverse PDF Pages (`src/i18n/dicts/{en,hi,mr}/pdfPagesMore.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `reversePdf.description` | Flip one or more PDFs backwards so the last page comes first. | एक या ज़्यादा PDF को उल्टा करें ताकि आखिरी पेज पहले नंबर पर आए। | एक किंवा अनेक PDF उलट्या करा जेणेकरून शेवटचे पान पहिल्यांदा येईल. |
| `reversePdf.dropzone.choose` | Choose PDF files | PDF फ़ाइलें चुनें | PDF फाइल्स निवडा |
| `reversePdf.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `reversePdf.dropzone.hint` | Tap to browse or drag and drop one or more PDFs | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `reversePdf.previewAlt` | First page preview of {name} | {name} के पहले पेज का प्रीव्यू | {name} च्या पहिल्या पानाचा प्रिव्ह्यू |
| `reversePdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `reversePdf.statusPreparing` | Preparing PDFs… | PDF तैयार हो रही हैं… | PDF तयार होत आहेत… |
| `reversePdf.actionReverseMany` | Reverse {count} PDFs | {count} PDF उल्टी करें | {count} PDF उलट्या करा |
| `reversePdf.statusSingleReady` | PDF saved and ready to download | PDF सेव हो गई और डाउनलोड के लिए तैयार है | PDF सेव्ह झाली आणि डाउनलोडसाठी तयार आहे |
| `reversePdf.statusBatchReady` | Reversed {count} PDFs — ready as ZIP or separate downloads | {count} PDF उल्टी हो गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF उलट्या झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `reversePdf.batchFilesLabel` | PDFs | PDF | PDF |

---

## Watermark & Page Numbers (`src/i18n/dicts/{en,hi,mr}/pdfOrganize.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `watermarkPdf.description` | Stamp a text watermark, page numbers, or both onto selected pages of one or more PDFs. | एक या ज़्यादा PDF के चुने हुए पेजों पर टेक्स्ट वॉटरमार्क, पेज नंबर या दोनों जोड़ें। | एक किंवा अनेक PDF च्या निवडलेल्या पानांवर मजकूर वॉटरमार्क, पान क्रमांक किंवा दोन्ही जोडा. |
| `watermarkPdf.dropzone.choose` | Choose PDF files | PDF फ़ाइलें चुनें | PDF फाइल्स निवडा |
| `watermarkPdf.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `watermarkPdf.dropzone.hint` | Tap to browse or drag and drop one or more PDFs | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `watermarkPdf.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `watermarkPdf.allPagesMulti` | All pages (every PDF) | सभी पेज (हर PDF) | सर्व पाने (प्रत्येक PDF) |
| `watermarkPdf.statusPreparing` | Preparing PDFs… | PDF तैयार हो रही हैं… | PDF तयार होत आहेत… |
| `watermarkPdf.actionApplyMany` | Apply to {count} PDFs | {count} PDF पर लागू करें | {count} PDF वर लागू करा |
| `watermarkPdf.statusSingleReady` | PDF saved and ready to download | PDF सेव हो गई और डाउनलोड के लिए तैयार है | PDF सेव्ह झाली आणि डाउनलोडसाठी तयार आहे |
| `watermarkPdf.statusBatchReady` | Updated {count} PDFs — ready as ZIP or separate downloads | {count} PDF अपडेट हो गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF अपडेट झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `watermarkPdf.batchFilesLabel` | PDFs | PDF | PDF |

---

## PDF Metadata (`src/i18n/dicts/{en,hi,mr}/pdfCropAndText.ts`)

| key | English | Hindi (`hi`) draft | Marathi (`mr`) draft |
| --- | --- | --- | --- |
| `pdfMetadata.description` | Inspect document info fields across one or more PDFs, clear the ones you select, and download cleaned copies. | एक या ज़्यादा PDF की दस्तावेज़ जानकारी देखें, चुने हुए फ़ील्ड साफ़ करें और साफ़ कॉपी डाउनलोड करें। | एक किंवा अनेक PDF मधील डॉक्युमेंट माहिती पहा, निवडलेले फील्ड साफ करा आणि स्वच्छ कॉपी डाउनलोड करा. |
| `pdfMetadata.dropzone.choose` | Choose PDF files | PDF फ़ाइलें चुनें | PDF फाइल्स निवडा |
| `pdfMetadata.dropzone.addMore` | Add more PDFs | और PDF जोड़ें | आणखी PDF जोडा |
| `pdfMetadata.dropzone.hint` | Tap to browse or drag and drop one or more PDFs | एक या ज़्यादा PDF चुनने के लिए टैप करें या खींचकर छोड़ें | एक किंवा अनेक PDF निवडण्यासाठी टॅप करा किंवा ड्रॅग करून सोडा |
| `pdfMetadata.removeAria` | Remove {name} | हटाएँ: {name} | काढा: {name} |
| `pdfMetadata.fieldsFoundOne` | {count} field set | {count} फ़ील्ड सेट | {count} फील्ड सेट |
| `pdfMetadata.fieldsFoundMany` | {count} fields set | {count} फ़ील्ड सेट | {count} फील्ड सेट |
| `pdfMetadata.fieldsToRemoveTitle` | Document details to clear | साफ़ करने के लिए दस्तावेज़ जानकारी | साफ करण्यासाठी डॉक्युमेंट माहिती |
| `pdfMetadata.foundInFiles` | Set in {count} of {total} PDFs | {total} में से {count} PDF में सेट | {total} पैकी {count} PDF मध्ये सेट |
| `pdfMetadata.notSetInAny` | Not set in queued PDFs | चुनी गई PDF में सेट नहीं | निवडलेल्या PDF मध्ये सेट नाही |
| `pdfMetadata.statusPreparing` | Preparing PDFs… | PDF तैयार हो रही हैं… | PDF तयार होत आहेत… |
| `pdfMetadata.actionClearBatch` | Clear metadata ({count} PDFs) | जानकारी साफ़ करें ({count} PDF) | माहिती साफ करा ({count} PDF) |
| `pdfMetadata.statusSingleReady` | Cleaned PDF ready to download | साफ़ की गई PDF डाउनलोड के लिए तैयार है | साफ केलेली PDF डाउनलोडसाठी तयार आहे |
| `pdfMetadata.statusBatchReady` | Cleaned {count} PDFs — ready as ZIP or separate downloads | {count} PDF साफ़ हो गईं — ZIP या अलग-अलग डाउनलोड के लिए तैयार | {count} PDF साफ झाल्या — ZIP किंवा स्वतंत्र डाउनलोडसाठी तयार |
| `pdfMetadata.batchFilesLabel` | PDFs | PDF | PDF |
