import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { DocumentData } from '../utils/sessionManager';

export interface ProcessingResult {
  success: boolean;
  content?: string;
  error?: string;
}

export async function processPDF(buffer: Buffer): Promise<ProcessingResult> {
  try {
    const data = await pdfParse(buffer);
    return {
      success: true,
      content: data.text
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to process PDF file'
    };
  }
}

export async function processWord(buffer: Buffer, filename: string): Promise<ProcessingResult> {
  try {
    const extension = filename.toLowerCase().substring(filename.lastIndexOf('.'));
    
    if (extension === '.docx') {
      const result = await mammoth.extractRawText({ buffer });
      return {
        success: true,
        content: result.value
      };
    } else if (extension === '.doc') {
      // .doc files require additional libraries like antiword or LibreOffice
      // For now, we'll return an error suggesting conversion to .docx
      return {
        success: false,
        error: 'Legacy .doc format is not supported. Please convert to .docx format.'
      };
    } else {
      return {
        success: false,
        error: 'Unsupported Word document format'
      };
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to process Word document'
    };
  }
}

export async function processDocument(
  buffer: Buffer,
  filename: string,
  mimetype: string
): Promise<ProcessingResult> {
  if (mimetype === 'application/pdf') {
    return processPDF(buffer);
  } else if (
    mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimetype === 'application/msword'
  ) {
    return processWord(buffer, filename);
  } else {
    return {
      success: false,
      error: 'Unsupported file type'
    };
  }
}

