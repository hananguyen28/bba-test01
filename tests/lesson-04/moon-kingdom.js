//bai 1
function createCharacters() {
    const characters = [{ name: "Jo", level: 1, health: 300 }, { name: "Lily", level: 2, health: 800 }, { name: "Kama", level: 9, health: 3200 }];
    const charactersPowerUp = characters.map(character => ({
        name: character.name.toUpperCase(),
        level: character.level * 2,
        health: character.health * 3
    }));
    const possibleWinners = charactersPowerUp.filter(character => character.health >= 1000);
    return possibleWinners;
}
console.log(createCharacters());

//bai 2
function printLeaderboard(players) {
    const scoreList = players.map(player => player.score);
    console.log(scoreList);
    const scoreListDesc = scoreList.sort((a, b) => b - a);
    console.log(scoreListDesc);
    const sortedPlayers = [];
    for (let i = 0; i <= scoreListDesc.length - 1; i++) {
        for (let j = 0; j <= players.length - 1; j++) {
            if (players[j]["score"] === scoreListDesc[i]) sortedPlayers.push(players[j]);

        }
    }
    for (let i = 0; i <= sortedPlayers.length - 1; i++) {
        if (i === 0) console.log(`🥇 1. ${sortedPlayers[i].name} - ${sortedPlayers[i].score} pts`)
        else if (i === 1) console.log(`🥈 2. ${sortedPlayers[i].name} - ${sortedPlayers[i].score} pts`)
        else if (i === 2) console.log(`🥉 3. ${sortedPlayers[i].name} - ${sortedPlayers[i].score} pts`)
        else console.log(`  ${i + 1}. ${sortedPlayers[i].name} - ${sortedPlayers[i].score} pts`)
    }

}

// Test
const players = [
  {name: "Mario", score: 1000},
  {name: "Luigi", score: 1900},
  {name: "Peach", score: 850},
  {name: "Yoshi", score: 6800},
  {name: "Phong", score: 500}
];

printLeaderboard(players)