declare module 'mammoth' {
  interface MammothInput {
    arrayBuffer: ArrayBuffer;
  }

  export interface MammothImage {
    contentType: string;
    readAsArrayBuffer: () => Promise<ArrayBuffer>;
    readAsBase64String: () => Promise<string>;
  }

  export interface MammothImageConverter {
    __mammothBrand: 'ImageConverter';
  }

  export interface MammothOptions {
    styleMap?: string | string[];
    includeEmbeddedStyleMap?: boolean;
    includeDefaultStyleMap?: boolean;
    convertImage?: MammothImageConverter;
    ignoreEmptyParagraphs?: boolean;
    idPrefix?: string;
    externalFileAccess?: boolean;
  }

  export interface MammothMessage {
    type: 'warning' | 'error';
    message: string;
  }

  export interface MammothResult {
    value: string;
    messages: MammothMessage[];
  }

  export function convertToHtml(
    input: MammothInput,
    options?: MammothOptions
  ): Promise<MammothResult>;

  export function extractRawText(input: MammothInput): Promise<MammothResult>;

  export const images: {
    dataUri: MammothImageConverter;
    imgElement: (
      converter: (image: MammothImage) => Promise<{ src: string }>
    ) => MammothImageConverter;
  };
}
