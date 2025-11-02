import { join } from 'node:path';
import { writeFile } from 'node:fs/promises';
import { styleText } from 'node:util'
import { currentDir } from '../userState.js';

const createFile = async (fileName) => {
  const filePath = join(currentDir, fileName);
  await writeFile(filePath, '', { flag: 'wx' });
  console.log(styleText(['greenBright', 'dim'], 'File created successfully!'));
};

export default createFile;
