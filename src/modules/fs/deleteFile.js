import { rm } from 'node:fs/promises';

const deleteFile = async (path, remove = false) => {
  await rm(path);
  if (!remove) console.log('File deleted successfully!');
};

export default deleteFile;
