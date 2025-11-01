import { basename, join } from 'node:path';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import deleteFile from './deleteFile.js';

const copyFile = async (path, newPath, remove = false) => {
  const fileName = basename(path)
  const destination = join(newPath, fileName);
  const readStream = createReadStream(path);
  const writeStream = createWriteStream(destination);
  await pipeline(readStream, writeStream);
  if (remove) {
    await deleteFile(path, remove);
    console.log('File moved successfully!');
  } else {
    console.log('File copied successfully!');
  }
}

export default copyFile;
