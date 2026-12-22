import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "Many exam, job, college, and bank forms ask you to upload a photo under 50 KB. Photos clicked on a modern phone are usually 2 MB to 5 MB, so the form rejects them. Using Image Compress on this site shrinks your photo directly on your phone or computer. Your photo is never uploaded to any server.",
      "Good news: Image Compress already has a Target file size option in KB and MB, so you do not have to guess a slider value."
    ]
  },
  {
    "heading": "Steps to shrink your photo under 50 KB",
    "paragraphs": [
      "It takes only a few seconds for one photo:"
    ],
    "bullets": [
      "Open Image Compress and pick your photo from your phone or computer.",
      "Keep Output format set to JPG, because most online forms ask for JPG. Choose WebP only if the form accepts it.",
      "Select Target file size instead of Quality slider.",
      "Type 50 in the box and make sure KB is selected.",
      "Click Compress image. The tool checks quality levels between 5% and 96% to find the clearest result that stays under 50 KB.",
      "Check the new file size shown on screen, download the photo, and open it once to make sure your face looks clear."
    ]
  },
  {
    "heading": "What this tool can and cannot do",
    "paragraphs": [
      "Image Compress changes file quality only, not pixel width or height. A very large photo may stay above 50 KB even at 5% quality. If you see that warning, resize the photo smaller in Image Resize first, then compress to 50 KB.",
      "It saves JPG or WebP only, not PNG. If a form requires a minimum size (such as 20 KB to 50 KB) and the result is too small, switch to the Quality slider and pick a higher setting."
    ]
  },
  {
    "heading": "Before you submit",
    "paragraphs": [
      "Zoom in once on the final photo before uploading. If it looks blurry, reduce the pixel size first for clearer quality under 50 KB."
    ]
  }
];
