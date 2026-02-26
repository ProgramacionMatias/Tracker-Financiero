const fs = require('fs');
const files = ['User.ts', 'Transaction.ts', 'Goal.ts', 'Category.ts'].map(f => 'src/models/' + f);
files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/(\s+)([a-zA-Z0-9_]+)!: (.*);/g, '$1declare $2: $3;');
    fs.writeFileSync(f, content);
});
console.log('Successfully updated models');
