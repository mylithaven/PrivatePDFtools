import type { GuideSection } from '../../types';

export const sections: GuideSection[] = [
  {
    paragraphs: [
      'अनेक job portals आणि HR emails मध्ये फक्त एकच PDF file upload करण्याची परवानगी असते. Resume, cover letter, गुणपत्रिका (marksheets) आणि अनुभव प्रमाणपत्रे (experience letters) वेगवेगळी पाठवण्याऐवजी ती सर्व जोडून एकच document तयार करणे जास्त व्यवस्थित दिसते.',
      'या कागदपत्रांमध्ये तुमचा फोन नंबर, पत्ता आणि गुणांसारखी वैयक्तिक माहिती असते. Merge PDF वापरून ती जोडण्याचे संपूर्ण काम तुमच्याच phone किंवा computer च्या browser मध्ये होते — कोणतीही file server वर upload होत नाही.',
    ],
  },
  {
    heading: 'नोकरी अर्जासाठी कागदपत्रे एका PDF मध्ये जोडण्याच्या पायऱ्या',
    paragraphs: [
      'जर एखादे प्रमाणपत्र अजून photo (JPG किंवा PNG) स्वरूपात असेल, तर आधी Images to PDF वापरून त्याची PDF बनवून घ्या. त्यानंतर या पायऱ्या वापरा:',
    ],
    bullets: [
      'Merge PDF उघडा आणि तुमच्या device मधून दोन किंवा अधिक PDF files निवडा (2 पेक्षा कमी files असल्यास बटणावर किमान 2 PDF जोडा दिसते).',
      'त्या HR manager ला हव्या त्या क्रमाने लावा — उदा. आधी resume, नंतर cover letter, आणि त्यानंतर पदवी (degree) व अनुभव प्रमाणपत्रे.',
      'Files चा क्रम बदलण्यासाठी computer वर drag-and-drop वापरा, किंवा phone वर वर-खाली (up/down) arrow बटणे दाबा.',
      'एखाद्या PDF ला password असेल, तर विचारल्यावर password टाका जेणेकरून ती memory मध्ये unlock होईल.',
      'नवीन फाइलचे नाव बॉक्समध्ये स्पष्ट नाव द्या, जसे की FirstName-LastName-Application.',
      'PDF जोडा वर क्लिक करा, एकूण पाने व file size तपासा आणि तयार झालेली एक file डाउनलोड करा.',
    ],
  },
  {
    heading: 'लक्षात ठेवण्याच्या महत्त्वाच्या मर्यादा',
    paragraphs: [
      'Merge PDF संपूर्ण files वर-खाली करते, एकाच फाइलमधील वेगवेगळी पाने नाही. जर एकाच PDF मधील पाने मागे-पुढे झाली असतील, तर ती आधी Reorder PDF Pages ने नीट करून घ्या.',
      'जोडताना जेव्हा password-protected PDF unlock केली जाते, तेव्हा तिची पाने images मधून पुन्हा तयार केली जातात. त्यामुळे त्या locked पानांवरील text नंतर select किंवा search करता येणार नाही.',
      'खूप मोठी scanned प्रमाणपत्रे जोडल्याने PDF जड होऊ शकते, आणि खूप मोठ्या files जुन्या phones वर हळू चालू शकतात. Merge PDF files आपोआप compress करत नाही. Job portal वर साइजची मर्यादा असल्यास, शेवटी तयार झालेली PDF नंतर Compress PDF मधून लहान करून घ्या.',
    ],
  },
  {
    heading: 'अर्ज पाठवण्यापूर्वी शेवटची तपासणी',
    paragraphs: [
      'Apply करण्यापूर्वी जोडलेली PDF एकदा सुरुवातीपासून शेवटपर्यंत उघडून पहा. प्रत्येक पान सरळ आहे का, योग्य क्रमाने आहे का, आणि सामान्य स्क्रीनवर स्पष्ट वाचता येते का याची खात्री करा.',
    ],
  },
];
