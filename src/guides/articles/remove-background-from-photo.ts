import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Most background removal websites send your photo to a remote GPU server to run an AI model, then return the cutout. That is convenient for public product shots, but less comfortable for personal headshots, passport photos, or pictures of family members. Browser-based local AI now lets your own device do that cutout without uploading the photo anywhere.",
      "This tool runs a portrait cutout model in the background inside your browser. All model and helper files are hosted directly on this site—nothing is fetched from outside servers, and your image never leaves your browser memory."
    ]
  },
  {
    "heading": "What to expect on first use",
    "paragraphs": [
      "Because the AI runs on your device instead of a server, your browser has to download the model once before the first cutout. You will see the exact download size and a Download model button before anything starts. Once downloaded, the files are stored in your browser cache so future visits do not download them again, and you can delete the cached model anytime from the same page.",
      "Typical browsers download around 14 MB to 17 MB of helper files alongside the roughly 6.6 MB model, depending on whether your browser uses faster graphics mode or standard mode."
    ]
  },
  {
    "heading": "Steps to cut out a portrait",
    "paragraphs": [
      "For clean edges, start with a clear, well-lit photo:"
    ],
    "bullets": [
      "Open Remove Background and click Download model on your first visit.",
      "Select a portrait photo. Larger images are resized to at most 1024 px before processing to keep memory usage reasonable.",
      "Wait for the local progress bar to finish. Supported desktop browsers use faster graphics mode when available, and others fall back to standard mode.",
      "Check the cutout against the checkerboard preview and download the transparent PNG."
    ]
  },
  {
    "heading": "Honest limits",
    "paragraphs": [
      "This model is built for people and portraits. It handles headshots and standing portraits reasonably well, especially when the background contrasts with the subject. It is not meant for product cutouts, vehicles, logos, or busy group scenes, where edges may look rough or parts may disappear. Processing is also noticeably slower on phones and older laptops than on modern desktops, and very low-memory tabs can run out of memory if too many apps are open."
    ]
  }
];
