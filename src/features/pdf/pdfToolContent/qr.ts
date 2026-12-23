import type { ToolGuideContent } from './types';

export const QR_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  "/qr/qr-generator": {
    steps: [
      "Type text or paste a URL into the content field to render a live QR preview.",
      "Customize output size, foreground/background colors, quiet-zone margin, and error correction level.",
      "Click Download PNG to save the QR code image directly to your device.",
    ],
    privacyLines: [
      "QR codes are generated locally with the qrcode library inside your browser memory.",
      "Nothing you type or encode is sent to any server or wrapped in tracking redirects.",
    ],
    faqs: [
      {
        question: "Do generated QR codes expire?",
        answer: "No. They encode your exact text or URL directly with no tracking redirects or external services.",
      },
      {
        question: "What size and error correction level should I choose?",
        answer: "512 px and level M (15%) work well for most screens and printouts. Choose 1024 px or level H (30%) for larger prints or codes that might get partially smudged.",
      },
      {
        question: "Can I scan a QR code I already have?",
        answer: "Yes. Open the QR Code Reader tool to decode codes from an image upload or your device camera.",
      },
    ],
    hi: {
      steps: [
        "text लिखें या कोई link पेस्ट करें, तुरंत QR कोड का प्रीव्यू दिखेगा।",
        "अपनी ज़रूरत के हिसाब से साइज़, रंग, किनारों का मार्जिन और error correction सेट करें।",
        "डाउनलोड बटन पर क्लिक करके PNG file अपने डिवाइस में सेव करें।",
      ],
      privacyLines: [
        "QR कोड आपके browser की मेमोरी में qrcode लाइब्रेरी से तुरंत बनता है।",
        "जो text या link आप लिखते हैं, वह किसी सर्वर पर नहीं जाता और उसमें कोई tracking link नहीं जुड़ता।",
      ],
      faqs: [
        {
          question: "क्या यहाँ बनाए गए QR कोड कभी एक्सपायर होते हैं?",
          answer: "नहीं। इनमें आपका असली text या link सीधे रहता है, इसलिए बिना किसी बाहरी सर्विस के ये हमेशा काम करते हैं।",
        },
        {
          question: "कौन-सा साइज़ और error correction चुनना ठीक रहेगा?",
          answer: "स्क्रीन और साधारण प्रिंट के लिए 512 px और level M (15%) अच्छा रहता है। बड़े प्रिंट या हल्के निशान वाली जगह के लिए 1024 px या level H (30%) चुनें।",
        },
        {
          question: "क्या मैं पहले से मौजूद QR कोड को स्कैन कर सकता हूँ?",
          answer: "हाँ। फ़ोटो से या डिवाइस कैमरे से कोड पढ़ने के लिए QR कोड रीडर टूल खोलें।",
        },
      ],
    },
    mr: {
      steps: [
        "text लिहा किंवा कोणतीही लिंक पेस्ट करा, लगेच QR कोडचा प्रिव्ह्यू दिसेल.",
        "गरजेनुसार साइज, रंग, कडांवरचं मार्जिन आणि error correction सेट करा.",
        "डाउनलोड बटणावर क्लिक करून PNG file तुमच्या डिवाइसवर सेव्ह करा.",
      ],
      privacyLines: [
        "QR कोड तुमच्या browser मेमरीमध्ये qrcode लायब्ररीने लगेच तयार होतो.",
        "तुम्ही लिहिलेलं text किंवा लिंक कोणत्याही सर्व्हरवर जात नाही आणि त्यात कोणतीही ट्रॅकिंग लिंक जोडली जात नाही.",
      ],
      faqs: [
        {
          question: "इथे बनवलेले QR कोड कधी एक्सपायर होतात का?",
          answer: "नाही. त्यात तुमचं मूळ text किंवा लिंक थेट असते, त्यामुळे बाहेरच्या कोणत्याही सर्विसशिवाय हे नेहमी चालतात.",
        },
        {
          question: "कोणता साइज आणि error correction निवडावा?",
          answer: "स्क्रीन आणि साध्या प्रिंटसाठी 512 px आणि level M (15%) योग्य राहतं. मोठ्या प्रिंटसाठी किंवा थोडा डाग पडू शकणाऱ्या जागेसाठी 1024 px किंवा level H (30%) निवडा.",
        },
        {
          question: "माझ्याकडे आधीच असलेला QR कोड स्कॅन करता येतो का?",
          answer: "हो. फोटोमधून किंवा डिवाइस कॅमेऱ्याने कोड वाचण्यासाठी QR कोड रीडर टूल उघडा.",
        },
      ],
    },
  },
  "/qr/qr-reader": {
    steps: [
      "Upload an image containing a QR code, or switch to Camera scan to use your device camera.",
      "Wait for the browser BarcodeDetector API to decode the QR code locally on your device.",
      "Copy the decoded text or open the URL directly.",
    ],
    privacyLines: [
      "Image uploads and live camera frames are processed entirely on-device via BarcodeDetector.",
      "No photos or camera video ever leave your browser or touch a server.",
    ],
    faqs: [
      {
        question: "Why is the QR scanner unavailable in my browser?",
        answer: "The reader uses the built-in browser BarcodeDetector API, which is not supported in every browser (such as desktop Firefox). Try Chrome, Edge, or Safari on a supported device.",
      },
      {
        question: "Are camera frames recorded or uploaded?",
        answer: "No. Frames are scanned directly in browser memory and discarded immediately when you stop the camera or leave the page.",
      },
      {
        question: "Need to create a QR code instead?",
        answer: "Use the separate QR Code Generator tool to turn text or links into downloadable PNG QR codes.",
      },
    ],
  },
  "/qr/upi-qr": {
    steps: [
      "Enter the payee UPI ID (such as name@okaxis) and payee name.",
      "Optionally enter a fixed amount in INR or a short payment note.",
      "Scan the preview once with a UPI app to confirm the payee name and UPI ID, then click Download PNG.",
    ],
    privacyLines: [
      "The UPI link and QR image are built locally inside your browser using the qrcode library.",
      "Check the UPI ID carefully before printing or sharing. We do not process payments, verify accounts, or store any details.",
    ],
    faqs: [
      {
        question: "Does Private Toolkit process or track UPI payments?",
        answer: "No. This tool only encodes a standard upi://pay link into a static PNG QR image. All payments happen directly between the payer’s UPI app and their bank.",
      },
      {
        question: "What if I leave the amount field blank?",
        answer: "When left blank, the payer can type any amount in their UPI app after scanning—useful for shops or donations.",
      },
      {
        question: "Why should I test-scan before printing?",
        answer: "A single typo in the UPI ID can send money to the wrong account or cause errors. Always verify the encoded data and test-scan once before sharing or printing.",
      },
    ],
  },
  "/qr/wifi-qr": {
    steps: [
      "Enter your Wi-Fi network name (SSID) exactly as it appears on devices (case-sensitive).",
      "Choose the security type (WPA/WPA2/WPA3, WEP, or None) and enter the password if needed.",
      "Tick Hidden network if your router does not broadcast its name, then click Download PNG.",
    ],
    privacyLines: [
      "Your Wi-Fi password is encoded inside browser memory and is never uploaded or stored anywhere.",
      "Anyone who scans the generated QR code can view the password, so share it only with trusted guests.",
    ],
    faqs: [
      {
        question: "Which security option should I pick?",
        answer: "Most home and office routers use WPA/WPA2/WPA3. Choose WEP only for legacy routers or None for open public networks.",
      },
      {
        question: "Do special characters in Wi-Fi passwords work?",
        answer: "Yes. Backslashes, semicolons, commas, colons, and quotes are automatically escaped using the standard Wi-Fi QR format.",
      },
      {
        question: "Will it work on both Android and iPhone?",
        answer: "Yes. Modern Android and iPhone camera apps recognize standard WIFI: QR codes and prompt to join the network automatically.",
      },
    ],
  },
  "/qr/contact-qr": {
    steps: [
      "Enter the full name and any optional phone number, email address, or postal address.",
      "Customize the PNG size, error correction level, quiet margin, or colors if needed.",
      "Click Download PNG to save your vCard contact QR code for business cards, badges, or email signatures.",
    ],
    privacyLines: [
      "Your contact details are formatted into a vCard 3.0 payload locally inside your browser.",
      "Nothing you type is sent to a server, stored online, or wrapped in tracking redirects.",
    ],
    faqs: [
      {
        question: "What format does the Contact QR code use?",
        answer: "It uses the standard vCard 3.0 format, which Android and iPhone cameras open directly as a “Save contact” prompt.",
      },
      {
        question: "Do I have to fill in every field?",
        answer: "No. Only the full name is required—empty phone, email, or address fields are omitted so the QR code stays simple and easy to scan.",
      },
      {
        question: "Why does the QR pattern look dense with a long address?",
        answer: "More text adds more squares. Choose a larger PNG size (512–1024 px) and keep strong foreground/background contrast for reliable scanning.",
      },
    ],
  },
  "/qr/barcode-generator": {
    steps: [
      "Choose Code 128 (for general ASCII text/IDs) or EAN-13 (13-digit numeric barcode).",
      "Enter your value—EAN-13 validates the 13th check digit automatically and offers a one-click fix if needed.",
      "Adjust bar width, height, quiet margin, or colors, then click Download PNG or Download SVG.",
    ],
    privacyLines: [
      "Barcodes are rendered locally inside your browser using a dynamically loaded JsBarcode module.",
      "No codes or downloads are uploaded, stored, or tracked anywhere.",
    ],
    faqs: [
      {
        question: "Does generating an EAN-13 barcode register my product for retail?",
        answer: "No. A barcode printed here does not give you a registered retail product number (GS1). Official retail numbers must be licensed from GS1.",
      },
      {
        question: "How is the EAN-13 check digit validated?",
        answer: "It applies the standard Modulo-10 check over the first 12 digits (alternating weights 1 and 3). If the 13th digit does not match, a one-click fix shows the correct digit.",
      },
      {
        question: "Should I download PNG or SVG for printing?",
        answer: "SVG stays razor-sharp at any print size and is best for labels or PDFs. PNG is convenient for quick sharing or pasting into documents. Scanning always depends on print quality and contrast.",
      },
    ],
  },
};
