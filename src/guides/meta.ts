import { localizePath, type Locale } from '../i18n/seo';
import {
  GUIDE_TOOL_LINKS,
  getLocalizedGuideToolLabel,
  splitGuideTextWithToolLinks,
} from './toolLinks';
import type { GuideMeta } from './types';

export const GUIDES_INDEX_PATH = '/guides';

export { GUIDE_TOOL_LINKS, getLocalizedGuideToolLabel, splitGuideTextWithToolLinks };

export const GUIDE_META_LIST: GuideMeta[] = [
  {
    "slug": "merge-pdfs-without-uploading",
    "path": "/guides/merge-pdfs-without-uploading",
    "title": "How to merge PDFs without uploading them",
    "seoTitle": "How to Merge PDFs Without Uploading | Private Toolkit",
    "seoDescription": "Combine multiple PDF files directly in your browser without sending them to a server. Clear steps, privacy checks, and practical limits.",
    "summary": "Combine contracts, receipts, or study notes inside your browser memory so the files never leave your device.",
    "toolPath": "/pdf/merge",
    "toolLabel": "Open Merge PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/reorder",
        "label": "Reorder PDF Pages"
      },
      {
        "path": "/pdf/split",
        "label": "Split PDF"
      }
    ],
    "hi": {
      "title": "बिना upload किए PDF कैसे जोड़ें",
      "seoTitle": "बिना अपलोड किए PDF कैसे जोड़ें | Private Toolkit",
      "seoDescription": "बिना किसी server पर upload किए सीधे अपने browser में कई PDF फ़ाइलें जोड़ें। आसान चरण, प्राइवेसी जाँच और व्यावहारिक सीमाएँ।",
      "summary": "कॉन्ट्रैक्ट, रसीद या स्टडी नोट्स को सीधे browser मेमोरी में जोड़ें ताकि फ़ाइलें कभी आपके डिवाइस से बाहर न जाएँ।",
      "toolLabel": "Merge PDF खोलें",
      "keywords": [
        "bina upload kiye pdf merge kaise kare",
        "offline pdf kaise jode browser me",
        "private pdf merge hindi",
        "pdf join without upload"
      ]
    },
    "mr": {
      "title": "Upload न करता PDF कशा जोडाव्यात",
      "seoTitle": "अपलोड न करता PDF कशा जोडाव्यात | Private Toolkit",
      "seoDescription": "कोणत्याही server वर upload न करता थेट तुमच्या browser मध्ये अनेक PDF फाइल्स जोडा. सोप्या पायऱ्या, प्रायव्हसी तपासणी व मर्यादा.",
      "summary": "करार, पावत्या किंवा अभ्यासाच्या नोट्स थेट browser मेमरीमध्ये जोडा म्हणजे फाइल्स तुमच्या डिवाइसबाहेर जाणार नाहीत.",
      "toolLabel": "Merge PDF उघडा",
      "keywords": [
        "upload na karta pdf merge kashi karavi",
        "offline pdf jodaychi paddhat",
        "private pdf merge marathi",
        "pdf ekatra kashi karavi"
      ]
    }
  },
  {
    "slug": "compress-pdf-privately",
    "path": "/guides/compress-pdf-privately",
    "title": "How to compress a PDF privately",
    "seoTitle": "How to Compress a PDF Privately | Private Toolkit",
    "seoDescription": "Shrink large PDF files right inside your browser with no uploads. Understand how compression works, what changes, and when to use it.",
    "summary": "Reduce PDF file size for email or upload portals locally, and understand the trade-off between size and sharpness.",
    "toolPath": "/pdf/compress",
    "toolLabel": "Open Compress PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/split",
        "label": "Split PDF"
      },
      {
        "path": "/pdf/to-images",
        "label": "PDF to Images"
      }
    ],
    "hi": {
      "title": "PDF को बिना upload किए छोटा कैसे करें",
      "seoTitle": "PDF को बिना अपलोड किए छोटा करें | Private Toolkit",
      "seoDescription": "बिना upload किए सीधे अपने browser में बड़ी PDF का साइज़ कम करें। जानें कि कंप्रेस कैसे काम करता है, क्या बदलता है, और इसे कब इस्तेमाल करें।",
      "summary": "ईमेल या upload पोर्टल के लिए अपने device पर ही PDF का साइज़ छोटा करें, और साइज़ व साफ़-सफ़ाई के अंतर को समझें।",
      "toolLabel": "Compress PDF खोलें",
      "keywords": [
        "bina upload kiye pdf chota kaise kare",
        "pdf compress kaise kare offline",
        "private pdf compressor hindi",
        "pdf file size kam kare browser me"
      ]
    },
    "mr": {
      "title": "PDF upload न करता लहान कशी करावी",
      "seoTitle": "PDF अपलोड न करता लहान करा | Private Toolkit",
      "seoDescription": "Upload न करता थेट तुमच्या browser मध्ये मोठ्या PDF चा साइज कमी करा. कॉम्प्रेशन कसे चालते, काय बदलते आणि ते कधी वापरावे ते जाणून घ्या.",
      "summary": "ईमेल किंवा upload पोर्टलसाठी तुमच्याच device वर PDF चा साइज कमी करा आणि साइज व स्पष्टतेमधील फरक समजून घ्या.",
      "toolLabel": "Compress PDF उघडा",
      "keywords": [
        "upload na karta pdf lahan kashi karavi",
        "pdf compress offline marathi",
        "pdf file size kami kara browser madhe",
        "private pdf compressor marathi"
      ]
    }
  },
  {
    "slug": "remove-photo-location-gps",
    "path": "/guides/remove-photo-location-gps",
    "title": "How to remove a photo's location (GPS) data",
    "seoTitle": "How to Remove Photo GPS Location Data | Private Toolkit",
    "seoDescription": "Inspect and strip hidden GPS coordinates and camera EXIF metadata from photos locally in your browser before sharing online.",
    "summary": "Check for hidden GPS coordinates and camera details inside your photos, then remove them locally before sharing.",
    "toolPath": "/image/metadata",
    "toolLabel": "Open Remove Photo Location & Info",
    "secondaryLinks": [
      {
        "path": "/image/blur",
        "label": "Blur & Redact Image"
      },
      {
        "path": "/image/compress",
        "label": "Compress Image"
      }
    ],
    "hi": {
      "title": "फ़ोटो की लोकेशन (GPS) डेटा कैसे हटाएँ",
      "seoTitle": "फ़ोटो की GPS लोकेशन कैसे हटाएँ | Private Toolkit",
      "seoDescription": "ऑनलाइन शेयर करने से पहले सीधे browser में फ़ोटो से छुपी GPS लोकेशन और कैमरा EXIF जानकारी देखें और हटाएँ। बिना upload के।",
      "summary": "फ़ोटो के अंदर छुपी GPS लोकेशन और कैमरा जानकारी जाँचें, फिर शेयर करने से पहले उसे लोकल तरीके से हटा दें।",
      "toolLabel": "Remove Photo Location & Info खोलें",
      "keywords": [
        "photo se gps location kaise hataye",
        "photo exif data remove hindi",
        "remove photo metadata browser",
        "tasveer ki location kaise hataye"
      ]
    },
    "mr": {
      "title": "फोटोमधील लोकेशन (GPS) डेटा कसा काढावा",
      "seoTitle": "फोटोची GPS लोकेशन कशी काढावी | Private Toolkit",
      "seoDescription": "ऑनलाइन शेअर करण्यापूर्वी थेट browser मध्ये फोटोमधील लपलेली GPS लोकेशन व कॅमेरा EXIF माहिती पहा आणि काढा. अपलोडशिवाय.",
      "summary": "फोटोमध्ये लपलेले GPS कोऑर्डिनेट्स आणि कॅमेऱ्याची माहिती तपासा, आणि शेअर करण्यापूर्वी ती लोकल पद्धतीने काढा.",
      "toolLabel": "Remove Photo Location & Info उघडा",
      "keywords": [
        "photo madhun gps location kashi kadhavi",
        "photo exif data remove marathi",
        "photo metadata kasa kadhaycha",
        "photo location data remove offline"
      ]
    }
  },
  {
    "slug": "convert-word-to-pdf-offline",
    "path": "/guides/convert-word-to-pdf-offline",
    "title": "How to convert Word to PDF offline",
    "seoTitle": "How to Convert Word to PDF Offline | Private Toolkit",
    "seoDescription": "Turn .docx Word documents into PDFs locally in your browser with no uploads. Know what formatting works well and what can differ.",
    "summary": "Convert .docx files into PDFs right inside your browser without sending documents to an online converter, with honest layout notes.",
    "toolPath": "/convert/word-to-pdf",
    "toolLabel": "Open Word to PDF",
    "secondaryLinks": [
      {
        "path": "/convert/pdf-to-word",
        "label": "PDF to Word"
      },
      {
        "path": "/convert/markdown-to-pdf",
        "label": "Markdown to PDF"
      }
    ],
    "hi": {
      "title": "Word को PDF में ऑफ़लाइन कैसे बदलें",
      "seoTitle": "Word को PDF में ऑफ़लाइन बदलें | Private Toolkit",
      "seoDescription": "बिना upload किए सीधे browser में .docx Word फ़ाइलों को PDF बनाएँ। जानें कि कौन-सा लेआउट सही रहता है और कहाँ अंतर आ सकता है।",
      "summary": "दस्तावेज़ को किसी ऑनलाइन कन्वर्टर पर भेजे बिना browser में ही .docx फ़ाइल को PDF बनाएँ, ईमानदार लेआउट जानकारी के साथ।",
      "toolLabel": "Word to PDF खोलें",
      "keywords": [
        "word to pdf offline kaise kare",
        "docx to pdf bina upload",
        "word file pdf kaise banaye hindi",
        "local word to pdf browser"
      ]
    },
    "mr": {
      "title": "Word चे PDF मध्ये ऑफलाइन रूपांतर कसे करावे",
      "seoTitle": "Word चे PDF मध्ये ऑफलाइन रूपांतर | Private Toolkit",
      "seoDescription": "Upload न करता थेट browser मध्ये .docx Word फाइल्सचे PDF करा. कोणते लेआउट चांगले दिसते आणि कुठे बदल होऊ शकतो ते जाणा.",
      "summary": "कागदपत्र कोणत्याही ऑनलाइन कन्व्हर्टरवर न पाठवता browser मध्येच .docx फाइलचे PDF करा, स्पष्ट लेआउट टिप्ससह.",
      "toolLabel": "Word to PDF उघडा",
      "keywords": [
        "word to pdf offline marathi",
        "docx to pdf upload shivay",
        "word file pdf kashi banvaychi",
        "local word to pdf converter"
      ]
    }
  },
  {
    "slug": "remove-background-from-photo",
    "path": "/guides/remove-background-from-photo",
    "title": "How to remove a background from a photo",
    "seoTitle": "How to Remove Photo Background Locally | Private Toolkit",
    "seoDescription": "Cut out portrait backgrounds directly in your browser using a locally cached AI model. No uploads, clear size notice, and honest limits.",
    "summary": "Create transparent PNG cutouts from portraits right on your device using a self-hosted model—no cloud uploads required.",
    "toolPath": "/image/remove-background",
    "toolLabel": "Open Remove Background",
    "secondaryLinks": [
      {
        "path": "/image/editor",
        "label": "Crop & Edit Image"
      },
      {
        "path": "/image/blur",
        "label": "Blur & Redact Image"
      }
    ],
    "hi": {
      "title": "फ़ोटो का बैकग्राउंड कैसे हटाएँ",
      "seoTitle": "फ़ोटो का बैकग्राउंड लोकल हटाएँ | Private Toolkit",
      "seoDescription": "लोकल कैश्ड AI मॉडल से सीधे browser में पोर्ट्रेट फ़ोटो का बैकग्राउंड हटाएँ। बिना upload, साफ़ साइज़ जानकारी और ईमानदार सीमाएँ।",
      "summary": "क्लाउड upload के बिना, इसी साइट पर रखे गए मॉडल की मदद से अपने डिवाइस पर ही पोर्ट्रेट फ़ोटो से पारदर्शी PNG कटआउट बनाएँ।",
      "toolLabel": "Remove Background खोलें",
      "keywords": [
        "photo ka background kaise hataye",
        "background remove bina upload ke",
        "offline ai background remover hindi",
        "transparent png photo kaise banaye"
      ]
    },
    "mr": {
      "title": "फोटोचा background कसा काढावा",
      "seoTitle": "फोटोचा background लोकल काढा | Private Toolkit",
      "seoDescription": "लोकल कॅश्ड AI मॉडेलने थेट browser मध्ये पोर्ट्रेट फोटोचा background काढा. अपलोड नाही, स्पष्ट साइज माहिती व महत्त्वाच्या मर्यादा.",
      "summary": "क्लाउड upload शिवाय याच साइटवर ठेवलेल्या मॉडेलने तुमच्या डिवाइसवरच पोर्ट्रेट फोटोंचा पारदर्शक PNG कटआउट बनवा.",
      "toolLabel": "Remove Background उघडा",
      "keywords": [
        "photo cha background kasa kadhava",
        "background remove offline marathi",
        "ai background remover bina upload",
        "transparent png photo marathi"
      ]
    }
  },
  {
    "slug": "is-it-safe-to-use-online-pdf-tools",
    "path": "/guides/is-it-safe-to-use-online-pdf-tools",
    "title": "Is it safe to use online PDF tools?",
    "seoTitle": "Is It Safe to Use Online PDF Tools? | Private Toolkit",
    "seoDescription": "An honest guide to the privacy difference between upload-based PDF sites and browser-local tools, plus quick ways to check any site yourself.",
    "summary": "Learn how to tell whether a PDF website uploads your files or processes them on your device, and what risks still apply.",
    "toolPath": "/privacy",
    "toolLabel": "Read Privacy & Limits",
    "secondaryLinks": [
      {
        "path": "/pdf/merge",
        "label": "Merge PDF"
      },
      {
        "path": "/pdf/compress",
        "label": "Compress PDF"
      }
    ],
    "hi": {
      "title": "क्या online PDF टूल इस्तेमाल करना सुरक्षित है?",
      "seoTitle": "क्या Online PDF टूल सुरक्षित हैं? | Private Toolkit",
      "seoDescription": "Upload वाले PDF टूल और browser-local टूल में प्राइवेसी का अंतर समझें, और जानें कि किसी भी साइट को खुद एक मिनट में कैसे जाँचें।",
      "summary": "जानें कि कोई PDF वेबसाइट आपकी file upload करती है या सीधे आपके डिवाइस पर प्रोसेस करती है, और कौन-से जोखिम फिर भी रहते हैं।",
      "toolLabel": "प्राइवेसी और सीमाएँ पढ़ें",
      "keywords": [
        "online pdf tool safe hai kya",
        "kya pdf website surakshit hoti hai",
        "local vs online pdf tools hindi",
        "pdf privacy check kaise kare"
      ]
    },
    "mr": {
      "title": "Online PDF टूल वापरणे सुरक्षित आहे का?",
      "seoTitle": "Online PDF टूल सुरक्षित आहेत का? | Private Toolkit",
      "seoDescription": "Upload होणारे PDF टूल आणि browser-local टूलमधील प्रायव्हसीचा फरक जाणा आणि कोणतीही साइट स्वतः एका मिनिटात कशी तपासावी ते शिका.",
      "summary": "कोणतीही PDF वेबसाइट तुमची file upload करते की तुमच्याच डिवाइसवर प्रोसेस करते ते ओळखा आणि कोणते धोके तरीही असतात ते जाणा.",
      "toolLabel": "प्रायव्हसी आणि मर्यादा वाचा",
      "keywords": [
        "online pdf tool surakshit aahe ka",
        "pdf website safe aahe ka marathi",
        "local vs online pdf privacy marathi",
        "pdf site check kashi karavi"
      ]
    }
  },
  {
    "slug": "reduce-photo-size-to-50kb",
    "path": "/guides/reduce-photo-size-to-50kb",
    "title": "How to reduce photo size to 50 KB for an online form",
    "seoTitle": "Reduce Photo Size to 50 KB for Forms | Private Toolkit",
    "seoDescription": "Reduce a photo to under 50 KB for online forms right on your phone or computer with no uploads. Simple steps and honest limits.",
    "summary": "Shrink a passport photo or ID image to under 50 KB right in your browser, using the built-in target KB setting—with no uploads.",
    "toolPath": "/image/compress",
    "toolLabel": "Open Image Compress",
    "secondaryLinks": [
      {
        "path": "/image/resize",
        "label": "Image Resize"
      },
      {
        "path": "/image/editor",
        "label": "Crop & Edit Image"
      }
    ],
    "hi": {
      "title": "फ़ोटो का साइज़ 50 KB से कम कैसे करें",
      "seoTitle": "फ़ोटो का साइज़ 50 KB से कम कैसे करें | Private Toolkit",
      "seoDescription": "Online form के लिए फ़ोटो का साइज़ 50 KB से कम कैसे करें — बिना upload किए सीधे phone या computer पर। आसान चरण और ज़रूरी सीमाएँ।",
      "summary": "तय फ़ाइल साइज़ (KB) विकल्प से अपने browser में ही passport photo या ID फ़ोटो को 50 KB से कम करें — कोई upload नहीं।",
      "toolLabel": "Image Compress खोलें",
      "keywords": [
        "photo ka size 50 kb kaise kare",
        "photo 50kb se kam kaise kare",
        "passport photo compress 50kb",
        "online form photo size kam kaise kare"
      ]
    },
    "mr": {
      "title": "फोटोचा साइज 50 KB पेक्षा कमी कसा करावा",
      "seoTitle": "फोटोचा साइज 50 KB पेक्षा कमी करा | Private Toolkit",
      "seoDescription": "Online form साठी फोटोचा साइज 50 KB पेक्षा कमी कसा करावा — upload न करता थेट phone किंवा computer वर. सोप्या पायऱ्या आणि मर्यादा.",
      "summary": "ठरलेला फाइल साइज (KB) पर्याय वापरून तुमच्या browser मध्येच passport photo किंवा ID फोटो 50 KB पेक्षा कमी करा — upload न करता.",
      "toolLabel": "Image Compress उघडा",
      "keywords": [
        "photo size 50 kb kasa karava",
        "photo 50kb peksha kami kasa karava",
        "online form photo size kami karava",
        "passport photo 50kb marathi"
      ]
    }
  },
  {
    "slug": "reduce-pdf-under-200kb",
    "path": "/guides/reduce-pdf-under-200kb",
    "title": "How to reduce a PDF to under 200 KB",
    "seoTitle": "How to Reduce a PDF to Under 200 KB | Private Toolkit",
    "seoDescription": "Lower a PDF file size to under 200 KB in your browser without uploading personal documents. Step-by-step guide and honest limits.",
    "summary": "Make scanned marksheets, certificates, or ID PDFs smaller for strict upload limits directly on your device—and know what changes.",
    "toolPath": "/pdf/compress",
    "toolLabel": "Open Compress PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/split",
        "label": "Split PDF"
      },
      {
        "path": "/pdf/delete-pages",
        "label": "Delete PDF Pages"
      }
    ],
    "hi": {
      "title": "PDF का साइज़ 200 KB से कम कैसे करें",
      "seoTitle": "PDF का साइज़ 200 KB से कम कैसे करें | Private Toolkit",
      "seoDescription": "निजी दस्तावेज़ बिना upload किए अपने browser में ही PDF का साइज़ 200 KB से कम कैसे करें। आसान चरण और ज़रूरी सीमाएँ।",
      "summary": "Scanned marksheet, certificate या ID PDF को सख़्त upload limit के लिए अपने device पर ही छोटा करें — और जानें कि क्या बदलता है।",
      "toolLabel": "Compress PDF खोलें",
      "keywords": [
        "pdf ka size 200 kb se kam kaise kare",
        "pdf size kam kaise kare",
        "pdf compress under 200kb",
        "marksheet pdf chota kaise kare"
      ]
    },
    "mr": {
      "title": "PDF चा साइज 200 KB पेक्षा कमी कसा करावा",
      "seoTitle": "PDF चा साइज 200 KB पेक्षा कमी करा | Private Toolkit",
      "seoDescription": "वैयक्तिक कागदपत्रे upload न करता browser मध्येच PDF चा साइज 200 KB पेक्षा कमी कसा करावा. सोप्या पायऱ्या आणि महत्त्वाच्या मर्यादा.",
      "summary": "Scanned गुणपत्रिका, प्रमाणपत्रे किंवा ID PDF चा साइज कडक upload limit साठी तुमच्याच device वर कमी करा — आणि काय बदलते ते जाणा.",
      "toolLabel": "Compress PDF उघडा",
      "keywords": [
        "pdf size 200 kb peksha kami kasa karava",
        "pdf lahan kasa karava",
        "pdf compress 200kb marathi",
        "marksheet pdf size kami kasa karava"
      ]
    }
  },
  {
    "slug": "join-pdfs-for-job-application",
    "path": "/guides/join-pdfs-for-job-application",
    "title": "How to join PDFs for a job application",
    "seoTitle": "How to Join PDFs for a Job Application | Private Toolkit",
    "seoDescription": "Join your resume, cover letter, and certificates into one PDF on your own phone or computer with no uploads. Simple steps and tips.",
    "summary": "Combine your resume, cover letter, marksheets, and experience letters into one clean PDF inside your browser memory.",
    "toolPath": "/pdf/merge",
    "toolLabel": "Open Merge PDF",
    "secondaryLinks": [
      {
        "path": "/pdf/images-to-pdf",
        "label": "Images to PDF"
      },
      {
        "path": "/pdf/compress",
        "label": "Compress PDF"
      },
      {
        "path": "/pdf/reorder",
        "label": "Reorder PDF Pages"
      }
    ],
    "hi": {
      "title": "जॉब एप्लिकेशन के लिए PDF कैसे जोड़ें",
      "seoTitle": "जॉब एप्लिकेशन के लिए PDF कैसे जोड़ें | Private Toolkit",
      "seoDescription": "Resume, cover letter और certificates को बिना upload किए phone या computer पर एक PDF में कैसे जोड़ें। आसान चरण और ज़रूरी बातें।",
      "summary": "अपने browser की memory में ही resume, cover letter, marksheet और experience letters को एक साफ़ PDF में जोड़ें।",
      "toolLabel": "Merge PDF खोलें",
      "keywords": [
        "job application ke liye pdf merge kaise kare",
        "do pdf ko ek kaise kare",
        "resume aur certificate pdf join kaise kare",
        "ek pdf me sab document kaise lagaye"
      ]
    },
    "mr": {
      "title": "नोकरी अर्जासाठी PDF कशा जोडाव्यात",
      "seoTitle": "नोकरी अर्जासाठी PDF कशा जोडाव्यात | Private Toolkit",
      "seoDescription": "Resume, cover letter आणि प्रमाणपत्रे upload न करता phone किंवा computer वर एका PDF मध्ये कशी जोडायची. सोप्या पायऱ्या आणि टिप्स.",
      "summary": "तुमच्या browser memory मध्येच resume, cover letter, गुणपत्रिका आणि अनुभव प्रमाणपत्रे एका व्यवस्थित PDF मध्ये जोडा.",
      "toolLabel": "Merge PDF उघडा",
      "keywords": [
        "job application sathi pdf merge kase karave",
        "don pdf ek kase karave",
        "pdf jodaychya kashya",
        "resume ani certificate ek pdf kase banvayche"
      ]
    }
  },
  {
    "slug": "resize-signature-image-exam-forms",
    "path": "/guides/resize-signature-image-exam-forms",
    "title": "How to resize a signature image for exam forms",
    "seoTitle": "Resize a Signature Image for Exam Forms | Private Toolkit",
    "seoDescription": "Resize a scanned or photographed signature to exact pixels for exam forms directly in your browser. Simple steps and honest limits.",
    "summary": "Crop extra white paper, set exact width and height in pixels, and meet KB limits for Indian exam and recruitment forms privately.",
    "toolPath": "/image/resize",
    "toolLabel": "Open Image Resize",
    "secondaryLinks": [
      {
        "path": "/image/editor",
        "label": "Crop & Edit Image"
      },
      {
        "path": "/image/compress",
        "label": "Image Compress"
      }
    ],
    "hi": {
      "title": "एग्जाम फॉर्म के लिए साइन की फ़ोटो रीसाइज़ कैसे करें",
      "seoTitle": "एग्जाम फॉर्म के लिए साइन रीसाइज़ करें | Private Toolkit",
      "seoDescription": "बिना upload किए browser में ही एग्जाम फॉर्म के लिए साइन की फ़ोटो को सही pixels और JPG में रीसाइज़ करें। आसान चरण और ज़रूरी सीमाएँ।",
      "summary": "फ़ालतू सफ़ेद कागज़ काटें, सही pixel चौड़ाई व ऊँचाई सेट करें, और भारतीय परीक्षा व भर्ती फॉर्म के लिए KB सीमा सुरक्षित रूप से पूरी करें।",
      "toolLabel": "Image Resize खोलें",
      "keywords": [
        "signature resize kaise kare exam form",
        "sign photo 10kb 20kb kaise banaye",
        "signature image pixels resize hindi",
        "exam form ke liye sign photo kaise banaye"
      ]
    },
    "mr": {
      "title": "परीक्षा फॉर्मसाठी सहीचा फोटो रिसाइज कसा करावा",
      "seoTitle": "परीक्षा फॉर्मसाठी सही रिसाइज करा | Private Toolkit",
      "seoDescription": "Upload न करता थेट browser मध्ये परीक्षा फॉर्मसाठी सहीचा फोटो अचूक pixels आणि JPG मध्ये रिसाइज करा. सोप्या पायऱ्या आणि मर्यादा.",
      "summary": "जास्तीचा पांढरा कागद क्रॉप करा, अचूक pixel रुंदी व उंची सेट करा आणि परीक्षा व भरती फॉर्मसाठी KB मर्यादा सुरक्षितपणे पूर्ण करा.",
      "toolLabel": "Image Resize उघडा",
      "keywords": [
        "signature resize kashi karavi marathi",
        "sahi photo 10kb 20kb kasa banvaycha",
        "exam form signature pixel size marathi",
        "bharti form sahi photo resize"
      ]
    }
  },
  {
    "slug": "hindi-ocr-pdf-and-images",
    "path": "/guides/hindi-ocr-pdf-and-images",
    "title": "How to extract Hindi text from scanned PDFs and images",
    "seoTitle": "Hindi OCR for Scanned PDFs and Images | Private Toolkit",
    "seoDescription": "Extract Devanagari Hindi text from scanned PDFs, notices, and photos right in your browser with no file uploads.",
    "summary": "Read printed Hindi (Devanagari) text from scanned PDFs or photos using Hindi PDF OCR and Hindi Image to Text, directly on your device.",
    "toolPath": "/pdf/hindi-ocr",
    "toolLabel": "Open Hindi PDF OCR",
    "secondaryLinks": [
      {
        "path": "/image/hindi-ocr",
        "label": "Hindi Image to Text"
      },
      {
        "path": "/pdf/marathi-ocr",
        "label": "Marathi PDF OCR"
      },
      {
        "path": "/pdf/ocr",
        "label": "Scanned PDF to Text"
      }
    ],
    "hi": {
      "title": "स्कैन PDF और फ़ोटो से हिंदी text कैसे निकालें",
      "seoTitle": "स्कैन PDF व फ़ोटो से हिंदी text निकालें | Private Toolkit",
      "seoDescription": "बिना file upload किए सीधे अपने browser में स्कैन PDF, नोटिस और फ़ोटो से देवनागरी हिंदी text निकालें। आसान चरण और ऑफ़लाइन कैश जानकारी।",
      "summary": "Hindi PDF OCR और Hindi Image to Text से सीधे अपने डिवाइस पर स्कैन PDF या फ़ोटो का छपा हुआ देवनागरी हिंदी text निकालें।",
      "toolLabel": "Hindi PDF OCR खोलें",
      "keywords": [
        "hindi ocr pdf to text kaise kare",
        "scanned pdf se hindi text kaise nikale",
        "photo se hindi text copy kaise kare",
        "devanagari ocr offline browser"
      ]
    },
    "mr": {
      "title": "स्कॅन PDF आणि फोटोतून हिंदी text कसे काढावे",
      "seoTitle": "स्कॅन PDF व फोटोतून हिंदी text काढा | Private Toolkit",
      "seoDescription": "File upload न करता थेट तुमच्या browser मध्ये स्कॅन PDF, नोटीस आणि फोटोमधून देवनागरी हिंदी text काढा. सोप्या पायऱ्या आणि मर्यादा.",
      "summary": "Hindi PDF OCR आणि Hindi Image to Text वापरून थेट तुमच्या डिवाइसवर स्कॅन PDF किंवा फोटोमधील छापलेले हिंदी (देवनागरी) text काढा.",
      "toolLabel": "Hindi PDF OCR उघडा",
      "keywords": [
        "hindi ocr marathi guide",
        "scan pdf madhun hindi text kase kadhave",
        "photo madhun hindi text copy",
        "devanagari hindi ocr browser"
      ]
    }
  },
  {
    "slug": "marathi-ocr-pdf-and-images",
    "path": "/guides/marathi-ocr-pdf-and-images",
    "title": "How to extract Marathi text from scanned PDFs and images",
    "seoTitle": "Marathi OCR for Scanned PDFs and Images | Private Toolkit",
    "seoDescription": "Extract Marathi (Devanagari) text from scanned PDFs, circulars, and photos privately in your browser without uploading files.",
    "summary": "Turn scanned Marathi circulars, forms, and photos into editable text with Marathi PDF OCR and Marathi Image to Text, processed locally.",
    "toolPath": "/pdf/marathi-ocr",
    "toolLabel": "Open Marathi PDF OCR",
    "secondaryLinks": [
      {
        "path": "/image/marathi-ocr",
        "label": "Marathi Image to Text"
      },
      {
        "path": "/pdf/hindi-ocr",
        "label": "Hindi PDF OCR"
      },
      {
        "path": "/pdf/ocr",
        "label": "Scanned PDF to Text"
      }
    ],
    "hi": {
      "title": "स्कैन PDF और फ़ोटो से मराठी text कैसे निकालें",
      "seoTitle": "स्कैन PDF व फ़ोटो से मराठी text निकालें | Private Toolkit",
      "seoDescription": "बिना file upload किए सीधे अपने browser में स्कैन PDF, परिपत्र और फ़ोटो से देवनागरी मराठी text निकालें। आसान चरण और सीमाएँ।",
      "summary": "Marathi PDF OCR और Marathi Image to Text की मदद से सीधे अपने डिवाइस पर स्कैन मराठी परिपत्र, फ़ॉर्म और फ़ोटो को एडिटेबल text में बदलें।",
      "toolLabel": "Marathi PDF OCR खोलें",
      "keywords": [
        "marathi ocr pdf to text kaise kare",
        "scanned pdf se marathi text kaise nikale",
        "photo se marathi text copy",
        "marathi devanagari ocr offline"
      ]
    },
    "mr": {
      "title": "स्कॅन PDF आणि फोटोतून मराठी text कसे काढावे",
      "seoTitle": "स्कॅन PDF व फोटोतून मराठी text काढा | Private Toolkit",
      "seoDescription": "File upload न करता थेट तुमच्या browser मध्ये स्कॅन PDF, परिपत्रके आणि फोटोमधून देवनागरी मराठी text काढा. सोप्या पायऱ्या व मर्यादा.",
      "summary": "Marathi PDF OCR आणि Marathi Image to Text वापरून थेट तुमच्या डिवाइसवर स्कॅन मराठी परिपत्रके, फॉर्म आणि फोटो एडिट करण्यायोग्य text मध्ये बदला.",
      "toolLabel": "Marathi PDF OCR उघडा",
      "keywords": [
        "marathi ocr pdf to text kase karave",
        "scan pdf madhun marathi text kase kadhave",
        "photo madhun marathi text copy",
        "marathi devanagari ocr offline"
      ]
    }
  },
  {
    "slug": "create-and-scan-qr-codes-privately",
    "path": "/guides/create-and-scan-qr-codes-privately",
    "title": "How to create and scan QR codes privately in your browser",
    "seoTitle": "Create and Scan QR Codes Privately | Private Toolkit",
    "seoDescription": "Generate PNG QR codes with no tracking redirects and scan QR images or camera frames directly on your device.",
    "summary": "Make static QR codes with QR Code Generator and decode QR images or live camera feeds with QR Code Reader—all locally with no tracking or expiry.",
    "toolPath": "/qr/qr-generator",
    "toolLabel": "Open QR Code Generator",
    "secondaryLinks": [
      {
        "path": "/qr/qr-reader",
        "label": "QR Code Reader"
      },
      {
        "path": "/image/compress",
        "label": "Image Compress"
      }
    ],
    "hi": {
      "title": "अपने browser में निजी तौर पर QR कोड कैसे बनाएँ और स्कैन करें",
      "seoTitle": "निजी तौर पर QR कोड बनाएँ व स्कैन करें | Private Toolkit",
      "seoDescription": "बिना ट्रैकिंग रीडायरेक्ट वाले PNG QR कोड बनाएँ और सीधे अपने डिवाइस पर फ़ोटो या कैमरे से QR कोड स्कैन करें।",
      "summary": "QR Code Generator से बिना ट्रैकिंग या एक्सपायरी वाले स्टैटिक QR कोड बनाएँ और QR Code Reader से फ़ोटो या लाइव कैमरे से स्कैन करें।",
      "toolLabel": "QR Code Generator खोलें",
      "keywords": [
        "qr code kaise banaye offline",
        "qr code scan kaise kare browser me",
        "private qr generator hindi",
        "no tracking qr code png"
      ]
    },
    "mr": {
      "title": "तुमच्या browser मध्ये खाजगीपणे QR कोड कसा बनवावा व स्कॅन करावा",
      "seoTitle": "खाजगीपणे QR कोड बनवा व स्कॅन करा | Private Toolkit",
      "seoDescription": "ट्रॅकिंग रीडायरेक्टशिवाय PNG QR कोड बनवा आणि थेट तुमच्या डिवाइसवर फोटो किंवा कॅमेऱ्याने QR कोड स्कॅन करा.",
      "summary": "QR Code Generator ने ट्रॅकिंग किंवा एक्सपायरीशिवाय स्टॅटिक QR कोड बनवा आणि QR Code Reader ने फोटो किंवा लाइव कॅमेऱ्याने स्कॅन करा.",
      "toolLabel": "QR Code Generator उघडा",
      "keywords": [
        "qr code kasa banvaycha offline",
        "qr code scan kasa karava marathi",
        "private qr code generator marathi",
        "no tracking qr code png"
      ]
    }
  }
];

