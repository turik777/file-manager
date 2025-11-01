import { currentDir, username } from "../modules/userState.js";

export const printWelcome = () => {
  console.log(`Welcome to the File Manager, ${username}!`);
}

export const printCurrentDir = () => {
  console.log(`You are currently in ${currentDir}`);
}
