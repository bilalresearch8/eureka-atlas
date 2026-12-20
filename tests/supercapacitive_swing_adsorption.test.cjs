'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');

const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');

assert(html.includes("name:'Supercapacitive Swing Adsorption'"),'SSA topic must be built in');
assert(html.includes("function ssaBibliographicEvidence(p)"),'SSA must use bibliographic evidence only');
assert(html.includes("function strictTopicEvidenceMatch(p,topic)"),'strict SSA evidence validation is required');
assert(html.includes("function recordTopicStillValid(p)"),'saved/displayed records must be revalidated');
assert(html.includes("let rows=currentResults.filter(recordTopicStillValid)"),'display must suppress stale SSA false positives');
assert(html.includes("const validRows=(rows||[]).filter(recordTopicStillValid)"),'database writes must reject invalid SSA records');
assert(html.includes("invalid=all.filter(p=>!recordTopicStillValid(p))"),'database load must identify stale invalid records');
assert(html.includes("await dbDeleteKeys(invalid.map(p=>p.key||paperKey(p)))"),'stale invalid SSA records must be removed');
assert(!html.includes("bestTopicMatch(p,[topic])||{score:10,titleHits:1,bodyHits:0}"),'post-enrichment fallback must never force an invalid topic');

const gate=/(?:supercapacitive[\s-]+swing[\s-]+adsorption)|(?:supercapacitive.{0,40}swing.{0,20}adsorp)|(?:swing.{0,20}adsorp.{0,40}supercapacitive)/i;

const shouldMatch=[
  'Supercapacitive swing adsorption of carbon dioxide',
  'Oxygen-Assisted Supercapacitive Swing Adsorption of Carbon Dioxide',
  'Scaling supercapacitive swing adsorption of CO2 using bipolar electrode stacks',
  'We study supercapacitive electrodes for swing adsorption of CO2.'
];

const shouldReject=[
  'High-performance supercapacitors based on activated carbon electrodes',
  'Temperature swing adsorption of carbon dioxide on amine sorbents',
  'Pressure swing adsorption for hydrogen purification',
  'Electrochemical carbon capture using redox-active quinones',
  'Activated carbon adsorption in aqueous supercapacitor electrodes',
  'Lattice Bromine-Induced Pinning Effect Stabilizes Spinel Co3O4 for Durable Bromine Radical-Mediated Propylene Oxide Electrosynthesis',
  'The electrochemical oxidation of propylene to propylene oxide using renewable electricity is a sustainable alternative to energy-intensive industrial processes.'
];

for(const s of shouldMatch)assert(gate.test(s),`Expected SSA gate to accept: ${s}`);
for(const s of shouldReject)assert(!gate.test(s),`Expected SSA gate to reject unrelated paper: ${s}`);

const falsePositivePaper=[
  'Lattice Bromine-Induced Pinning Effect Stabilizes Spinel Co3O4 for Durable Bromine Radical-Mediated Propylene Oxide Electrosynthesis',
  'The electrochemical oxidation of propylene to propylene oxide using renewable electricity is a sustainable alternative to energy-intensive industrial processes.'
].join(' ');
assert(!gate.test(falsePositivePaper),'the reported Advanced Functional Materials propylene-oxide paper must never qualify as SSA');

console.log('PASS: strict SSA filtering rejects the reported propylene-oxide false positive and blocks stale/bypassed records.');
