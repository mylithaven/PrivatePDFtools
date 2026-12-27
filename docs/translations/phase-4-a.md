# Phase 4 Batch 4A — Guide Translation Review Table

> **Status (`TR-2`):** Loaded into `src/guides/articles/{hi,mr}/`, `src/guides/meta.ts`, `src/guides/guideContent.ts`, `src/guides/loadGuide.ts`, `src/i18n/hiSeo.ts`, and `src/i18n/mrSeo.ts`. **Marathi (`mr`) copy is queued for native Marathi reader review (`TR-2`).**  
> **Scope:** 5 high-demand exam/OCR/privacy guides (brings translated guides from **3 / 13** to **8 / 13**; indexable sitemap URLs from **253** to **263**: `91` en, `86` hi, `86` mr).  
> **Dictionary keys:** No new `en`/`hi`/`mr` dictionary keys added (remains `2,401` keys).  
> **Verified facts (`TR-7`):** Exact UI button labels (`पिक्सल`/`पिक्सेल`, `लंबाई-चौड़ाई का अनुपात लॉक रखें`/`लांबी-रुंदीचे प्रमाण लॉक ठेवा`, `तय फ़ाइल साइज़`/`ठरलेला फाइल साइज`, `OCR को ऑफ़लाइन उपलब्ध करें`/`OCR ऑफलाइन उपलब्ध करा`, `.txt डाउनलोड करें`/`.txt डाउनलोड करा`), 90% fixed JPG quality in Image Resize, OCR DPI options (150/200/300), offline cache sizes (~1.4 MB Hindi / ~1.9 MB Marathi / ~13 MB total), Developer Tools Network tab & Wi-Fi offline test, and PDF rasterization limits match English source.

## SEO Metadata & Guide Card Copy

