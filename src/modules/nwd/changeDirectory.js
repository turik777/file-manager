import { chdir, cwd } from 'node:process';
import { isAbsolute, join } from 'node:path';
import { access } from 'node:fs/promises';
import { currentDir, setCurrentDir } from '../userState.js';

const changeDirectory = async (path) => {
  const newPath = isAbsolute(path) ? path : join(currentDir, path);
  await access(newPath);
  chdir(newPath);
  setCurrentDir(cwd());
}

export default changeDirectory;
