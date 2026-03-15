import { extname, join } from 'path';
import {
  imageExtensions,
  uploadFolder,
} from '../constants/upload-file.constant';
import { existsSync, mkdirSync } from 'fs';

export const getUploadFolder = (originalFileName: string) => {
  const extension = extname(originalFileName).toLowerCase();
  const isImage = imageExtensions.includes(extension);
  const folder = isImage ? uploadFolder.images : uploadFolder.docs;
  return folder;
};

export const getUploadFileName = (originalFileName: string) => {
  const randomName = Array(32)
    .fill(null)
    .map(() => Math.round(Math.random() * 16).toString(16))
    .join('');
  const filename = `${randomName}${extname(originalFileName)}`;
  return filename;
};

export const getUploadDest = (folder: string) => {
  const rootPath = process.cwd();
  const dest = join(rootPath, uploadFolder.uploads, folder);

  if (!existsSync(join(rootPath, uploadFolder.uploads))) {
    mkdirSync(join(rootPath, uploadFolder.uploads), { recursive: true });
  }

  if (!existsSync(dest)) {
    mkdirSync(dest, { recursive: true });
  }

  return dest;
};

export const getUploadPath = (originalFileName: string) => {
  const folder = getUploadFolder(originalFileName);
  const filename = getUploadFileName(originalFileName);
  const dest = getUploadDest(folder);
  const filePath = join(dest, filename);
  return { dest, folder, filename, filePath };
};
