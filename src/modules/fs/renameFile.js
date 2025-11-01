import { dirname, join } from 'node:path';
import { rename } from 'node:fs/promises';

const renameFile = async (path, newFile) => {
  const directoryPath = dirname(path);
  const newPath = join(directoryPath, newFile);
  await rename(path, newPath);
  console.log('File renamed successfully!');
};

export default renameFile;
