# Wave 1 Shared Batch & Target-Size Controls — Hindi & Marathi Drafts (For Review)

Draft translation table per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Do not load yet.** These keys currently use English fallbacks in `src/i18n/dicts/hi/common.ts` and `src/i18n/dicts/mr/common.ts`. Marathi drafts should be reviewed by a native Marathi reader before loading.

---

## Shared Controls (`src/i18n/dicts/{en,hi,mr}/common.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `targetSize.modeLabel` | Size mode | साइज़ मोड | साइज मोड |
| `targetSize.modeQuality` | Quality preset | क्वालिटी प्रीसेट | क्वालिटी प्रीसेट |
| `targetSize.modeTarget` | Target file size | लक्ष्य फ़ाइल साइज़ | लक्ष्य फाइल साइज |
| `targetSize.targetLabel` | Max size per file | प्रति फ़ाइल अधिकतम साइज़ | प्रत्येक फाइलसाठी कमाल साइज |
| `targetSize.unitAriaLabel` | Target file size unit | लक्ष्य फ़ाइल साइज़ इकाई | लक्ष्य फाइल साइज एकक |
| `targetSize.hint` | Automatically lowers quality to try to stay under this size. | इस साइज़ से कम रखने के लिए क्वालिटी अपने आप घटाई जाती है। | या साइजपेक्षा कमी ठेवण्यासाठी क्वालिटी आपोआप कमी केली जाते. |
| `targetSize.invalid` | Enter a positive target size. | कृपया शून्य से बड़ा लक्ष्य साइज़ डालें। | कृपया शून्यापेक्षा मोठा लक्ष्य साइज टाका. |
| `batch.downloadModeLabel` | Download option | डाउनलोड विकल्प | डाउनलोड पर्याय |
| `batch.downloadModeZip` | ZIP archive | ZIP फ़ाइल | ZIP फाइल |
| `batch.downloadModeSeparate` | Separate files | अलग-अलग फ़ाइलें | वेगवेगळ्या फाइल्स |
| `batch.downloadAllSeparately` | Download all separately | सभी अलग-अलग डाउनलोड करें | सर्व वेगवेगळे डाउनलोड करा |
| `batch.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |
| `batch.statOriginal` | Original | मूल साइज़ | मूळ साइज |
| `batch.statResult` | Result | परिणाम | परिणाम |
| `batch.statChange` | Change | बदलाव | बदल |
| `batch.statFiles` | Files | फ़ाइलें | फाइल्स |
| `batch.largerWarningSingle` | The output file is larger than the original. Try lowering quality, or keep your original file. | बनी फ़ाइल मूल फ़ाइल से बड़ी है। क्वालिटी कम करके देखें, या मूल फ़ाइल ही रखें। | तयार झालेली फाइल मूळ फाइलपेक्षा मोठी आहे. क्वालिटी कमी करून पहा, किंवा मूळ फाइलच ठेवा. |
| `batch.largerWarningBatch` | Some output files ended up larger than their originals. You can download the originals individually below. | कुछ बनी फ़ाइलें अपनी मूल फ़ाइल से बड़ी हो गईं। आप नीचे से मूल फ़ाइलें अलग-अलग डाउनलोड कर सकते हैं। | काही तयार झालेल्या फाइल्स मूळ फाइलपेक्षा मोठ्या झाल्या आहेत. तुम्ही खालील यादीतून मूळ फाइल्स वेगवेगळ्या डाउनलोड करू शकता. |
| `batch.targetUnmetSingle` | Could not shrink all the way down to the requested size. Smallest result is ready below. | फ़ाइल तय किए गए साइज़ तक छोटी नहीं हो सकी। सबसे छोटा संभव परिणाम नीचे तैयार है। | फाइल ठरवलेल्या साइजपर्यंत लहान होऊ शकली नाही. शक्य तितका लहान परिणाम खाली तयार आहे. |
| `batch.targetUnmetBatch` | {count} files could not reach the requested size even at minimum quality. Smallest results are ready below. | {count} फ़ाइलें सबसे कम क्वालिटी पर भी तय साइज़ तक नहीं पहुँच सकीं। सबसे छोटे संभव परिणाम नीचे तैयार हैं। | {count} फाइल्स किमान क्वालिटीवरही ठरवलेल्या साइजपर्यंत पोहोचू शकल्या नाहीत. शक्य तितके लहान परिणाम खाली तयार आहेत. |
