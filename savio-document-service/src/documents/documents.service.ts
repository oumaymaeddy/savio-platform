import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { DB, type Database } from '../db/db.module';
import { documents, type Document } from '../db/schema';

@Injectable()
export class DocumentsService {
  private readonly uploadDir: string;

  constructor(
    @Inject(DB) private readonly db: Database,
    config: ConfigService,
  ) {
    this.uploadDir = config.getOrThrow<string>('UPLOAD_DIR');
  }

  async create(
    courseId: string,
    file: Express.Multer.File,
    title?: string,
  ): Promise<Document> {
    // 1. Store the file on disk under a unique name
    const storageKey = `${randomUUID()}.pdf`;
    const filePath = join(this.uploadDir, storageKey);
    await mkdir(this.uploadDir, { recursive: true });
    await writeFile(filePath, file.buffer);

    // 2. Save its metadata in the database
    try {
      const [document] = await this.db
        .insert(documents)
        .values({
          courseId,
          title: title ?? parse(file.originalname).name.slice(0, 200),
          originalName: file.originalname.slice(0, 255),
          mimeType: file.mimetype,
          sizeBytes: file.size,
          storageKey,
        })
        .returning();
      return document;
    } catch (error) {
      // 3. If the database fails, remove the file so we don't keep an orphan
      await unlink(filePath).catch(() => undefined);
      throw error;
    }
  }
}
