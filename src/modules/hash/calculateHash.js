import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { styleText } from 'node:util'

const calculateHash = async (path) => {
  const stream = createReadStream(path);
  const hash = createHash('sha256');
  for await (const chunk of stream) {
    hash.update(chunk);
  }
  console.log(styleText('magentaBright', hash.digest('hex')));
  console.log(styleText(['greenBright', 'dim'], 'Hash calculated successfully!'));
};

export default calculateHash;
