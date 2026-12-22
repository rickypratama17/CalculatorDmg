import fs from 'node:fs';
import genshindb from 'genshin-db';

const allCharacters = genshindb.characters({ matchCategories: true });
console.log(allCharacters);