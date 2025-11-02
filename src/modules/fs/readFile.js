import { createReadStream } from 'node:fs';
import { once } from 'node:events';
import { styleText } from 'node:util'

const readFile = async (path) => {
  const stream = createReadStream(path);
  stream.on('data', chunk => process.stdout.write(styleText('magentaBright', `${chunk}\n`)));
  await once(stream, 'end');
  console.log(styleText(['greenBright', 'dim'], 'File read successfully!'));
};

export default readFile;
