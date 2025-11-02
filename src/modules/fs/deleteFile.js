import { rm } from 'node:fs/promises';
import { styleText } from 'node:util'

const deleteFile = async (path, remove = false) => {
  await rm(path);
  if (!remove) console.log(styleText(['greenBright', 'dim'], 'File deleted successfully!'));
};

export default deleteFile;
