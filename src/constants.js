import exitManager from './utils/exit.js';
import goUp from './modules/nwd/goUp.js';

export const mainCommands = {
  '.exit': exitManager,
  up: goUp,
};