const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Remove the red asterisks
content = content.replace(/ <span className="text-red-600">\*<\/span>/g, '');

// Remove the "Indica que la pregunta es obligatoria" text
content = content.replace(/<div className="mt-4 text-sm text-red-600">\* Indica que la pregunta es obligatoria<\/div>/g, '');

// Remove the `required` attribute. It appears on its own line with spaces, or inline.
// Let's just remove `\s+required` where it's an attribute.
content = content.replace(/\n\s+required/g, '');
content = content.replace(/ required/g, '');

fs.writeFileSync('src/App.tsx', content);
console.log('Done');
