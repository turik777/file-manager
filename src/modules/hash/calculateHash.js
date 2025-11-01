import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';

const calculateHash = async (path) => {
  const stream = createReadStream(path);
  const hash = createHash('sha256');
  for await (const chunk of stream) {
    hash.update(chunk);
  }
  console.log(hash.digest('hex'));
  console.log('Hash calculated successfully!');
};

export default calculateHash;
