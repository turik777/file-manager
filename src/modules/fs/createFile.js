import { join } from 'node:path';
import { writeFile } from 'node:fs/promises';
import { currentDir } from '../userState.js';

const createFile = async (fileName) => {
  const filePath = join(currentDir, fileName);
  await writeFile(filePath, '', { flag: 'wx' });
  console.log('File created successfully!');
};

export default createFile;
