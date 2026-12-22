import type { GuideSection } from '../types';

export const sections: GuideSection[] = [
  {
    "paragraphs": [
      "When you take a photo on a phone or modern camera, the image file usually stores more than just pixels. Hidden inside the file is a block of metadata called EXIF data. Depending on your camera settings, that metadata can include the exact GPS latitude and longitude where the photo was taken, the date and time, the phone model, and camera lens settings.",
      "Many major social networks strip metadata when you post publicly, though not every platform does—and email attachments, messaging apps that send “original quality” files, forums, and cloud links often preserve the full original file. Stripping location data before sharing a photo of your home, workplace, school, or an item for sale is a simple habit that protects your privacy."
    ]
  },
  {
    "heading": "Steps to inspect and clean a photo locally",
    "paragraphs": [
      "You can view and remove hidden tags right in your browser without uploading your personal photos:"
    ],
    "bullets": [
      "Open the Remove Photo Location & Info tool and select your photo from disk.",
      "Review the detected EXIF tags to see whether GPS coordinates, date, or device model are stored in the file.",
      "Use the remove option to re-encode a clean copy without those metadata tags.",
      "Download the cleaned image and share that copy instead of the original."
    ]
  },
  {
    "heading": "What stripping metadata removes—and what it does not",
    "paragraphs": [
      "Removing EXIF tags clears hidden technical fields such as GPS coordinates, timestamps, and camera info. It does not hide anything that is actually visible inside the picture itself. Street signs, house numbers, license plates, reflected badges, or recognizable landmarks in the background can still reveal where a photo was taken. If those appear in your shot, blur or cover them before sending.",
      "Also note that re-saving a JPEG file applies a fresh compression pass, which can slightly alter file size or quality. PNG and WebP files generated from scratch by your browser drop standard camera EXIF blocks too."
    ]
  },
  {
    "heading": "Preventing GPS tags on future photos",
    "paragraphs": [
      "If you rarely use photo maps on your phone, turning off Location access for the Camera app stops new photos from recording GPS coordinates in the first place. For pictures you already took, cleaning a copy locally takes only a few seconds and leaves your original safely stored in your library."
    ]
  }
];
