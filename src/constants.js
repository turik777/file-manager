import exitManager from './utils/exit.js';
import goUp from './modules/nwd/goUp.js';
import changeDirectory from './modules/nwd/changeDirectory.js';
import listFiles from './modules/nwd/listFiles.js';
import readFile from './modules/fs/readFile.js';
import createFile from './modules/fs/createFile.js';
import createDirectory from './modules/fs/createDirectory.js';
import renameFile from './modules/fs/renameFile.js';
import copyFile from './modules/fs/copyFile.js';
import deleteFile from './modules/fs/deleteFile.js';

export const mainCommands = {
  '.exit': exitManager,
  up: goUp,
  cd: changeDirectory,
  ls: listFiles,
  cat: readFile,
  add: createFile,
  mkdir: createDirectory,
  rn: async (args) => {
    const [src, dest] = args.split(' ');
    await renameFile(src, dest);
  },
  cp: async (args) => {
    const [src, dest] = args.split(' ');
    await copyFile(src, dest);
  },
  mv: async (args) => {
    const [src, dest] = args.split(' ');
    await copyFile(src, dest, true);
  },
  rm: deleteFile,
};
