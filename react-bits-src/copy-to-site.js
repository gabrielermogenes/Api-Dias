import { copyFileSync } from 'node:fs';

copyFileSync('dist/react-bits.js', '../assets/js/components/react-bits.js');
console.log('✓ dist/react-bits.js → assets/js/components/react-bits.js');
