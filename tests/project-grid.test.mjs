import assert from 'node:assert/strict';
import fs from 'node:fs';

const js = fs.readFileSync(new URL('../js/project-rail.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../css/project-rail.css', import.meta.url), 'utf8');

assert.match(js, /name:\s*'Bean'/, 'Bean project is present');
assert.match(js, /assets\/projects\/bean\.mp4/, 'Bean uses the local project video');
assert.match(js, /project-card-title/, 'project cards render a title row');
assert.match(js, /project-card-category/, 'project cards render category metadata');
assert.match(js, /--card-order/, 'cards expose their source order to the responsive layout');
assert.doesNotMatch(js, /rail\.scrollLeft|project-rail-distance/, 'horizontal scroll translation is removed');

assert.match(css, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/, 'desktop project layout uses two columns');
assert.match(css, /@media \(max-width:\s*560px\)[\s\S]*grid-template-columns:\s*minmax\(0,\s*1fr\)/, 'mobile project layout uses one column');
assert.match(css, /@media \(max-width:\s*560px\)[\s\S]*\.portfolio-grid-column\s*\{[\s\S]*display:\s*contents/, 'mobile flattens desktop columns to restore source order');
assert.match(css, /order:\s*var\(--card-order\)/, 'mobile cards use their source order');
assert.match(css, /\.project-card-title\s*\{[\s\S]*font-family:\s*var\(--font-family--heading/, 'card titles use the restrained heading face');
assert.match(css, /\.is-hidden\s*\{[\s\S]*display:\s*none/, 'hidden category cards leave grid flow');

assert.ok(fs.existsSync(new URL('../assets/projects/bean.mp4', import.meta.url)), 'Bean video exists');

console.log('project grid contract: ok');
