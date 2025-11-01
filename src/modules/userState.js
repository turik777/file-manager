import { cwd } from 'node:process';

export const getUsername = (args = process.argv.slice(2)) => {
  const usernameArg = args.find((arg) => arg.startsWith('--username='));
  return usernameArg ? usernameArg.split('=')[1] : 'Guest';
};

export const username = getUsername();

export let currentDir = cwd();

export const setCurrentDir = (newPath) => {
  currentDir = newPath
};
