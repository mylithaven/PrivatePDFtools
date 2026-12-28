export interface QpdfFsExtended {
  writeFile: (path: string, data: Uint8Array) => void;
  readFile: (path: string) => Uint8Array;
  unlink: (path: string) => void;
}

export interface QpdfInstance {
  callMain: (args: string[]) => number;
  FS: QpdfFsExtended;
}

export interface QpdfModuleFactory {
  (opts: { locateFile: (path?: string) => string }): Promise<QpdfInstance>;
}

let qpdfAssetsPromise: Promise<{
  createModule: QpdfModuleFactory;
  wasmUrl: string;
}> | null = null;

export async function loadQpdfAssets(): Promise<{
  createModule: QpdfModuleFactory;
  wasmUrl: string;
}> {
  if (!qpdfAssetsPromise) {
    qpdfAssetsPromise = (async () => {
      const [mod, wasmMod] = await Promise.all([
        import('@neslinesli93/qpdf-wasm'),
        import('@neslinesli93/qpdf-wasm/dist/qpdf.wasm?url'),
      ]);
      const rawDefault = (mod as unknown as { default?: unknown }).default ?? mod;
      const createModule = rawDefault as QpdfModuleFactory;
      const wasmUrl = (wasmMod as { default: string }).default;
      return { createModule, wasmUrl };
    })();
  }
  return qpdfAssetsPromise;
}

const instanceStderrBuffers = new WeakMap<QpdfInstance, string[]>();

/**
 * Instantiates qpdf-wasm while console.log/console.error are bound to an
 * instance-local buffer, because Emscripten binds `console.error.bind(console)`
 * synchronously when `createModule()` runs.
 */
export async function createQuietQpdfInstance(
  createModule: QpdfModuleFactory,
  wasmUrl: string
): Promise<QpdfInstance> {
  const stderrLines: string[] = [];
  const origLog = console.log;
  const origError = console.error;
  let qpdfPromise: Promise<QpdfInstance>;
  console.log = () => undefined;
  console.error = (...errArgs: unknown[]) => {
    stderrLines.push(errArgs.map(String).join(' '));
  };
  try {
    qpdfPromise = createModule({ locateFile: () => wasmUrl });
  } finally {
    console.log = origLog;
    console.error = origError;
  }
  const qpdf = await qpdfPromise;
  instanceStderrBuffers.set(qpdf, stderrLines);
  return qpdf;
}

/**
 * Intercept console.log/error strictly around synchronous callMain so qpdf
 * messages (and password inputs) are never written to browser console logs.
 */
export function runQpdfMainQuietly(
  qpdf: QpdfInstance,
  args: string[]
): { exitCode: number; stderr: string } {
  const instanceLines = instanceStderrBuffers.get(qpdf);
  if (instanceLines) {
    instanceLines.length = 0;
  }
  let stderr = '';
  const origLog = console.log;
  const origError = console.error;
  console.log = () => undefined;
  console.error = (...errArgs: unknown[]) => {
    stderr += `${errArgs.map(String).join(' ')}\n`;
  };
  let exitCode = 2;
  try {
    exitCode = qpdf.callMain(args);
  } finally {
    console.log = origLog;
    console.error = origError;
  }
  if (instanceLines && instanceLines.length > 0) {
    stderr = `${instanceLines.join('\n')}\n${stderr}`;
    instanceLines.length = 0;
  }
  return { exitCode, stderr };
}

export function safeUnlinkQpdfFiles(qpdf: QpdfInstance | null, paths: string[]): void {
  if (!qpdf) return;
  for (const target of paths) {
    try {
      qpdf.FS.unlink(target);
    } catch {
      // Ignore cleanup errors
    }
  }
}