| Guide / Field | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- |
| `/guides/compress-pdf-privately` `seoTitle` | How to Compress a PDF Privately \| Private Toolkit | PDF को बिना अपलोड किए छोटा करें \| Private Toolkit | PDF अपलोड न करता लहान करा \| Private Toolkit |
| `/guides/compress-pdf-privately` `seoDescription` | Shrink large PDF files right inside your browser with no uploads. Understand how compression works, what changes, and when to use it. | बिना upload किए सीधे अपने browser में बड़ी PDF का साइज़ कम करें। जानें कि कंप्रेस कैसे काम करता है, क्या बदलता है, और इसे कब इस्तेमाल करें। | Upload न करता थेट तुमच्या browser मध्ये मोठ्या PDF चा साइज कमी करा. कॉम्प्रेशन कसे चालते, काय बदलते आणि ते कधी वापरावे ते जाणून घ्या. |
| `/guides/compress-pdf-privately` `title` | How to compress a PDF privately | PDF को बिना upload किए छोटा कैसे करें | PDF upload न करता लहान कशी करावी |
| `/guides/compress-pdf-privately` `summary` | Reduce PDF file size for email or upload portals locally, and understand the trade-off between size and sharpness. | ईमेल या upload पोर्टल के लिए अपने device पर ही PDF का साइज़ छोटा करें, और साइज़ व साफ़-सफ़ाई के अंतर को समझें। | ईमेल किंवा upload पोर्टलसाठी तुमच्याच device वर PDF चा साइज कमी करा आणि साइज व स्पष्टतेमधील फरक समजून घ्या. |
| `/guides/compress-pdf-privately` `toolLabel` | Open Compress PDF | Compress PDF खोलें | Compress PDF उघडा |
| `/guides/is-it-safe-to-use-online-pdf-tools` `seoTitle` | Is It Safe to Use Online PDF Tools? \| Private Toolkit | क्या Online PDF टूल सुरक्षित हैं? \| Private Toolkit | Online PDF टूल सुरक्षित आहेत का? \| Private Toolkit |
| `/guides/is-it-safe-to-use-online-pdf-tools` `seoDescription` | An honest guide to the privacy difference between upload-based PDF sites and browser-local tools, plus quick ways to check any site yourself. | Upload वाले PDF टूल और browser-local टूल में प्राइवेसी का अंतर समझें, और जानें कि किसी भी साइट को खुद एक मिनट में कैसे जाँचें। | Upload होणारे PDF टूल आणि browser-local टूलमधील प्रायव्हसीचा फरक जाणा आणि कोणतीही साइट स्वतः एका मिनिटात कशी तपासावी ते शिका. |
| `/guides/is-it-safe-to-use-online-pdf-tools` `title` | Is it safe to use online PDF tools? | क्या online PDF टूल इस्तेमाल करना सुरक्षित है? | Online PDF टूल वापरणे सुरक्षित आहे का? |
| `/guides/is-it-safe-to-use-online-pdf-tools` `summary` | Learn how to tell whether a PDF website uploads your files or processes them on your device, and what risks still apply. | जानें कि कोई PDF वेबसाइट आपकी file upload करती है या सीधे आपके डिवाइस पर प्रोसेस करती है, और कौन-से जोखिम फिर भी रहते हैं। | कोणतीही PDF वेबसाइट तुमची file upload करते की तुमच्याच डिवाइसवर प्रोसेस करते ते ओळखा आणि कोणते धोके तरीही असतात ते जाणा. |
| `/guides/is-it-safe-to-use-online-pdf-tools` `toolLabel` | Read Privacy & Limits | प्राइवेसी और सीमाएँ पढ़ें | प्रायव्हसी आणि मर्यादा वाचा |
| `/guides/resize-signature-image-exam-forms` `seoTitle` | Resize a Signature Image for Exam Forms \| Private Toolkit | एग्जाम फॉर्म के लिए साइन रीसाइज़ करें \| Private Toolkit | परीक्षा फॉर्मसाठी सही रिसाइज करा \| Private Toolkit |
| `/guides/resize-signature-image-exam-forms` `seoDescription` | Resize a scanned or photographed signature to exact pixels for exam forms directly in your browser. Simple steps and honest limits. | बिना upload किए browser में ही एग्जाम फॉर्म के लिए साइन की फ़ोटो को सही pixels और JPG में रीसाइज़ करें। आसान चरण और ज़रूरी सीमाएँ। | Upload न करता थेट browser मध्ये परीक्षा फॉर्मसाठी सहीचा फोटो अचूक pixels आणि JPG मध्ये रिसाइज करा. सोप्या पायऱ्या आणि मर्यादा. |
| `/guides/resize-signature-image-exam-forms` `title` | How to resize a signature image for exam forms | एग्जाम फॉर्म के लिए साइन की फ़ोटो रीसाइज़ कैसे करें | परीक्षा फॉर्मसाठी सहीचा फोटो रिसाइज कसा करावा |
| `/guides/resize-signature-image-exam-forms` `summary` | Crop extra white paper, set exact width and height in pixels, and meet KB limits for Indian exam and recruitment forms privately. | फ़ालतू सफ़ेद कागज़ काटें, सही pixel चौड़ाई व ऊँचाई सेट करें, और भारतीय परीक्षा व भर्ती फॉर्म के लिए KB सीमा सुरक्षित रूप से पूरी करें। | जास्तीचा पांढरा कागद क्रॉप करा, अचूक pixel रुंदी व उंची सेट करा आणि परीक्षा व भरती फॉर्मसाठी KB मर्यादा सुरक्षितपणे पूर्ण करा. |
| `/guides/resize-signature-image-exam-forms` `toolLabel` | Open Image Resize | Image Resize खोलें | Image Resize उघडा |
| `/guides/hindi-ocr-pdf-and-images` `seoTitle` | Hindi OCR for Scanned PDFs and Images \| Private Toolkit | स्कैन PDF व फ़ोटो से हिंदी text निकालें \| Private Toolkit | स्कॅन PDF व फोटोतून हिंदी text काढा \| Private Toolkit |
| `/guides/hindi-ocr-pdf-and-images` `seoDescription` | Extract Devanagari Hindi text from scanned PDFs, notices, and photos right in your browser with no file uploads. | बिना file upload किए सीधे अपने browser में स्कैन PDF, नोटिस और फ़ोटो से देवनागरी हिंदी text निकालें। आसान चरण और ऑफ़लाइन कैश जानकारी। | File upload न करता थेट तुमच्या browser मध्ये स्कॅन PDF, नोटीस आणि फोटोमधून देवनागरी हिंदी text काढा. सोप्या पायऱ्या आणि मर्यादा. |
| `/guides/hindi-ocr-pdf-and-images` `title` | How to extract Hindi text from scanned PDFs and images | स्कैन PDF और फ़ोटो से हिंदी text कैसे निकालें | स्कॅन PDF आणि फोटोतून हिंदी text कसे काढावे |
| `/guides/hindi-ocr-pdf-and-images` `summary` | Read printed Hindi (Devanagari) text from scanned PDFs or photos using Hindi PDF OCR and Hindi Image to Text, directly on your device. | Hindi PDF OCR और Hindi Image to Text से सीधे अपने डिवाइस पर स्कैन PDF या फ़ोटो का छपा हुआ देवनागरी हिंदी text निकालें। | Hindi PDF OCR आणि Hindi Image to Text वापरून थेट तुमच्या डिवाइसवर स्कॅन PDF किंवा फोटोमधील छापलेले हिंदी (देवनागरी) text काढा. |
| `/guides/hindi-ocr-pdf-and-images` `toolLabel` | Open Hindi PDF OCR | Hindi PDF OCR खोलें | Hindi PDF OCR उघडा |
| `/guides/marathi-ocr-pdf-and-images` `seoTitle` | Marathi OCR for Scanned PDFs and Images \| Private Toolkit | स्कैन PDF व फ़ोटो से मराठी text निकालें \| Private Toolkit | स्कॅन PDF व फोटोतून मराठी text काढा \| Private Toolkit |
| `/guides/marathi-ocr-pdf-and-images` `seoDescription` | Extract Marathi (Devanagari) text from scanned PDFs, circulars, and photos privately in your browser without uploading files. | बिना file upload किए सीधे अपने browser में स्कैन PDF, परिपत्र और फ़ोटो से देवनागरी मराठी text निकालें। आसान चरण और सीमाएँ। | File upload न करता थेट तुमच्या browser मध्ये स्कॅन PDF, परिपत्रके आणि फोटोमधून देवनागरी मराठी text काढा. सोप्या पायऱ्या व मर्यादा. |
| `/guides/marathi-ocr-pdf-and-images` `title` | How to extract Marathi text from scanned PDFs and images | स्कैन PDF और फ़ोटो से मराठी text कैसे निकालें | स्कॅन PDF आणि फोटोतून मराठी text कसे काढावे |
| `/guides/marathi-ocr-pdf-and-images` `summary` | Turn scanned Marathi circulars, forms, and photos into editable text with Marathi PDF OCR and Marathi Image to Text, processed locally. | Marathi PDF OCR और Marathi Image to Text की मदद से सीधे अपने डिवाइस पर स्कैन मराठी परिपत्र, फ़ॉर्म और फ़ोटो को एडिटेबल text में बदलें। | Marathi PDF OCR आणि Marathi Image to Text वापरून थेट तुमच्या डिवाइसवर स्कॅन मराठी परिपत्रके, फॉर्म आणि फोटो एडिट करण्यायोग्य text मध्ये बदला. |
| `/guides/marathi-ocr-pdf-and-images` `toolLabel` | Open Marathi PDF OCR | Marathi PDF OCR खोलें | Marathi PDF OCR उघडा |

