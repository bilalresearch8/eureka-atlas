'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');

const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');

assert(html.includes("name:'Supercapacitive Swing Adsorption'"),'SSA topic must be built in');
assert(html.includes("function isSupercapacitiveSwingTopic(topic)"),'SSA custom-topic detection is required');
assert(html.includes("function topicGate(topic)"),'topicGate must route niche topics through strict gates');
assert(html.includes("const gate=topicGate(topic);if(gate&&!gate.test(raw))continue;"),'bestTopicMatch must enforce strict gates before scoring');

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
  'Activated carbon adsorption in aqueous supercapacitor electrodes'
];

for(const s of shouldMatch)assert(gate.test(s),`Expected SSA gate to accept: ${s}`);
for(const s of shouldReject)assert(!gate.test(s),`Expected SSA gate to reject unrelated paper: ${s}`);

console.log('Supercapacitive swing adsorption strict-filter tests passed.');
