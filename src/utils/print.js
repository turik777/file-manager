import { username } from "../modules/userState.js";

export const printWelcome = () => {
  console.log(`Welcome to the File Manager, ${username}!`);
}
