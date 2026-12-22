import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Many job portals and HR emails allow only one PDF upload. Instead of sending separate files for your resume, cover letter, marksheets, and experience letters, it is cleaner to join them into a single document.",
      "These documents contain personal details like your phone number, address, and marks. Joining them with Merge PDF happens directly in your browser on your own phone or computer. No file is uploaded to any server."
    ]
  },
  {
    "heading": "Steps to combine your application documents",
    "paragraphs": [
      "If any certificate is still a photo (JPG or PNG), convert it to PDF first using Images to PDF. Then follow these steps:"
    ],
    "bullets": [
      "Open Merge PDF and select two or more PDF files from your device.",
      "Arrange them in the order an HR manager expects—for example, resume first, then cover letter, then degree and experience letters.",
      "Use drag-and-drop on a computer or the up and down arrow buttons on a phone to reorder files.",
      "If any PDF is password-protected, enter its password when asked so it can be unlocked in memory.",
      "Type a clear name in the Output filename box, such as FirstName-LastName-Application.",
      "Click Merge PDFs, check the total page count and file size, and download the single file."
    ]
  },
  {
    "heading": "Honest limits to keep in mind",
    "paragraphs": [
      "Merge PDF moves whole files up and down, not individual pages inside one file. If pages inside a single PDF are mixed up, fix that first with Reorder PDF Pages.",
      "When you unlock a password-protected PDF during merging, its pages are rebuilt from images. That means text on those locked pages may no longer be selectable or searchable.",
      "Adding many large scanned certificates can create a heavy PDF, and very large files may run slowly on older phones. Merge PDF does not compress files automatically. If the job portal has a size limit, run the final PDF through Compress PDF afterwards."
    ]
  },
  {
    "heading": "Quick final check",
    "paragraphs": [
      "Before you apply, open the joined PDF once from start to finish. Check that every page is right-side up, in the correct order, and clear enough to read on a normal screen."
    ]
  }
];
