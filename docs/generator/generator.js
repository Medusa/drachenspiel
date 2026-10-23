// Scenario locations
const LOCATIONS = [
    "un arido deserto dalla sabbia nera come il carbone",
    "una tetra brughiera attraversata da suoni sinistri",
    "un verde bassopiano costellato di stagni",
    "un'immensa pianura che ha ospitato grandi battaglie",
    "una tundra desolata avvolta nella nebbia",
    "una valle d'alta quota isolata da una valanga",
    "una laguna silenziosa dai riflessi color smeraldo",
    "un esteso tavoliere pieno di voragini",
    "un vasto altopiano arso da incendi",
    "una cordigliera innevata sferzata da gelidi venti",
    "una giungla lussureggiante scossa da tremori misteriosi",
    "un'umida campagna con edifici abbandonati",
    "un terreno brullo che s'allunga a perdita d'occhio",
    "una penisola erbosa dove crescono piante mai viste prima",
    "un estuario inquinato pieno di sabbie mobili",
    "un cratere sterminato creato da una stella cadente",
    "un enorme complesso di caverne comunicanti",
    "un canyon titanico ai margini della civiltà"
];

// Map elements
const ELEMENTS = [
    "torre",
    "fiume",
    "foresta",
    "tumulo",
    "labirinto",
    "castello",
    "lago",
    "monumento",
    "palude",
    "catacomba",
    "grotta",
    "bosco",
    "montagna",
    "villaggio",
    "radura",
    "collina",
    "città",
    "tempio"
];

// Travel times
const TIMES = [
    "venti minuti",
    "tre giorni e mezzo",
    "due giorni",
    "due ore",
    "mezza giornata",
    "un giorno",
    "otto ore",
    "un quarto d'ora",
    "tre quarti d'ora",
    "mezz'ora",
    "un'ora",
    "due giorni e mezzo",
    "due ore e mezza",
    "tre ore",
    "un'ora e un quarto",
    "un'ora e mezza",
    "quattro giorni",
    "un giorno e mezzo"
];

// Inhabitant types
const INHABITANTS = [
    "elfo",
    "chimera",
    "megera",
    "banda criminale",
    "troll",
    "nano",
    "licantropo",
    "scheletro",
    "carovana itinerante",
    "compagnia mercenaria",
    "goblin",
    "aquila",
    "viverna",
    "setta eretica",
    "zombi",
    "orco",
    "arpia",
    "golem"
];

// Scenario antagonists
const ANTAGONISTS = [
    "un potente non morto e il suo fluttuante cranio gemmato",
    "una perfida sfinge e il suo oscuro indovinello",
    "una fata assetata di potere e i suoi subdoli sortilegi",
    "un vampiro musicista e la sua musica ipnotica",
    "un principe abissale e il suo scettro di ossa",
    "una feroce manticora e la sua coda insanguinata",
    "un cubo gelatinoso colossale e i suoi tesori indigesti",
    "un gobbo campanaro e il suo terribile segreto",
    "una malefica medusa e le sue vittime pietrificate",
    "un brutale ciclope e la sua clava chiodata",
    "un ragno gigantesco e le sue prede imbozzolate",
    "un avventuriero ambizioso e il suo intrepido gruppo",
    "un drago rosso dormiente e la sua collezione di rubini",
    "una vecchia strega e la sua capanna danzante",
    "una gladiatrice senza paura e la sua banda di ribelli",
    "una mummia putrescente e le sue ricchezze sepolte",
    "una driade vendicativa e i suoi frutti proibiti",
    "un'armatura animata e le sue armi danzanti"
];

// Generate a random map with variable layout
function generateMap() {
    // Generate map with 3 to 18 elements
    const mapLength = Math.min(Math.floor(Math.random() * 16) + 3, 18);

    // Shuffle and select elements randomly
    const shuffledElements = ELEMENTS.sort(() => 0.5 - Math.random()).slice(0, mapLength);

    let textMap = '';
    let i = 0;
    let rowCount = 0;

    while (i < shuffledElements.length && rowCount < 6) {
        // Determine number of elements for this row (1-3)
        const rowElementCount = Math.min(
            Math.floor(Math.random() * 3) + 1,
            Math.min(3, shuffledElements.length - i)
        );

        // Select elements for current row
        const rowElements = shuffledElements.slice(i, i + rowElementCount);

        // Build row text with possible connections
        let rowText = rowElements.map((element, index) => {
            if (index < rowElements.length - 1 && Math.random() > 0.5) {
                const connection = TIMES[Math.floor(Math.random() * TIMES.length)];
                return `| ${element} | <= ${connection} => `;
            }
            return `| ${element} `;
        }).join('') + '|\n';

        textMap += rowText;

        // Move to next row of elements
        i += rowElementCount;
        rowCount++;
    }

    // Remove any trailing whitespace or newline
    return textMap.trimEnd();
}

// Generate complete scenario
function generateScenario() {
  // Determine how many inhabitants to extract (from 1 to 6)
  const count = Math.floor(Math.random() * 6) + 1;

  // Create a random copy of the INHABITANTS array and take only 'count' elements
  const chosenInhabitants = Array.from({ length: count }, () =>
    INHABITANTS[Math.floor(Math.random() * INHABITANTS.length)]
  );

  return `LUOGO: ${LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]}
MAPPA:
${generateMap()}
ABITANTI: ${chosenInhabitants.join(', ')}
ANTAGONISTA: ${ANTAGONISTS[Math.floor(Math.random() * ANTAGONISTS.length)]}`;
}

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get button and result div
    const generateButton = document.getElementById('generate-scenario');
    const resultDiv = document.getElementById('scenario-result');

    // Button styling
    generateButton.style.backgroundColor = '#333';
    generateButton.style.color = '#fff';
    generateButton.style.border = '2px solid #000';
    generateButton.style.padding = '10px 20px';
    generateButton.style.fontFamily = 'monospace';
    generateButton.style.fontSize = '16px';
    generateButton.style.cursor = 'pointer';
    generateButton.style.transition = 'all 0.2s ease';
    generateButton.style.display = 'block';
    generateButton.style.margin = '20px 0';
    generateButton.style.textAlign = 'left';

    // Hover effect
    generateButton.addEventListener('mouseenter', () => {
        generateButton.style.backgroundColor = '#000';
    });

    generateButton.addEventListener('mouseleave', () => {
        generateButton.style.backgroundColor = '#333';
    });

    generateButton.addEventListener('mousedown', () => {
        generateButton.style.backgroundColor = '#444';
    });

    generateButton.addEventListener('mouseup', () => {
        generateButton.style.backgroundColor = '#333';
    });

    // Click event to generate scenario
    generateButton.addEventListener('click', () => {
        resultDiv.innerHTML = generateScenario();

        // Result div styling
        resultDiv.style.fontFamily = 'monospace';
        resultDiv.style.fontSize = '12px';
        resultDiv.style.whiteSpace = 'pre';
        resultDiv.style.textAlign = 'left';
        resultDiv.style.margin = '20px 0';
        resultDiv.style.padding = '10px';
        resultDiv.style.border = '1px solid #333';
        resultDiv.style.backgroundColor = '#f4f4f4';
        resultDiv.style.overflowX = 'auto';
    });
});
