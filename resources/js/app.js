import genshindb from 'genshin-db';

const allCharacters = genshindb.characters('names', { matchCategories: true });

for (let index = 0; index < allCharacters.length; index++) {
    const element = allCharacters[index];
    const char = genshindb.characters(element, { resultLanguage: 'Indonesian' });
    console.log(char);
}

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('character-cards');
    if (!container) return;

    allCharacters.forEach((name) => {
        const char = genshindb.characters(name);
        const cardUrl = `https://enka.network/ui/${char.images.filename_iconCard}.png`;

        if (!cardUrl) return;

        const img = document.createElement('img');
        img.referrerPolicy = 'no-referrer';
        img.src = cardUrl;
        img.alt = char.name;
        img.className = 'w-full rounded-xl shadow';

        container.appendChild(img);
    });
});