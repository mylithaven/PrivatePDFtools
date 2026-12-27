export const enUtilities = {
  // ZIP Create & Extract
  'zipTool.title': 'ZIP Create & Extract',
  'zipTool.description':
    'Create a ZIP archive from multiple files or open a ZIP to browse and download its files—entirely in your browser memory with no uploads.',
  'zipTool.encryptedNoticeTitle': 'Password-protected ZIPs are not supported.',
  'zipTool.encryptedNoticeBody':
    'Only unencrypted standard ZIP files can be created or opened in browser memory.',
  'zipTool.modeAriaLabel': 'ZIP tool mode',
  'zipTool.mode.create': 'Create ZIP',
  'zipTool.mode.open': 'Open ZIP',
  'zipTool.create.dropzoneLabel': 'Choose files to zip',
  'zipTool.create.dropzoneHint':
    'Select or drop multiple files of any type—they stay in your browser memory.',
  'zipTool.create.selectedOne': '{count} file selected',
  'zipTool.create.selectedMany': '{count} files selected',
  'zipTool.removeFileAria': 'Remove {name}',
  'zipTool.create.archiveNameLabel': 'Archive filename',
  'zipTool.create.compressionLabel': 'Compression',
  'zipTool.create.compressionAriaLabel': 'ZIP compression mode',
  'zipTool.create.compressionDeflate': 'Normal (Deflate)',
  'zipTool.create.compressionStore': 'Store (Faster)',
  'zipTool.create.errorWithReason': 'Could not create ZIP: {reason}',
  'zipTool.create.errorGeneric': 'Could not create ZIP in browser memory.',
  'zipTool.create.actionCreating': 'Creating ZIP… {progress}%',
  'zipTool.create.actionCreate': 'Create ZIP',
  'zipTool.create.download': 'Download {name}',
  'zipTool.open.dropzoneLabel': 'Choose a ZIP file to open',
  'zipTool.open.dropzoneHint':
    'Inspect contents and download individual files locally in browser memory.',
  'zipTool.open.reading': 'Reading ZIP archive…',
  'zipTool.open.errorEncrypted':
    'Could not open this ZIP. Password-protected or encrypted ZIP files are not supported.',
  'zipTool.open.errorRead':
    'Could not read this ZIP file. It may be corrupted or use an unsupported format.',
  'zipTool.open.errorNotFound': 'File “{name}” was not found inside the ZIP.',
  'zipTool.open.errorExtractEncrypted':
    'Could not extract “{name}”. Password-protected ZIP files are not supported.',
  'zipTool.open.errorExtract': 'Could not extract “{name}”.',
  'zipTool.open.empty': 'This ZIP archive contains no files.',
  'zipTool.open.countOne': '{count} file inside archive',
  'zipTool.open.countMany': '{count} files inside archive',
  'zipTool.open.clickToDownload': 'Click any file to download',
  'zipTool.open.saving': 'Saving…',
  'zipTool.open.download': 'Download',

  // Word & Character Counter
  'wordCounter.title': 'Word & Character Counter',
  'wordCounter.description':
    'Count words, characters, sentences, and paragraphs, convert text case, clean up extra spaces, and check common form limits—all in your browser.',
  'wordCounter.stat.words': 'Words',
  'wordCounter.stat.characters': 'Characters',
  'wordCounter.stat.noSpaces': 'No spaces',
  'wordCounter.stat.sentences': 'Sentences',
  'wordCounter.stat.paragraphs': 'Paragraphs',
  'wordCounter.stat.lines': 'Lines',
  'wordCounter.stat.readTime': 'Read time',
  'wordCounter.readTimeValue': '~{minutes} min',
  'wordCounter.readTimeZero': '0 min',
  'wordCounter.inputLabel': 'Paste or type your text',
  'wordCounter.inputPlaceholder':
    'Paste your essay, application answer, caption, or note here…',
  'wordCounter.action.uppercase': 'UPPERCASE',
  'wordCounter.action.lowercase': 'lowercase',
  'wordCounter.action.titleCase': 'Title Case',
  'wordCounter.action.cleanSpaces': 'Clean extra spaces',
  'wordCounter.action.copy': 'Copy text',
  'wordCounter.action.copied': 'Copied',
  'wordCounter.limitsHeading': 'Common form limits',
  'wordCounter.limit.seoTitle': 'SEO title',
  'wordCounter.limit.metaDesc': 'SMS / Meta description',
  'wordCounter.limit.linkedinHeadline': 'LinkedIn headline',
  'wordCounter.limit.xPost': 'X / Twitter post',
  'wordCounter.limit.shortBio': 'Short form / Bio',
  'wordCounter.limit.shortAnswer': 'Short answer',
  'wordCounter.limit.essay': 'Statement / Essay',
  'wordCounter.unit.chars': 'chars',
  'wordCounter.unit.words': 'words',
  'wordCounter.overLimit': '{count} {unit} over limit',
  'wordCounter.remaining': '{count} {unit} remaining',
  'wordCounter.privacyNote':
    'Everything stays in your browser memory—no text is saved or sent anywhere.',

  // Age Calculator
  'ageCalc.title': 'Age Calculator',
  'ageCalc.description':
    'Calculate exact age in years, months, and days on any cutoff date, with optional minimum and maximum age checks for exam or job forms.',
  'ageCalc.dobLabel': 'Date of birth',
  'ageCalc.asOnLabel': 'Age as on',
  'ageCalc.today': 'Today',
  'ageCalc.eligibilityHeading': 'Optional exam / job age check (in years)',
  'ageCalc.minAgeLabel': 'Minimum age (years)',
  'ageCalc.minAgePlaceholder': 'e.g. 18',
  'ageCalc.maxAgeLabel': 'Maximum age (years)',
  'ageCalc.maxAgePlaceholder': 'e.g. 30',
  'ageCalc.error.invalidDob': 'Please enter a valid date of birth.',
  'ageCalc.error.invalidAsOn': 'Please enter a valid “Age as on” date.',
  'ageCalc.error.asOnBeforeDob':
    '“Age as on” date must be on or after the date of birth.',
  'ageCalc.eligibility.invalidYears':
    'Enter valid non-negative years for minimum and maximum age.',
  'ageCalc.eligibility.minGreaterThanMax':
    'Minimum age cannot be greater than maximum age.',
  'ageCalc.eligibility.belowMin': 'Below minimum age ({years} years).',
  'ageCalc.eligibility.aboveMax': 'Above maximum age ({years} years).',
  'ageCalc.eligibility.pass': 'Meets the entered age limit.',
  'ageCalc.result.years': 'Years',
  'ageCalc.result.months': 'Months',
  'ageCalc.result.days': 'Days',
  'ageCalc.totalMonths': 'Total months: {count}',
  'ageCalc.totalWeeksOne': 'Total weeks: {weeks} weeks, {days} day',
  'ageCalc.totalWeeksMany': 'Total weeks: {weeks} weeks, {days} days',
  'ageCalc.totalDays': 'Total days: {count}',
  'ageCalc.leapDayNotice':
    'Leap-year date of birth (29 February) detected. Month and day differences use exact calendar days for each month and year.',
  'ageCalc.disclaimerTitle': 'Always check the official notification.',
  'ageCalc.disclaimerBody':
    'Rules for cutoff dates, leap-day birthdays, and category age relaxations vary by exam or employer.',
} as const;