## Section Headings Summary

| Guide | Section | English (`en`) | Hindi (`hi`) | Marathi (`mr`) |
| --- | --- | --- | --- | --- |
| `compress-pdf-privately` | 2 | Steps to shrink a PDF without uploading it | बिना upload किए PDF छोटी करने के चरण | Upload न करता PDF लहान करण्याच्या पायऱ्या |
| `compress-pdf-privately` | 3 | Honest trade-offs to know first | पहले जानने लायक ज़रूरी बातें | आधी जाणून घेण्यासारख्या महत्त्वाच्या गोष्टी |
| `compress-pdf-privately` | 4 | Tips for better results | बेहतर नतीजों के लिए सुझाव | चांगल्या निकालासाठी टिप्स |
| `is-it-safe-to-use-online-pdf-tools` | 2 | When upload-based tools are usually fine vs. risky | Upload वाले टूल कब ठीक हैं और कब जोखिम भरे | Upload टूल कधी ठीक असतात आणि कधी धोकादायक |
| `is-it-safe-to-use-online-pdf-tools` | 3 | How to check any PDF site yourself | किसी भी PDF साइट को खुद कैसे जाँचें | कोणतीही PDF साइट स्वतः कशी तपासावी |
| `is-it-safe-to-use-online-pdf-tools` | 4 | Limits of local tools too | लोकल टूल्स की भी अपनी सीमाएँ | लोकल टूलच्याही काही मर्यादा |
| `resize-signature-image-exam-forms` | 2 | Steps to prepare your signature image | साइन की फ़ोटो तैयार करने के चरण | सहीचा फोटो तयार करण्याच्या पायऱ्या |
| `resize-signature-image-exam-forms` | 3 | What to do about KB size limits | KB साइज़ सीमा होने पर क्या करें | KB साइज मर्यादेसाठी काय करावे |
| `resize-signature-image-exam-forms` | 4 | Honest limits and tips | ज़रूरी सीमाएँ और सुझाव | महत्त्वाच्या मर्यादा आणि टिप्स |
| `hindi-ocr-pdf-and-images` | 2 | How to extract Hindi text | हिंदी text कैसे निकालें | हिंदी text कसे काढावे |
| `hindi-ocr-pdf-and-images` | 3 | First-time download and offline use | पहली बार डाउनलोड और ऑफ़लाइन इस्तेमाल | पहिल्यांदा डाउनलोड आणि ऑफलाइन वापर |
| `hindi-ocr-pdf-and-images` | 4 | Honest limits and tips | ज़रूरी सीमाएँ और सुझाव | महत्त्वाच्या मर्यादा आणि टिप्स |
| `marathi-ocr-pdf-and-images` | 2 | How to extract Marathi text | मराठी text कैसे निकालें | मराठी text कसे काढावे |
| `marathi-ocr-pdf-and-images` | 3 | First-time download and offline use | पहली बार डाउनलोड और ऑफ़लाइन इस्तेमाल | पहिल्यांदा डाउनलोड आणि ऑफलाइन वापर |
| `marathi-ocr-pdf-and-images` | 4 | Honest limits and tips | ज़रूरी सीमाएँ और सुझाव | महत्त्वाच्या मर्यादा आणि टिप्स |

