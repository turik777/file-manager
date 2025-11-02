import { chdir, cwd } from 'node:process';
import { dirname, parse } from 'node:path';
import { styleText } from 'node:util'
import { currentDir, setCurrentDir } from '../userState.js';

const goUp = async () => {
  const parentDir = dirname(currentDir);
  const root = parse(currentDir).root;
  if (currentDir !== root) {
    chdir(parentDir);
    setCurrentDir(cwd());
    console.log(styleText(['greenBright', 'dim'], 'Directory changed successfully!'));
  } else {
    console.log(styleText(['greenBright', 'dim'], 'You are in root!'));
  }
}

export default goUp;
