declare module 'libheif-js/libheif-wasm/libheif.js' {
  export interface LibheifDecodedImage {
    get_width(): number;
    get_height(): number;
    is_primary?(): boolean;
    has_alpha_channel?(): boolean;
    display(imageData: ImageData, callback: (displayData: ImageData | null) => void): void;
    free(): void;
  }

  export interface LibheifDecoderInstance {
    decoder?: unknown;
    decode(buffer: Uint8Array | ArrayBuffer): LibheifDecodedImage[];
  }

  export interface LibheifModule {
    HeifDecoder: new () => LibheifDecoderInstance;
    heif_context_free?: (ctx: unknown) => void;
    ready?: Promise<unknown>;
  }

  export interface LibheifInitOptions {
    wasmBinary?: Uint8Array | ArrayBuffer;
    locateFile?: (path: string, prefix?: string) => string;
  }

  export type LibheifFactory = (options?: LibheifInitOptions) => LibheifModule | Promise<LibheifModule>;

  const factory: LibheifFactory;
  export default factory;
}
