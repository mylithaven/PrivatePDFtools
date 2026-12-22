import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "The short answer is: it depends on where the file is actually processed. “Online PDF tool” describes two very different kinds of websites that look almost identical on the surface.",
      "Traditional PDF websites upload your document to their servers, process it with backend software, and let you download the result. Many reputable companies delete files automatically after an hour or two, and use encrypted HTTPS connections. Even so, while your file sits on someone else’s server, you are trusting their security, retention policy, backups, and staff access controls.",
      "Browser-local PDF tools work differently. The website sends HTML and JavaScript to your browser once, and then the actual file editing runs inside your own device’s memory using open-source libraries. Your PDF is never transmitted over the internet."
    ]
  },
  {
    "heading": "When upload-based tools are usually fine vs. risky",
    "paragraphs": [
      "For non-sensitive files—like a restaurant menu, a public brochure, or blank templates—an established cloud tool is generally convenient and low risk. For files containing personal identifiers, bank details, medical records, legal contracts, passwords, or private company data, keeping processing on your own device eliminates the risk of an accidental server leak or third-party retention."
    ]
  },
  {
    "heading": "How to check any PDF site yourself",
    "paragraphs": [
      "Privacy claims on a landing page are easy to write. Checking what a site actually does takes less than a minute on a computer:"
    ],
    "bullets": [
      "Open your browser’s Developer Tools and select the Network tab before picking a file.",
      "Watch what happens when you drop a PDF and click convert or merge. Upload-based sites send large outgoing requests; local tools keep file data in memory with no document uploads.",
      "For an even simpler test, let the page finish loading, turn off Wi-Fi or unplug Ethernet, and run the tool. A truly local tool will still finish the job.",
      "Check whether the site asks for an account, email address, or cloud storage connection you do not need."
    ]
  },
  {
    "heading": "Limits of local tools too",
    "paragraphs": [
      "Running locally protects your file in transit and keeps it off remote servers, though it does not replace basic device security. Malware on your computer, malicious browser extensions, or leaving downloaded copies on a shared PC can still expose files. And remember that some tasks—like pixel-exact Office document rendering or heavy server OCR—are simply stronger on desktop software or trusted backends. Choosing the right tool means matching the sensitivity of your document to how the tool actually works."
    ]
  }
];
