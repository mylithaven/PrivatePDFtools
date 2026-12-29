import { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { QrCodeCanvasPanel } from './QrCodeCanvasPanel';
import { BulkModeSwitch, type GeneratorMode } from './qrBulk/BulkModeSwitch';
import { BulkQrPanel } from './qrBulk/BulkQrPanel';

export interface QrGeneratorToolProps {
  onBack: () => void;
}

export function QrGeneratorTool({ onBack }: QrGeneratorToolProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<GeneratorMode>('single');
  const [inputText, setInputText] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [resetToken, setResetToken] = useState(0);

  const handleReset = () => {
    if (mode === 'bulk') {
      setBulkText('');
    } else {
      setInputText('');
      setResetToken((prev) => prev + 1);
    }
  };

  const hasContent = mode === 'bulk' ? Boolean(bulkText) : Boolean(inputText);

  return (
    <ToolLayout
      title={t('qrGenerator.title')}
      description={t('qrGenerator.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={hasContent ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          <BulkModeSwitch mode={mode} onChange={setMode} />

          {mode === 'bulk' ? (
            <BulkQrPanel rawText={bulkText} onRawTextChange={setBulkText} />
          ) : (
            <QrCodeCanvasPanel
              payload={inputText.trim() ? inputText : null}
              emptyMessage={t('qrGenerator.emptyMessage')}
              defaultFilename="qr-code"
              idPrefix="qr"
              resetToken={resetToken}
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="qr-input"
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('qrGenerator.inputLabel')}
                </label>
                <textarea
                  id="qr-input"
                  rows={4}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={t('qrGenerator.inputPlaceholder')}
                  className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-sm)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('qrGenerator.hintBeforeCode')} <code>qrcode</code> {t('qrGenerator.hintAfterCode')}{' '}
                  <a
                    href="/qr/upi-qr"
                    className="font-medium underline underline-offset-2"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {t('qrGenerator.presetUpi')}
                  </a>
                  ,{' '}
                  <a
                    href="/qr/wifi-qr"
                    className="font-medium underline underline-offset-2"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {t('qrGenerator.presetWifi')}
                  </a>
                  ,{' '}
                  <a
                    href="/qr/contact-qr"
                    className="font-medium underline underline-offset-2"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {t('qrGenerator.presetContact')}
                  </a>
                  , {t('qrGenerator.presetOr')}{' '}
                  <a
                    href="/qr/qr-reader"
                    className="font-medium underline underline-offset-2"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {t('qrGenerator.presetReader')}
                  </a>
                  .
                </p>
              </div>
            </QrCodeCanvasPanel>
          )}
        </div>
      }
    />
  );
}

export default QrGeneratorTool;