export function findGuideMetaByPath(path: string): GuideMeta | undefined {
  return GUIDE_META_LIST.find((guide) => guide.path === path);
}

export function getLocalizedGuideMeta(
  guide: GuideMeta,
  locale: 'en' | 'hi' | 'mr'
): GuideMeta {
  const localized = locale === 'hi' ? guide.hi : locale === 'mr' ? guide.mr : undefined;
  if (!localized) {
    return guide;
  }
  const secondaryLinks =
    localized.secondaryLinks ??
    guide.secondaryLinks?.map((link) => ({
      ...link,
      label: getLocalizedGuideToolLabel(link.path, link.label, locale),
    }));
  return {
    ...guide,
    title: localized.title,
    seoTitle: localized.seoTitle,
    seoDescription: localized.seoDescription,
    summary: localized.summary,
    toolLabel: localized.toolLabel,
    ...(secondaryLinks ? { secondaryLinks } : {}),
  };
}

export function buildGuidesIndexBreadcrumbJsonLd(
  siteUrl: string,
  locale: Locale = 'en'
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const homeLabel = locale === 'en' ? 'Home' : 'होम';
  const guidesLabel = locale === 'en' ? 'Guides' : 'गाइड्स';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${cleanUrl}${localizePath('/', locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: guidesLabel,
        item: `${cleanUrl}${localizePath(GUIDES_INDEX_PATH, locale)}`,
      },
    ],
  };
}

const DEFAULT_GUIDE_DATE = '2026-12-24';

export function buildGuideArticleJsonLd(
  siteUrl: string,
  guide: Pick<GuideMeta, 'title' | 'seoDescription' | 'path' | 'datePublished' | 'dateModified'>
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanUrl}${guide.path}`;
  const datePublished = guide.datePublished ?? DEFAULT_GUIDE_DATE;
  const dateModified = guide.dateModified ?? datePublished;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.seoDescription,
    datePublished,
    dateModified,
    url: pageUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
  };
}

export function buildGuideBreadcrumbJsonLd(
  siteUrl: string,
  guide: Pick<GuideMeta, 'title' | 'path'>,
  locale: Locale = 'en'
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const homeLabel = locale === 'en' ? 'Home' : 'होम';
  const guidesLabel = locale === 'en' ? 'Guides' : 'गाइड्स';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${cleanUrl}${localizePath('/', locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: guidesLabel,
        item: `${cleanUrl}${localizePath(GUIDES_INDEX_PATH, locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${cleanUrl}${localizePath(guide.path, locale)}`,
      },
    ],
  };
}
