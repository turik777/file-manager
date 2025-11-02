import { basename, join } from 'node:path';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { styleText } from 'node:util'
import deleteFile from './deleteFile.js';

const copyFile = async (path, newPath, remove = false) => {
  const fileName = basename(path)
  const destination = join(newPath, fileName);
  const readStream = createReadStream(path);
  const writeStream = createWriteStream(destination);
  await pipeline(readStream, writeStream);
  if (remove) {
    await deleteFile(path, remove);
    console.log(styleText(['greenBright', 'dim'], 'File moved successfully!'));
  } else {
    console.log(styleText(['greenBright', 'dim'], 'File copied successfully!'));
  }
}

export default copyFile;
