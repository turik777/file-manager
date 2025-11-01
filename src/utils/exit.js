import { exit } from "node:process";
import { rl } from "../modules/cli.js";
import { username } from "../modules/userState.js";

const exitManager = () => {
  console.log(`\nThank you for using File Manager, ${username}, goodbye!`);
  rl.close();
  exit(0);
}

export default exitManager;
