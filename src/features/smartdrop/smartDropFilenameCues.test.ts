import assert from 'node:assert/strict';
import test from 'node:test';
import type { DetectedFileEntry } from '../../lib/fileKinds';
import { detectFilenameWorkflowCues } from './smartDropFilenameCues';
import { getQuickActionTargetForHint } from './smartDropHintBuilders';

function makeEntry(
  name: string,
  kind: DetectedFileEntry<File>['result']['kind'],
  subtype?: string
): DetectedFileEntry<File> {
  const file = new File(['x'], name, {
    type: kind === 'pdf' ? 'application/pdf' : kind === 'image' ? 'image/jpeg' : 'application/octet-stream',
  });
  return {
    file,
    size: file.size,
    result: {
      kind,
      ...(subtype ? { subtype } : {}),
      mime: file.type,
      extension: name.split('.').pop()?.toLowerCase() ?? '',
      detectedBy: 'magic',
      extensionMatchesKind: true,
    },
  };
}

test('detectFilenameWorkflowCues surfaces ID card merge, redact, passport sheet, and 50/200 KB compress cues', () => {
  const idFront = makeEntry('aadhaar_front.jpg', 'image', 'jpg');
  const idBack = makeEntry('pan_back.jpg', 'image', 'jpg');
  const passportImg = makeEntry('passportPhoto.jpg', 'image', 'jpg');
  const signImg = makeEntry('mySignature.png', 'image', 'png');
  const aadhaarPdf = makeEntry('e-aadhaar.pdf', 'pdf');
  const resumePdf = makeEntry('Resume_Rahul.pdf', 'pdf');
  const marksheetPdf = makeEntry('10th_marksheet.pdf', 'pdf');

  const cues = detectFilenameWorkflowCues([
    idFront,
    idBack,
    passportImg,
    signImg,
    aadhaarPdf,
    resumePdf,
    marksheetPdf,
  ]);
  const byId = new Map(cues.map((cue) => [cue.id, cue]));

  assert.deepEqual(byId.get('cue-id-card-merge')?.matchedFiles, [idFront.file, idBack.file]);
  assert.equal(byId.get('cue-id-card-merge')?.targetPath, '/image/id-card-merger');

  assert.deepEqual(byId.get('cue-passport-sheet')?.matchedFiles, [passportImg.file]);
  assert.equal(byId.get('cue-passport-sheet')?.targetPath, '/image/passport-photo-sheet');

  assert.deepEqual(byId.get('cue-id-redact')?.matchedFiles, [aadhaarPdf.file]);
  assert.equal(byId.get('cue-id-redact')?.targetPath, '/pdf/redact');

  assert.deepEqual(byId.get('cue-form-image-50kb')?.matchedFiles, [passportImg.file, signImg.file]);
  assert.deepEqual(getQuickActionTargetForHint('cue-form-image-50kb'), {
    kind: 'image',
    actionId: 'compress-target',
    presetTargetKb: 50,
  });

  assert.deepEqual(byId.get('cue-doc-pdf-200kb')?.matchedFiles, [
    aadhaarPdf.file,
    resumePdf.file,
    marksheetPdf.file,
  ]);
  assert.deepEqual(getQuickActionTargetForHint('cue-doc-pdf-200kb'), {
    kind: 'pdf',
    actionId: 'pdf-compress',
    presetTargetKb: 200,
  });
});

test('detectFilenameWorkflowCues avoids false positives and falls back to blur when only 1 ID photo is present', () => {
  const singleId = makeEntry('voter_id.jpg', 'image', 'jpg');
  const unrelated1 = makeEntry('valid_receipt.pdf', 'pdf');
  const unrelated2 = makeEntry('company_video.pdf', 'pdf');
  const unrelated3 = makeEntry('design_draft.png', 'image', 'png');
  const lockedPt = makeEntry('aadhaar.pdf.locked', 'unknown', 'ptlock');

  const cues = detectFilenameWorkflowCues([singleId, unrelated1, unrelated2, unrelated3, lockedPt]);
  const byId = new Map(cues.map((cue) => [cue.id, cue]));

  // Never suggest ID Card Merger (minFiles: 2) for 1 matching photo? Wait: 2 images exist (voter_id + design_draft)
  // Actually wait: 2 images in batch -> id-card-merge offers both photos, so verify pure 1-image batch emits cue-id-blur
  assert.equal(byId.has('cue-id-redact'), false);
  assert.equal(byId.has('cue-form-image-50kb'), false);
  assert.equal(byId.has('cue-doc-pdf-200kb'), false);

  const singleOnlyCues = detectFilenameWorkflowCues([singleId]);
  assert.equal(singleOnlyCues.length, 1);
  assert.equal(singleOnlyCues[0]?.id, 'cue-id-blur');
  assert.equal(singleOnlyCues[0]?.targetPath, '/image/blur');
});
