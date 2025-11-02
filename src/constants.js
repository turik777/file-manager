import { arch, cpus, EOL, homedir, userInfo } from 'node:os';
import { styleText } from 'node:util'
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
import calculateHash from './modules/hash/calculateHash.js';
import compressFile from './modules/zip/compressFile.js';
import decompressFile from './modules/zip/decompressFile.js';

const osCommands = {
  '--EOL': () => console.log(styleText('magentaBright', JSON.stringify(EOL))),
  '--cpus': () => {
    console.log(styleText('magentaBright', `Overall amount of CPUs: ${cpus().length}`));
    cpus().map((cpu, index) =>
      console.log(`${styleText('cyanBright', `Core ${index + 1}:`)} ${styleText('greenBright', cpu.model)} ${styleText('blueBright', `- ${(cpu.speed / 1000).toFixed(2)} GHz`)}`)
    );
  },
  '--homedir': () => console.log(styleText('magentaBright', homedir())),
  '--username': () => console.log(styleText('magentaBright', userInfo().username)),
  '--architecture': () => console.log(styleText('magentaBright', arch()))
};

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
  os: async (args) => (osCommands[args] ? osCommands[args]() : console.log(styleText('redBright', 'Invalid input'))),
  hash: calculateHash,
  compress: async (args) => {
    const [src, dest] = args.split(' ');
    await compressFile(src, dest);
  },
  decompress: async (args) => {
    const [src, dest] = args.split(' ');
    await decompressFile(src, dest);
  }
};
