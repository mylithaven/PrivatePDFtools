# Smart Drop, Popular Tools & ZIP Extract — Hindi & Marathi Drafts (For Review)

Draft translation tables per `TR-2`, `TR-3`, `TR-4`, and `TR-5`.

> **Loaded after review (`TR-2`),** except `home.popularTools` (skipped per review). Applied fixes to `smartDrop.dragAdd*`, `zipExtract.actionExtract`, `zipExtract.actionSendPdfs`, `zipExtract.actionSendImages`, and `zipExtract.clearSelection`.

---

## 1. Smart Drop Drag-Over (`src/i18n/dicts/{en,hi,mr}/smartDrop.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `smartDrop.dragAddFiles` | Drop to add files | फ़ाइलें जोड़ने के लिए यहाँ छोड़ें | फाइल्स जोडण्यासाठी इथे सोडा |
| `smartDrop.dragAddOne` | Drop to add 1 file | 1 फ़ाइल जोड़ने के लिए यहाँ छोड़ें | 1 फाइल जोडण्यासाठी इथे सोडा |
| `smartDrop.dragAddMany` | Drop to add {count} files | {count} फ़ाइलें जोड़ने के लिए यहाँ छोड़ें | {count} फाइल्स जोडण्यासाठी इथे सोडा |

---

## 2. Popular Tools Heading (Draft — Not Yet Added in Code)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `home.popularTools` *(proposed)* | Popular tools | लोकप्रिय टूल | लोकप्रिय टूल |

---

