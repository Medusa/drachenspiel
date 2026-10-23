document.addEventListener('DOMContentLoaded', () => {
    // d66 table with 36 placeholder items
    const d66Table = [
        ["apricasse", "cannocchiale", "fionda e sassi (12)", "olio incendiario (3)", "rampino", "specchio d'acciaio"],
        ["arco e frecce (12)", "chiave scheletrica (1)", "gesso (6)", "oro falso (6)", "razioni da viaggio (3)", "tenda"],
        ["armatura leggera", "chiodi di ferro (6)", "grimaldelli (6)", "pennino e pergamena", "scudo", "torce (3)"],
        ["bardotto", "corda lunga sessanta piedi", "incenso rituale (3)", "pertica retrattile", "simbolo sacro", "trappole per animali (3)"],
        ["bende (3)", "dadi (6)", "lanterna e olio (3)", "polvere di ossa (3)", "spada", "triboli (9)"],
        ["biglie (12)", "esca e pietra focaia (3)", "mercurio (3)", "pugnale", "spago lungo trecento piedi", "vasetto di miele (3)"]
    ];

    // Function to roll three separate d66 dice
    function rolld66() {
        const r1 = Math.floor(Math.random() * 6);
        const c1 = Math.floor(Math.random() * 6);
        const result1 = d66Table[c1][r1];

        const r2 = Math.floor(Math.random() * 6);
        const c2 = Math.floor(Math.random() * 6);
        const result2 = d66Table[c2][r2];

        const r3 = Math.floor(Math.random() * 6);
        const c3 = Math.floor(Math.random() * 6);
        const result3 = d66Table[c3][r3];

        return `${r1 + 1}, ${c1 + 1}\n${result1}\n${r2 + 1}, ${c2 + 1}\n${result2}\n${r3 + 1}, ${c3 + 1}\n${result3}`;
    }

    // Initialize main DOM elements for d66
    const rolld66Button = document.getElementById('roll-d66');
    const d66ResultDiv = document.getElementById('d66-result');

    // Initialize main DOM elements for multiple dice
    const rollButton = document.getElementById('roll-dice');
    const resultDiv = document.getElementById('dice-result');
    const levelSelect = document.getElementById('skill-level');
    const advantageSelect = document.getElementById('advantage');

    // Initialize main DOM elements for single dice
    const rollSingleDiceButton = document.getElementById('roll-single-dice');
    const singleDiceResultDiv = document.getElementById('single-dice-result');

    // Style page elements
    const labels = document.querySelectorAll('label');
    labels.forEach(label => {
        label.style.fontFamily = 'monospace';
        label.style.fontSize = '16px';
        label.style.marginRight = '10px';
        label.style.verticalAlign = 'middle';
    });

    // Style d66 roll button
    rolld66Button.style.backgroundColor = '#333';
    rolld66Button.style.color = '#fff';
    rolld66Button.style.border = '2px solid #000';
    rolld66Button.style.padding = '10px 20px';
    rolld66Button.style.fontFamily = 'monospace';
    rolld66Button.style.fontSize = '16px';
    rolld66Button.style.cursor = 'pointer';
    rolld66Button.style.transition = 'all 0.2s ease';
    rolld66Button.style.display = 'block';
    rolld66Button.style.margin = '20px 0';
    rolld66Button.style.textAlign = 'left';

    // Style multiple dice roll button
    rollButton.style.backgroundColor = '#333';
    rollButton.style.color = '#fff';
    rollButton.style.border = '2px solid #000';
    rollButton.style.padding = '10px 20px';
    rollButton.style.fontFamily = 'monospace';
    rollButton.style.fontSize = '16px';
    rollButton.style.cursor = 'pointer';
    rollButton.style.transition = 'all 0.2s ease';
    rollButton.style.display = 'block';
    rollButton.style.margin = '20px 0';
    rollButton.style.textAlign = 'left';

    // Style single dice roll button
    rollSingleDiceButton.style.backgroundColor = '#333';
    rollSingleDiceButton.style.color = '#fff';
    rollSingleDiceButton.style.border = '2px solid #000';
    rollSingleDiceButton.style.padding = '10px 20px';
    rollSingleDiceButton.style.fontFamily = 'monospace';
    rollSingleDiceButton.style.fontSize = '16px';
    rollSingleDiceButton.style.cursor = 'pointer';
    rollSingleDiceButton.style.transition = 'all 0.2s ease';
    rollSingleDiceButton.style.display = 'block';
    rollSingleDiceButton.style.margin = '20px 0';
    rollSingleDiceButton.style.textAlign = 'left';

    // Style dropdown menus
    [levelSelect, advantageSelect].forEach(select => {
        select.style.backgroundColor = '#333';
        select.style.color = '#fff';
        select.style.border = '2px solid #000';
        select.style.padding = '3px 6px';
        select.style.fontFamily = 'monospace';
        select.style.fontSize = '12px';
        select.style.cursor = 'pointer';
        select.style.transition = 'all 0.2s ease';
        select.style.margin = '20px 3px';
        select.style.height = '30px';
        select.style.width = 'auto';
    });

    // Add hover effects to dropdowns
    [levelSelect, advantageSelect].forEach(select => {
        select.addEventListener('mouseenter', () => select.style.backgroundColor = '#000');
        select.addEventListener('mouseleave', () => select.style.backgroundColor = '#333');
        select.addEventListener('mousedown', () => select.style.backgroundColor = '#444');
        select.addEventListener('mouseup', () => select.style.backgroundColor = '#333');
    });

    // Add hover effects to roll buttons
    [rolld66Button, rollButton, rollSingleDiceButton].forEach(button => {
        button.addEventListener('mouseenter', () => button.style.backgroundColor = '#000');
        button.addEventListener('mouseleave', () => button.style.backgroundColor = '#333');
        button.addEventListener('mousedown', () => button.style.backgroundColor = '#444');
        button.addEventListener('mouseup', () => button.style.backgroundColor = '#333');
    });

// Dice rolling logic for multiple dice
function rollDice(level, advantage) {
    const diceCount = level + (advantage ? 1 : 0);
    const rolls = [];

    for (let i = 0; i < diceCount; i++) {
        rolls.push(Math.ceil(Math.random() * 6));
    }

    const max = Math.max(...rolls);
    const duplicates = rolls.filter(r => r === max).length - 1;
    const total = max + duplicates;

    let outcome = '';
    if (total <= 3) outcome = 'Esito cattivo';
    else if (total <= 5) outcome = 'Esito misto';
    else outcome = 'Esito buono';

    const countMax = rolls.filter(r => r === 6).length;
    const pointsNeeded = rolls.reduce((sum, roll) => sum + (6 - roll), 0);

    let bonus = '';
    if (outcome === 'Esito buono') {
        if (countMax === diceCount) {
          bonus = '\nOttieni una NUOVA ABILITÀ!';
     } else if (pointsNeeded > 0 && pointsNeeded <= diceCount) {
        bonus = `\nConsuma ${pointsNeeded} PE per una nuova abilità`;
        }
    }

    return `${rolls.join(', ')}\nRisultato più alto: ${max}\nTotale (inclusi eventuali duplicati): ${total}\n${outcome}${bonus}`;
}

    // Mapping of single dice results
    const singleDiceResultMap = {
        1: 'no e',
        2: 'no',
        3: 'no, ma',
        4: 'sì, ma',
        5: 'sì',
        6: 'sì e'
    };

    // Single dice roll function
    function rollSingleDice() {
        const roll = Math.ceil(Math.random() * 6);
        return `${roll}\nResponso: ${singleDiceResultMap[roll]}`;
    }

    // d66 roll button click handler
    rolld66Button.addEventListener('click', () => {
        const resultText = rolld66();

        d66ResultDiv.innerHTML = resultText;
        d66ResultDiv.style.fontFamily = 'monospace';
        d66ResultDiv.style.fontSize = '12px';
        d66ResultDiv.style.whiteSpace = 'pre';
        d66ResultDiv.style.textAlign = 'left';
        d66ResultDiv.style.margin = '20px 0';
        d66ResultDiv.style.padding = '10px';
        d66ResultDiv.style.border = '1px solid #333';
        d66ResultDiv.style.backgroundColor = '#f4f4f4';
        d66ResultDiv.style.overflowX = 'auto';
    });

    // Multiple dice roll button click handler
    rollButton.addEventListener('click', () => {
        const level = parseInt(levelSelect.value);
        const advantage = advantageSelect.value === 'yes';
        const resultText = rollDice(level, advantage);

        resultDiv.innerHTML = resultText;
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

    // Single dice roll button click handler
    rollSingleDiceButton.addEventListener('click', () => {
        const resultText = rollSingleDice();

        singleDiceResultDiv.innerHTML = resultText;
        singleDiceResultDiv.style.fontFamily = 'monospace';
        singleDiceResultDiv.style.fontSize = '12px';
        singleDiceResultDiv.style.whiteSpace = 'pre';
        singleDiceResultDiv.style.padding = '10px';
        singleDiceResultDiv.style.backgroundColor = '#f4f4f4';
    });
});
