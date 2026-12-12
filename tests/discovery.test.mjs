import test from 'node:test';
import assert from 'node:assert/strict';
import {scoreOpportunity,toCsv,safeUrl,deduplicate,SAMPLE_ITEMS,draftPitch} from '../lib/discovery.mjs';
test('ranking clamps untrusted values and weights evidence',()=>{assert.equal(scoreOpportunity({fit:100,timing:100,sources:[1,2,3,4]}),100);assert.equal(scoreOpportunity({fit:200,timing:-20,sources:[]}),55);assert.equal(scoreOpportunity({fit:'bad',timing:null}),0)});
test('exports escape commas, quotes, newlines and spreadsheet formulas',()=>{const csv=toCsv([{name:'=HYPERLINK("x")',summary:'a,\nb',sources:[]}]);assert.ok(csv.includes('"\u0027=HYPERLINK(""x"")"'));assert.ok(csv.includes('"a,\nb"'));assert.ok(csv.startsWith('"Name"'))});
test('unsafe source schemes cannot become links',()=>{assert.equal(safeUrl('javascript:alert(1)'),null);assert.equal(safeUrl('data:text/html,bad'),null);assert.equal(safeUrl('https://example.org/paper'),'https://example.org/paper')});
test('deduplication retains a single entity',()=>{assert.equal(deduplicate([{name:'Acme'},{name:'acme'}]).length,1);assert.equal(deduplicate([{name:'A',url:'https://x.test/'},{name:'B',url:'https://x.test'}]).length,1)});
test('all seed records are explicit samples and contain evidence',()=>{assert.equal(SAMPLE_ITEMS.length,20);assert.ok(SAMPLE_ITEMS.every(i=>i.sample&&i.sources.length&&i.score<=100));assert.ok(draftPitch(SAMPLE_ITEMS[0]).includes('SAMPLE'))});
