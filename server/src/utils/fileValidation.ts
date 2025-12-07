import { config } from '../config/config';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateFileType(filename: string, mimetype: string): ValidationResult {
  const extension = filename.toLowerCase().substring(filename.lastIndexOf('.'));
  
  // Check extension
  if (!config.upload.allowedExtensions.includes(extension)) {
    return {
      valid: false,
      error: `File type not supported. Allowed types: ${config.upload.allowedExtensions.join(', ')}`
    };
  }

  // Check MIME type
  if (!config.upload.allowedMimeTypes.includes(mimetype)) {
    return {
      valid: false,
      error: `File type not supported. Allowed types: PDF, Word (.doc, .docx)`
    };
  }

  return { valid: true };
}

export function validateFileSize(sizeInBytes: number): ValidationResult {
  const sizeInMB = sizeInBytes / (1024 * 1024);
  
  if (sizeInMB > config.upload.maxFileSizeMB) {
    return {
      valid: false,
      error: `File size exceeds maximum allowed size of ${config.upload.maxFileSizeMB}MB`
    };
  }

  return { valid: true };
}

