/*
 * Vérifications de la logique du prototype.
 * Lancer : node prototype/checks/logic.test.js
 * Sans dépendance : utilise uniquement les modules intégrés de Node.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SCENARIOS = require('../scenarios.js');
const L = require('../logic.js');

let passed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { console.error('  ✗ ' + name + '\n    ' + e.message); process.exitCode = 1; }
}

console.log('Scénarios');
check('six scénarios, identifiants S1 à S6', () => {
  assert.deepEqual(SCENARIOS.map(s => s.id), ['S1', 'S2', 'S3', 'S4', 'S5', 'S6']);
});
check('aucune incohérence détectée par validateScenarios', () => {
  assert.deepEqual(L.validateScenarios(SCENARIOS), []);
});
check('correspondances calculées : 15, 55, 25, 45, 30, 60 min', () => {
  assert.deepEqual(SCENARIOS.map(s => L.computeScenario(s).waitMin), [15, 55, 25, 45, 30, 60]);
});
check('durées des segments calculées à partir des heures', () => {
  const c = SCENARIOS.map(s => L.computeScenario(s));
  assert.deepEqual(c.map(x => x.segment1Min), [75, 75, 120, 120, 70, 70]);
  assert.deepEqual(c.map(x => x.segment2Min), [70, 70, 90, 90, 60, 60]);
});
check('validateScenarios signale une correspondance incohérente', () => {
  const bad = JSON.parse(JSON.stringify(SCENARIOS));
  bad[0].correspondanceMin = 25;
  assert.equal(L.validateScenarios(bad).length, 1);
});
check('modes : train, bus ou covoiturage uniquement', () => {
  const modes = new Set(SCENARIOS.flatMap(s => s.segments.map(x => x.mode)));
  assert.deepEqual([...modes].sort(), ['bus', 'covoiturage', 'train']);
});

console.log('Formats');
check('formatTime', () => {
  assert.equal(L.formatTime('08:00'), '8 h 00');
  assert.equal(L.formatTime('10:45'), '10 h 45');
});
check('formatDuration', () => {
  assert.equal(L.formatDuration(20), '20 min');
  assert.equal(L.formatDuration(55), '55 min');
  assert.equal(L.formatDuration(60), '1 h');
  assert.equal(L.formatDuration(75), '1 h 15');
  assert.equal(L.formatDuration(90), '1 h 30');
  assert.equal(L.formatDuration(120), '2 h');
});

console.log('Ordre aléatoire');
check('chaque tirage est une permutation des six identifiants', () => {
  const ids = SCENARIOS.map(s => s.id);
  for (let i = 0; i < 500; i++) {
    assert.deepEqual(L.shuffle(ids).slice().sort(), ids.slice().sort());
  }
});
check('le tableau d\'origine n\'est pas modifié', () => {
  const ids = SCENARIOS.map(s => s.id);
  L.shuffle(ids);
  assert.deepEqual(ids, ['S1', 'S2', 'S3', 'S4', 'S5', 'S6']);
});
check('les tirages varient', () => {
  const ids = SCENARIOS.map(s => s.id);
  const seen = new Set();
  for (let i = 0; i < 50; i++) { seen.add(L.shuffle(ids).join(',')); }
  assert.ok(seen.size > 10, 'seulement ' + seen.size + ' ordres différents sur 50 tirages');
});
check('chaque scénario peut apparaître à chaque position (6 000 tirages)', () => {
  const ids = SCENARIOS.map(s => s.id);
  const count = {};
  for (let i = 0; i < 6000; i++) {
    L.shuffle(ids).forEach((id, pos) => { count[id + '@' + pos] = (count[id + '@' + pos] || 0) + 1; });
  }
  assert.equal(Object.keys(count).length, 36);
  Object.values(count).forEach(n => assert.ok(n > 700 && n < 1300, 'répartition suspecte : ' + n));
});

console.log('Identifiant participant');
check('P00 à P10 acceptés, avec espaces et minuscules tolérés', () => {
  assert.equal(L.normalizeParticipantId('P00'), 'P00');
  assert.equal(L.normalizeParticipantId(' p01 '), 'P01');
  assert.equal(L.normalizeParticipantId('P03'), 'P03');
  assert.equal(L.normalizeParticipantId('P05'), 'P05');
  assert.equal(L.normalizeParticipantId('P10'), 'P10');
});
check('tout autre code est refusé (dont initiales)', () => {
  ['', 'P11', 'P1', 'OM', 'Ophelia', 'P011', null, undefined].forEach(v => {
    assert.equal(L.normalizeParticipantId(v), null, String(v));
  });
});

console.log('Export CSV');
const DECISIONS = [
  { ordre: 1, scenarioId: 'S4', choix: L.CHOICES[0] },
  { ordre: 2, scenarioId: 'S1', choix: L.CHOICES[1] },
  { ordre: 3, scenarioId: 'S6', choix: L.CHOICES[2] },
  { ordre: 4, scenarioId: 'S2', choix: L.CHOICES[0] },
  { ordre: 5, scenarioId: 'S3', choix: L.CHOICES[1] },
  { ordre: 6, scenarioId: 'S5', choix: L.CHOICES[2] }
];
check('libellés des trois choix', () => {
  assert.deepEqual(L.CHOICES, ['Réserver cette correspondance', 'Choisir un autre trajet', 'Contacter SAV']);
});
check('CSV : BOM, séparateur « ; », CRLF, en-tête et six lignes', () => {
  const csv = L.buildCsv('P01', DECISIONS);
  assert.equal(csv.charCodeAt(0), 0xFEFF);
  const lines = csv.slice(1).split('\r\n');
  assert.equal(lines.pop(), '', 'fin de fichier avec CRLF');
  assert.equal(lines.length, 7);
  assert.equal(lines[0], 'participant_id;ordre;scenario_id;choix');
  assert.equal(lines[1], 'P01;1;S4;Réserver cette correspondance');
  assert.equal(lines[2], 'P01;2;S1;Choisir un autre trajet');
  assert.equal(lines[3], 'P01;3;S6;Contacter SAV');
  assert.equal(lines[6], 'P01;6;S5;Contacter SAV');
});
check('CSV encodé en UTF-8 (BOM EF BB BF, accents corrects)', () => {
  const bytes = Buffer.from(L.buildCsv('P01', DECISIONS), 'utf8');
  assert.deepEqual([...bytes.subarray(0, 3)], [0xEF, 0xBB, 0xBF]);
  assert.ok(bytes.toString('utf8').includes('Réserver'));
});
check('CSV partiel : seulement les décisions déjà prises', () => {
  const csv = L.buildCsv('P00', DECISIONS.slice(0, 2));
  assert.equal(csv.slice(1).trim().split('\r\n').length, 3);
});
check('échappement des guillemets et des séparateurs', () => {
  const csv = L.buildCsv('P01', [{ ordre: 1, scenarioId: 'S1', choix: 'a;b "c"' }]);
  assert.ok(csv.includes('"a;b ""c"""'));
});
check('nom de fichier avec code et date locale', () => {
  assert.equal(L.csvFileName('P01', new Date(2026, 11, 9, 23, 59)), 'P01 - 2026-12-09 - Projet Movewise.csv');
  assert.equal(L.csvFileName('P00', new Date(2027, 0, 5)), 'P00 - 2027-01-05 - Projet Movewise.csv');
});

console.log('Code source : pas de réseau, pas d\'URL externe');
const FILES = ['index.html', 'styles.css', 'scenarios.js', 'logic.js', 'app.js'];
const SVG_NS = 'http://www.w3.org/2000/svg';
FILES.forEach(name => {
  const src = fs.readFileSync(path.join(__dirname, '..', name), 'utf8').split(SVG_NS).join('');
  check(name + ' : aucune URL http(s) ni appel réseau', () => {
    assert.ok(!/https?:\/\//i.test(src), 'URL externe trouvée');
    assert.ok(!/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|EventSource|importScripts)\b/.test(src), 'appel réseau trouvé');
    assert.ok(!/@import|<link[^>]+href="(?!styles\.css)/i.test(src), 'ressource externe trouvée');
  });
});
check('app.js : aucun texte affiché ne qualifie une durée (sûr, risqué, court, long)', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  // « sur » seul est autorisé (« Trajet 3 sur 6 ») ; « sûr » (avec accent) ne l'est pas.
  assert.ok(!/(sûr|risqu|court|\blongue?\b|garanti)/i.test(src), 'mot de jugement trouvé dans app.js');
});

console.log('\n' + passed + ' vérifications réussies' + (process.exitCode ? ', des échecs sont à corriger.' : '.'));
