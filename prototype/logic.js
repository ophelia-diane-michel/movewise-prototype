/*
 * Fonctions pures du prototype : durées, ordre aléatoire, CSV, nom de fichier.
 * Utilisable dans le navigateur (window.MoveWiseLogic) et sous Node (tests).
 */
(function (root) {
  'use strict';

  var CHOICES = [
    'Réserver cette correspondance',
    'Choisir un autre trajet',
    'Contacter SAV'
  ];
  var ALLOWED_IDS = ['P00', 'P01', 'P02', 'P03', 'P04', 'P05', 'P06', 'P07', 'P08', 'P09', 'P10'];
  var CSV_HEADER = ['participant_id', 'ordre', 'scenario_id', 'choix'];
  var EXPECTED_SCENARIO_COUNT = 6;

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function toMinutes(hhmm) {
    var m = /^(\d{2}):(\d{2})$/.exec(hhmm);
    if (!m) { throw new Error('Heure invalide : ' + hhmm); }
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  function diffMinutes(from, to) {
    var d = toMinutes(to) - toMinutes(from);
    if (d < 0) { throw new Error('Heures dans le désordre : ' + from + ' → ' + to); }
    return d;
  }

  /** « 08:00 » → « 8 h 00 » */
  function formatTime(hhmm) {
    var m = toMinutes(hhmm);
    return Math.floor(m / 60) + ' h ' + pad2(m % 60);
  }

  /** 20 → « 20 min », 60 → « 1 h », 75 → « 1 h 15 » */
  function formatDuration(minutes) {
    if (minutes < 60) { return minutes + ' min'; }
    var h = Math.floor(minutes / 60);
    var r = minutes % 60;
    return r === 0 ? h + ' h' : h + ' h ' + pad2(r);
  }

  /** Durées calculées à partir des heures de départ et d'arrivée. */
  function computeScenario(s) {
    var first = s.segments[0];
    var second = s.segments[1];
    return {
      segment1Min: diffMinutes(first.depart, first.arrivee),
      segment2Min: diffMinutes(second.depart, second.arrivee),
      waitMin: diffMinutes(first.arrivee, second.depart)
    };
  }

  /** Renvoie la liste des erreurs de cohérence (vide si tout est correct). */
  function validateScenarios(list) {
    var errors = [];
    if (!Array.isArray(list) || list.length !== EXPECTED_SCENARIO_COUNT) {
      errors.push('Il faut exactement ' + EXPECTED_SCENARIO_COUNT + ' scénarios.');
      return errors;
    }
    var seen = {};
    list.forEach(function (s) {
      if (seen[s.id]) { errors.push('Identifiant en double : ' + s.id); }
      seen[s.id] = true;
      try {
        var c = computeScenario(s);
        if (c.waitMin !== s.correspondanceMin) {
          errors.push(s.id + ' : correspondance calculée ' + c.waitMin +
            ' min, attendue ' + s.correspondanceMin + ' min.');
        }
      } catch (e) {
        errors.push(s.id + ' : ' + e.message);
      }
    });
    return errors;
  }

  /** Permutation uniforme (Fisher-Yates). Ne modifie pas le tableau d'origine. */
  function shuffle(items, rng) {
    var random = rng || Math.random;
    var a = items.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /** Renvoie le code normalisé (P00 à P10) ou null s'il n'est pas autorisé. */
  function normalizeParticipantId(input) {
    var v = String(input == null ? '' : input).trim().toUpperCase();
    return ALLOWED_IDS.indexOf(v) >= 0 ? v : null;
  }

  function csvField(value) {
    var s = String(value);
    return /[";\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  /**
   * CSV de session : séparateur « ; », fin de ligne CRLF, UTF-8 avec BOM.
   * decisions : [{ ordre, scenarioId, choix }]
   */
  function buildCsv(participantId, decisions) {
    var rows = [CSV_HEADER].concat(decisions.map(function (d) {
      return [participantId, d.ordre, d.scenarioId, d.choix];
    }));
    return '﻿' + rows.map(function (r) {
      return r.map(csvField).join(';');
    }).join('\r\n') + '\r\n';
  }

  /** « P01 - 2026-12-09 - Projet Movewise.csv » (date locale). */
  function csvFileName(participantId, date) {
    var d = date || new Date();
    return participantId + ' - ' + d.getFullYear() + '-' + pad2(d.getMonth() + 1) +
      '-' + pad2(d.getDate()) + ' - Projet Movewise.csv';
  }

  var api = {
    CHOICES: CHOICES,
    ALLOWED_IDS: ALLOWED_IDS,
    CSV_HEADER: CSV_HEADER,
    toMinutes: toMinutes,
    formatTime: formatTime,
    formatDuration: formatDuration,
    computeScenario: computeScenario,
    validateScenarios: validateScenarios,
    shuffle: shuffle,
    normalizeParticipantId: normalizeParticipantId,
    buildCsv: buildCsv,
    csvFileName: csvFileName
  };

  root.MoveWiseLogic = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
