import { homedir } from 'node:os';
import { chdir, cwd } from 'node:process';
import { printCurrentDir, printWelcome } from '../utils/print.js';
import { setCurrentDir } from './userState.js';

export const startManager = async () => {
  chdir(homedir());
  setCurrentDir(cwd());
  printWelcome();
  printCurrentDir();
};