## Search Keywords Added (`src/guides/meta.ts`)

| Guide | Hindi Keywords (`hi.keywords`) | Marathi Keywords (`mr.keywords`) |
| --- | --- | --- |
| `compress-pdf-privately` | `bina upload kiye pdf chota kaise kare`, `pdf compress kaise kare offline`, `private pdf compressor hindi`, `pdf file size kam kare browser me` | `upload na karta pdf lahan kashi karavi`, `pdf compress offline marathi`, `pdf file size kami kara browser madhe`, `private pdf compressor marathi` |
| `is-it-safe-to-use-online-pdf-tools` | `online pdf tool safe hai kya`, `kya pdf website surakshit hoti hai`, `local vs online pdf tools hindi`, `pdf privacy check kaise kare` | `online pdf tool surakshit aahe ka`, `pdf website safe aahe ka marathi`, `local vs online pdf privacy marathi`, `pdf site check kashi karavi` |
| `resize-signature-image-exam-forms` | `signature resize kaise kare exam form`, `sign photo 10kb 20kb kaise banaye`, `signature image pixels resize hindi`, `exam form ke liye sign photo kaise banaye` | `signature resize kashi karavi marathi`, `sahi photo 10kb 20kb kasa banvaycha`, `exam form signature pixel size marathi`, `bharti form sahi photo resize` |
| `hindi-ocr-pdf-and-images` | `hindi ocr pdf to text kaise kare`, `scanned pdf se hindi text kaise nikale`, `photo se hindi text copy kaise kare`, `devanagari ocr offline browser` | `hindi ocr marathi guide`, `scan pdf madhun hindi text kase kadhave`, `photo madhun hindi text copy`, `devanagari hindi ocr browser` |
| `marathi-ocr-pdf-and-images` | `marathi ocr pdf to text kaise kare`, `scanned pdf se marathi text kaise nikale`, `photo se marathi text copy`, `marathi devanagari ocr offline` | `marathi ocr pdf to text kase karave`, `scan pdf madhun marathi text kase kadhave`, `photo madhun marathi text copy`, `marathi devanagari ocr offline` |

## Source Files Created / Updated
- `src/guides/articles/hi/{compress-pdf-privately,is-it-safe-to-use-online-pdf-tools,resize-signature-image-exam-forms,hindi-ocr-pdf-and-images,marathi-ocr-pdf-and-images}.ts`
- `src/guides/articles/mr/{compress-pdf-privately,is-it-safe-to-use-online-pdf-tools,resize-signature-image-exam-forms,hindi-ocr-pdf-and-images,marathi-ocr-pdf-and-images}.ts`
- `src/guides/guideContent.ts`, `src/guides/loadGuide.ts`, `src/guides/meta.ts`
- `src/i18n/hiSeo.ts`, `src/i18n/mrSeo.ts`, `src/i18n/seo.test.ts`
