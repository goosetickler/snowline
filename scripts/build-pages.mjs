// Keep public/ as the canonical app source; generate the repository-root Pages entry.
import {readFile,writeFile} from 'node:fs/promises';
let html=await readFile('public/index.html','utf8');
html=html.replace('<head>','<head>\n<base href="./public/">\n<script src="../pages-config.js"></script>');
html=html.replace(/(["'])\.\/services-config\.js(?:\?[^"']*)?\1/g,'"../services-config.js"');
await writeFile('index.html',html);
await writeFile('services-config.js','window.RESORT_SERVICES='+await readFile('config/resort-services.json','utf8')+';\n');
await writeFile('.nojekyll','');
console.log('Built root index.html and service configuration for GitHub Pages.');
