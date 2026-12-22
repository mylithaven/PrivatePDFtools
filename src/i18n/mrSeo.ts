import type { LocaleSeoEntry } from './seo';

// Per-route Marathi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Marathi-tagged title and description.
export const mrSeo: Partial<Record<string, LocaleSeoEntry>> = {
  '/': {
    title: 'Private Toolkit – मोफत, अपलोडशिवाय PDF आणि फोटो टूल्स',
    description:
      'थेट तुमच्या ब्राउझरमध्ये PDF आणि फोटो जोडा, वेगळे करा, फिरवा, छोटे करा आणि एडिट करा. मोफत, सोपे, अपलोड नाही आणि अकाउंट नाही.',
  },
  '/about': {
    title: 'आमच्याबद्दल | Private Toolkit',
    description:
      'Private Toolkit काय आहे, ब्राउझरमध्ये लोकल प्रोसेसिंग 3 सोप्या टप्प्यांत कसं चालतं, काय सपोर्ट नाही आणि आमच्याशी संपर्क कसा साधावा.',
  },
  '/privacy': {
    title: 'प्रायव्हसी आणि मर्यादा | Private Toolkit',
    description:
      'Private Toolkit अपलोड किंवा अकाउंटशिवाय तुमच्या PDF आणि फोटो ब्राउझर मेमरीमध्ये कसे प्रोसेस करतं आणि त्याच्या मर्यादा काय आहेत, ते जाणून घ्या.',
  },
};
