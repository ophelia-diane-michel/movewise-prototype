/*
 * Les six scénarios du prototype MoveWise.
 * Toutes les valeurs sont FICTIVES : ce ne sont ni des horaires vérifiés,
 * ni des correspondances garanties.
 * Les durées affichées sont calculées à partir des heures (voir logic.js).
 * `correspondanceMin` sert uniquement à vérifier la cohérence au chargement.
 */
(function (root) {
  'use strict';

  var SCENARIOS = [
    {
      id: 'S1', depart: 'Paris', changement: 'Lille', arrivee: 'Dunkerque',
      segments: [
        { mode: 'train', depart: '08:00', arrivee: '09:15' },
        { mode: 'train', depart: '09:35', arrivee: '10:45' }
      ],
      correspondanceMin: 20
    },
    {
      id: 'S2', depart: 'Paris', changement: 'Lille', arrivee: 'Dunkerque',
      segments: [
        { mode: 'train', depart: '08:00', arrivee: '09:15' },
        { mode: 'train', depart: '10:10', arrivee: '11:20' }
      ],
      correspondanceMin: 55
    },
    {
      id: 'S3', depart: 'Paris', changement: 'Lyon', arrivee: 'Grenoble',
      segments: [
        { mode: 'train', depart: '08:30', arrivee: '10:30' },
        { mode: 'bus', depart: '10:55', arrivee: '12:25' }
      ],
      correspondanceMin: 25
    },
    {
      id: 'S4', depart: 'Paris', changement: 'Lyon', arrivee: 'Grenoble',
      segments: [
        { mode: 'train', depart: '08:30', arrivee: '10:30' },
        { mode: 'bus', depart: '11:15', arrivee: '12:45' }
      ],
      correspondanceMin: 45
    },
    {
      id: 'S5', depart: 'Nantes', changement: 'Rennes', arrivee: 'Saint-Malo',
      segments: [
        { mode: 'train', depart: '08:50', arrivee: '10:00' },
        { mode: 'covoiturage', depart: '10:30', arrivee: '11:30' }
      ],
      correspondanceMin: 30
    },
    {
      id: 'S6', depart: 'Nantes', changement: 'Rennes', arrivee: 'Saint-Malo',
      segments: [
        { mode: 'train', depart: '08:50', arrivee: '10:00' },
        { mode: 'covoiturage', depart: '11:00', arrivee: '12:00' }
      ],
      correspondanceMin: 60
    }
  ];

  root.MoveWiseScenarios = SCENARIOS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SCENARIOS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