## 3. ZIP Extract View (`src/i18n/dicts/{en,hi,mr}/smartDrop.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `zipExtract.openButton` | Open ZIP contents | ZIP के अंदर की फ़ाइलें देखें | ZIP मधील फाइल्स पहा |
| `zipExtract.openButtonHint` | Browse files inside, pick what you need, or save a smaller ZIP. | अंदर की फ़ाइलें देखें, ज़रूरत वाली चुनें, या छोटी ZIP सेव करें। | आतील फाइल्स पहा, हव्या त्या निवडा किंवा लहान ZIP सेव्ह करा. |
| `zipExtract.chooseZipTitle` | Choose a ZIP file to open | खोलने के लिए एक ZIP फ़ाइल चुनें | उघडण्यासाठी एक ZIP फाइल निवडा |
| `zipExtract.title` | ZIP contents | ZIP की फ़ाइलें | ZIP मधील फाइल्स |
| `zipExtract.backToTools` | Back to tools | टूल पर वापस जाएँ | टूल्सकडे परत जा |
| `zipExtract.loading` | Reading ZIP contents… | ZIP पढ़ी जा रही है… | ZIP वाचत आहे… |
| `zipExtract.empty` | This ZIP archive has no files. | इस ZIP में कोई फ़ाइल नहीं है। | या ZIP मध्ये कोणतीही फाइल नाही. |
| `zipExtract.countsNone` | No files found | कोई फ़ाइल नहीं मिली | कोणतीही फाइल सापडली नाही |
| `zipExtract.errorFallback` | Could not open this ZIP file. Make sure it is not damaged or password-locked. | यह ZIP फ़ाइल नहीं खुल सकी। जाँच लें कि यह खराब या पासवर्ड-लॉक नहीं है। | ही ZIP फाइल उघडता आली नाही. ती खराब किंवा पासवर्ड-लॉक नाही ना याची खात्री करा. |
| `zipExtract.searchLabel` | Search files inside the ZIP | ZIP के अंदर फ़ाइलें खोजें | ZIP मधील फाइल्स शोधा |
| `zipExtract.searchPlaceholder` | Search files or folders… | फ़ाइलें या फ़ोल्डर खोजें… | फाइल्स किंवा फोल्डर शोधा… |
| `zipExtract.clearSearch` | Clear search | खोज साफ़ करें | शोध साफ करा |
| `zipExtract.noSearchMatches` | No files match your search. | आपकी खोज से कोई फ़ाइल नहीं मिली। | तुमच्या शोधाशी जुळणारी कोणतीही फाइल नाही. |
| `zipExtract.selectAll` | Select all | सभी चुनें | सर्व निवडा |
| `zipExtract.clearSelection` | Clear selection | चयन हटाएँ | निवड साफ करा |
| `zipExtract.expandFolder` | Expand folder | फ़ोल्डर खोलें | फोल्डर उघडा |
| `zipExtract.collapseFolder` | Collapse folder | फ़ोल्डर समेटें | फोल्डर बंद करा |
| `zipExtract.selectFolder` | Select folder | फ़ोल्डर चुनें | फोल्डर निवडा |
| `zipExtract.selectFile` | Select file | फ़ाइल चुनें | फाइल निवडा |
| `zipExtract.selectedSummary` | {count} selected · {size} | {count} चुनी हुई · {size} | {count} निवडलेल्या · {size} |
| `zipExtract.nestedZipBadge` | ZIP inside | अंदर की ZIP | आतील ZIP |
| `zipExtract.nestedZipNote` | ZIP files inside are listed as single files and are not opened. | अंदर मौजूद ZIP फ़ाइलें अकेली फ़ाइल के रूप में दिखती हैं और खोली नहीं जातीं। | आत असलेल्या ZIP फाइल्स स्वतंत्र फाइल म्हणून दिसतात आणि उघडल्या जात नाहीत. |
| `zipExtract.treeAriaLabel` | Files and folders inside this ZIP | इस ZIP के अंदर की फ़ाइलें और फ़ोल्डर | या ZIP मधील फाइल्स आणि फोल्डर |
| `zipExtract.phoneDownloadNote` | Many separate downloads can be blocked on phones, so saving as a ZIP is safer. | फ़ोन पर कई अलग-अलग डाउनलोड रुक सकते हैं, इसलिए ZIP के रूप में सेव करना ज़्यादा सुरक्षित है। | फोनवर अनेक स्वतंत्र डाउनलोड थांबू शकतात, त्यामुळे ZIP म्हणून सेव्ह करणं जास्त सुरक्षित आहे. |
| `zipExtract.privacyNote` | Your file stays in this tab and clears when you close this box. | आपकी फ़ाइल इसी टैब में रहती है और यह बॉक्स बंद करते ही हट जाती है। | तुमची फाइल याच टॅबमध्ये राहते आणि हा बॉक्स बंद करताच साफ होते. |
| `zipExtract.actionExtract` | Extract selected | चुनी हुई फ़ाइलें निकालें | निवडलेल्या फाइल्स बाहेर काढा |
| `zipExtract.actionSendImages` | Send images to image tools | फ़ोटो को फ़ोटो टूल में भेजें | फोटो इमेज टूलमध्ये पाठवा |
| `zipExtract.actionSendPdfs` | Send PDFs to PDF tools | PDF को PDF टूल में भेजें | PDF फाइल्स PDF टूलमध्ये पाठवा |
| `zipExtract.actionEditZip` | Edit this ZIP | इस ZIP को एडिट करें | ही ZIP एडिट करा |
| `zipExtract.actionSaveZip` | Save selected as a new ZIP | चुनी हुई फ़ाइलों की नई ZIP बनाएँ | निवडलेल्या फाइल्सची नवीन ZIP बनवा |
| `zipExtract.workingExtract` | Extracting selected files… | चुनी हुई फ़ाइलें निकाली जा रही हैं… | निवडलेल्या फाइल्स काढत आहे… |
| `zipExtract.workingImages` | Preparing images… | फ़ोटो तैयार की जा रही हैं… | फोटो तयार करत आहे… |
| `zipExtract.workingPdfs` | Preparing PDFs… | PDF तैयार किए जा रहे हैं… | PDF तयार करत आहे… |
| `zipExtract.workingSaveZip` | Building new ZIP… | नई ZIP बन रही है… | नवीन ZIP तयार करत आहे… |
| `zipExtract.savedZipNoticeOne` | Saved a new ZIP with 1 file. | 1 फ़ाइल के साथ नई ZIP सेव हो गई। | 1 फाइलसह नवीन ZIP सेव्ह झाली. |
| `zipExtract.savedZipNotice` | Saved a new ZIP with {count} files. | {count} फ़ाइलों के साथ नई ZIP सेव हो गई। | {count} फाइल्ससह नवीन ZIP सेव्ह झाली. |
| `zipExtract.noFilesSelected` | Select at least one file first. | पहले कम से कम एक फ़ाइल चुनें। | आधी किमान एक फाइल निवडा. |

---

## 4. Quick Action ZIP Results (`src/i18n/dicts/{en,hi,mr}/quickActions.ts`)

| key | English | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `quickActions.downloadZip` | Download ZIP | ZIP डाउनलोड करें | ZIP डाउनलोड करा |
| `quickActions.extractHere` | Extract here | यहीं निकालें | इथेच काढा |
| `quickActions.zipSavedOne` | 1 file saved in one ZIP | 1 फ़ाइल एक ZIP में सेव हुई | 1 फाइल एका ZIP मध्ये सेव्ह झाली |
| `quickActions.zipSavedMany` | {count} files saved in one ZIP | {count} फ़ाइलें एक ZIP में सेव हुईं | {count} फाइल्स एका ZIP मध्ये सेव्ह झाल्या |
| `quickActions.zipReadySr` | ZIP ready | ZIP तैयार है | ZIP तयार आहे |
