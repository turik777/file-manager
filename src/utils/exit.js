import { exit } from "node:process";
import { styleText } from 'node:util'
import { rl } from "../modules/cli.js";
import { username } from "../modules/userState.js";

const exitManager = () => {
  console.log(styleText('greenBright', `\nThank you for using File Manager, ${username}, goodbye!`));
  rl.close();
  exit(0);
}

export default exitManager;
