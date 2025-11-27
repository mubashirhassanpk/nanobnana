export interface ProcessedImage {
  file: File;
  previewUrl: string;
  base64Data: string;
  mimeType: string;
}

export interface GeneratedImageResult {
  previewUrl?: string; // Data URL for the generated image
  text?: string;       // Fallback text if the model decides to chat instead of generating an image
}

export interface EditorState {
  originalImage: ProcessedImage | null;
  generatedResult: GeneratedImageResult | null;
  isProcessing: boolean;
  error: string | null;
}
