# Wave 6 — Image Editor Target Size (Unreviewed Drafts)

Status: **UNREVIEWED DRAFT** — do not load into `src/i18n/dicts/hi/` or `src/i18n/dicts/mr/` until reviewed by a native speaker.

## New UI keys (`src/i18n/dicts/{hi,mr}/imageEdit.ts`)

| Key | English | Hindi (draft) | Marathi (draft) |
| --- | --- | --- | --- |
| `imageEditor.qualityLabel` | Quality | क्वालिटी | क्वालिटी |
| `imageEditor.losslessTargetHint` | Target file size and quality apply to JPG and WebP. PNG is lossless. | तय फ़ाइल साइज़ और क्वालिटी JPG व WebP पर लागू होते हैं। PNG लॉसलेस है। | लक्ष्य फाइल साइज आणि क्वालिटी JPG व WebP वर लागू होतात. PNG लॉसलेस आहे. |
| `imageEditor.targetNotMet` | Could not reach the target size ({size}). Try WebP or crop smaller first. | तय साइज़ तक नहीं पहुँच सका ({size})। WebP चुनें या पहले छोटा क्रॉप करें। | लक्ष्य साइजपर्यंत पोहोचता आले नाही ({size}). WebP वापरा किंवा आधी लहान क्रॉप करा. |

## Route metadata (`src/routeMeta/image/edit.ts` — `/image/editor`)

- **Hindi `staticDescription` (draft):**
  फ़ोटो को क्रॉप करें, घुमाएँ, पलटें और ब्राइटनेस, कॉन्ट्रास्ट या ब्लैक एंड वाइट रंग बदलें। JPG व WebP के लिए आप तय फ़ाइल साइज़ (KB/MB) भी सेट कर सकते हैं—सब काम बिना file upload के browser में ही होता है।
- **Marathi `staticDescription` (draft):**
  फोटो क्रॉप करा, फिरवा, उलटवा आणि ब्राइटनेस, कॉन्ट्रास्ट किंवा ब्लॅक अँड व्हाइट बदला. JPG व WebP साठी तुम्ही लक्ष्य फाइल साइज (KB/MB) देखील देऊ शकता—सर्व काम अपलोडशिवाय browser मध्येच होते.
