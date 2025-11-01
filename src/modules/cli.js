import { homedir } from 'node:os';
import { chdir, cwd, stdin as input, stdout as output } from 'node:process';
import { createInterface } from 'node:readline/promises';
import { mainCommands } from '../constants.js';
import { printCurrentDir, printWelcome } from '../utils/print.js';
import exitManager from '../utils/exit.js';
import { setCurrentDir } from './userState.js';

export const rl = createInterface({ input, output });

export const startManager = async () => {
  chdir(homedir());
  setCurrentDir(cwd());
  printWelcome();
  printCurrentDir();

  while (true) {
    try {
      const inputLine = (await rl.question('> ')).trim();

      if (!inputLine) {
        printCurrentDir();
        continue;
      }

      const [cmd, ...argsArr] = inputLine.split(' ');
      const args = argsArr.join(' ');
      const action = mainCommands[cmd];

      if (action) {
        await action(args);
      } else {
        console.log('Invalid input');
      }

      printCurrentDir();
    } catch (error) {
      if (error.name === 'AbortError' || error.code === 'ABORT_ERR') {
        exitManager();
      } else {
        console.log('Operation failed');
        printCurrentDir();
      }
    }
  }
};