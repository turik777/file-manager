import { chdir, cwd } from 'node:process';
import { isAbsolute, join } from 'node:path';
import { access } from 'node:fs/promises';
import { styleText } from 'node:util'
import { currentDir, setCurrentDir } from '../userState.js';

const changeDirectory = async (path) => {
  const newPath = isAbsolute(path) ? path : join(currentDir, path);
  await access(newPath);
  chdir(newPath);
  setCurrentDir(cwd());
  if (join(currentDir, path) === newPath) {
    console.log(styleText(['greenBright', 'dim'], 'You are in the same directory!'));
  } else {
    console.log(styleText(['greenBright', 'dim'], 'Directory changed successfully!'));
  }
}

export default changeDirectory;
