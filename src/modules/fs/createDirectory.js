import { mkdir } from 'node:fs/promises';
import { styleText } from 'node:util'
import { currentDir } from '../userState.js';
import { join } from 'node:path';

const createDirectory = async (dirName) => {
  const dirPath = join(currentDir, dirName);
  await mkdir(dirPath, { flag: 'wx' });
  console.log(styleText(['greenBright', 'dim'], 'Directory created successfully!'));
};

export default createDirectory;
