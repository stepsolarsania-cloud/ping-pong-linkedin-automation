import { Request, Response } from 'express';
import { parseFile } from '../services/fileParserService.js';
import { importLeadsFromFile, processSession } from '../services/qualificationService.js';
import { log } from '../utils/logger.js';
import type { ApiResponse, FileUploadResponse } from '../../../shared/types/index.js';

/**
 * Handle file upload and parsing
 */
export async function handleFileUpload(req: Request, res: Response): Promise<void> {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        error: 'No file uploaded',
      } as ApiResponse);
      return;
    }

    const filePath = req.file.path;
    const fileName = req.file.originalname;
    const targetCompanyName = req.body.targetCompanyName || req.body.companyName;

    if (!targetCompanyName) {
      res.status(400).json({
        success: false,
        error: 'Company name is required',
      } as ApiResponse);
      return;
    }

    log.info(`File uploaded: ${fileName} for company: ${targetCompanyName}`, { fileName, targetCompanyName });

    // Parse file
    const parseResult = await parseFile(filePath);

    if (parseResult.validRows === 0) {
      res.status(400).json({
        success: false,
        error: 'No valid leads found in file',
        data: {
          errors: parseResult.errors,
        },
      } as ApiResponse);
      return;
    }

    // Import leads and create session
    const sessionId = await importLeadsFromFile(
      filePath,
      fileName,
      parseResult.leads,
      targetCompanyName
    );

    // Start processing asynchronously
    processSession(sessionId).catch((error) => {
      log.error(`Session processing error: ${sessionId}`, error);
    });

    // Return response
    res.json({
      success: true,
      data: {
        sessionId,
        fileName,
        totalLeads: parseResult.totalRows,
        validLeads: parseResult.validRows,
        invalidLeads: parseResult.invalidRows,
      } as FileUploadResponse,
      message: `Successfully uploaded and processing ${parseResult.validRows} leads`,
    } as ApiResponse<FileUploadResponse>);
  } catch (error) {
    log.error('File upload failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}

/**
 * Get file upload sample/preview
 */
export async function getFilePreview(req: Request, res: Response): Promise<void> {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        error: 'No file uploaded',
      } as ApiResponse);
      return;
    }

    const { getFileSample } = await import('../services/fileParserService.js');
    const sample = await getFileSample(req.file.path, 10);

    res.json({
      success: true,
      data: sample,
    } as ApiResponse);
  } catch (error) {
    log.error('File preview failed', error);
    res.status(500).json({
      success: false,
      error: (error as Error).message,
    } as ApiResponse);
  }
}
