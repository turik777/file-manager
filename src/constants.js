import exitManager from './utils/exit.js';
import goUp from './modules/nwd/goUp.js';
import changeDirectory from './modules/nwd/changeDirectory.js';
import listFiles from './modules/nwd/listFiles.js';

export const mainCommands = {
  '.exit': exitManager,
  up: goUp,
  cd: changeDirectory,
  ls: listFiles,
};
