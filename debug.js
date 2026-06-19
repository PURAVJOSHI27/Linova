const fs = require('fs');

const text = fs.readFileSync('c:\\linova\\linova\\flashscore_raw.txt', 'utf8');
const blocks = text.split('~');
const matches = [];

for (const block of blocks) {
  const fields = block.split('¬');
  const item = {};
  for (const field of fields) {
    const [key, value] = field.split('÷');
    if (key && value !== undefined) {
      item[key] = value;
    }
  }
  
  // League headers start with ZA
  if (item.ZA) {
    matches.push(`[LEAGUE] ${item.ZA}`);
  }
  
  if (item.AA) {
    matches.push(`[MATCH] ${item.AE || item.CX} vs ${item.AF} | Score: ${item.AG}-${item.AH} | Status (AB): ${item.AB} | Status (AC): ${item.AC} | Time (AD): ${item.AD}`);
  }
}

fs.writeFileSync('c:\\linova\\linova\\debug_out.txt', matches.join('\n'));
