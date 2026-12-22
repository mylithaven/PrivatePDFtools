export const HOME_INTRO_HEADING = 'About Private Toolkit';

export const HOME_INTRO_PARAGRAPHS: readonly string[] = [
  'Private Toolkit is a collection of everyday file utilities that run inside your web browser. It is designed for common tasks with documents, photos, and codes without installing desktop software.',
  'Every tool reads and edits your file in your browser memory on your own phone or computer. Your files are never uploaded to a server, never stored in a database, and never sent over the network. You can confirm this yourself by opening the browser Network tab or turning off your internet connection after a tool has loaded.',
  'The site groups tools into four main areas. PDF tools help you merge, split, rotate, delete, reorder, crop, sign, redact, unlock, compress, and read text from scanned PDFs. Convert tools move files between Word (.docx), Markdown, text, images, and PDF. Image tools compress, resize, crop, convert, blur, watermark, generate favicons, remove portrait backgrounds, and strip GPS location data. QR tools create and scan codes for links, UPI payments, Wi-Fi networks, vCard contacts, and standard barcodes.',
  'No account, sign-up, or subscription is needed. Open any tool, choose your file, and save the result directly to your device.',
];

export function buildHomeJsonLd(siteUrl: string): Array<Record<string, unknown>> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (web browser)',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ];
}
