import { readdir } from 'node:fs/promises';
import { currentDir } from '../userState.js';

const listFiles = async () => {
  const items = await readdir(currentDir, { withFileTypes: true });
  const table = items
    .map((item) => ({
      Name: item.name,
      Type: item.isDirectory() ? 'directory' : 'file',
    }))
    .sort((a, b) => a.Type !== b.Type
      ? a.Type.localeCompare(b.Type)
      : a.Name.localeCompare(b.Name)
    );
  console.table(table);
  console.log('List printed successfully!');
};

export default listFiles;
