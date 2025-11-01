import { chdir, cwd } from 'node:process';
import { dirname, parse } from 'node:path';
import { currentDir, setCurrentDir } from '../userState.js';

const goUp = async () => {
  const parentDir = dirname(currentDir);
  const root = parse(currentDir).root;
  if (currentDir !== root) {
    chdir(parentDir);
    setCurrentDir(cwd());
  }
}

export default goUp;
