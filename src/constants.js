import exitManager from './utils/exit.js';
import goUp from './modules/nwd/goUp.js';
import changeDirectory from './modules/nwd/changeDirectory.js';

export const mainCommands = {
  '.exit': exitManager,
  up: goUp,
  cd: changeDirectory,
};
