import { styleText } from 'node:util'
import { currentDir, username } from "../modules/userState.js";

export const printWelcome = () => {
  console.log(styleText('greenBright', `Welcome to the File Manager, ${username}!`));
}

export const printCurrentDir = () => {
  console.log(styleText('yellowBright', `You are currently in ${currentDir}`));
}
