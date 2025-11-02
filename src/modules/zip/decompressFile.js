import { basename, extname, join } from 'node:path';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { styleText } from 'node:util'
import { createBrotliDecompress } from 'node:zlib';

const decompressFile = async (path, newPath) => {
  const fileName = basename(path, extname(path));
  const destination = join(newPath, fileName);
  const readStream = createReadStream(path);
  const writeStream = createWriteStream(destination);
  await pipeline(readStream, createBrotliDecompress(), writeStream);
  console.log(styleText(['greenBright', 'dim'], 'File decompressed successfully!'));
};

export default decompressFile;

