import { basename, extname, join } from 'node:path';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { styleText } from 'node:util'
import { createBrotliCompress } from 'node:zlib';

const compressFile = async (path, newPath) => {
  const fileName = basename(path);
  const destination = join(newPath, `${fileName}.br`);
  const readStream = createReadStream(path);
  const writeStream = createWriteStream(destination);
  await pipeline(readStream, createBrotliCompress(), writeStream);
  console.log(styleText(['greenBright', 'dim'], 'File compressed successfully!'));
};

export default compressFile;
