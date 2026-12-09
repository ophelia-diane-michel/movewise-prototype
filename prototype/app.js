/*
 * Interface du prototype MoveWise (simulation, données fictives).
 * Aucun appel réseau. Rien n'est stocké hors de la mémoire de la page et de
 * sessionStorage (progression de la session en cours, effacée par « Nouvelle session »
 * ou à la fermeture de l'onglet).
 */
(function () {
  'use strict';

  var L = window.MoveWiseLogic;
  var SCENARIOS = window.MoveWiseScenarios;
  var STORAGE_KEY = 'movewise-session-en-cours';
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var LOGO_SRC = 'assets/logo-movewise.png';
  var TOTAL = 6;

  var MODE_LABELS = { train: 'Train', bus: 'Bus', covoiturage: 'Covoiturage' };

  var app = document.getElementById('app');
  var state = null; // { participantId, order, index, decisions, startedAt, finished }

  /* ---------- Utilitaires DOM ---------- */

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') { el.className = attrs[k]; }
      else if (k === 'text') { el.textContent = attrs[k]; }
      else if (k.indexOf('on') === 0) { el.addEventListener(k.slice(2), attrs[k]); }
      else if (attrs[k] === true) { el.setAttribute(k, ''); }
      else if (attrs[k] !== false && attrs[k] != null) { el.setAttribute(k, attrs[k]); }
    });
    [].concat(children || []).forEach(function (c) {
      if (c == null) { return; }
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }

  function svg(tag, attrs, children) {
    var el = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    (children || []).forEach(function (c) { el.appendChild(c); });
    return el;
  }

  function modeIcon(mode) {
    var white = { fill: '#FFFFFF' };
    var parts;
    if (mode === 'bus') {
      parts = [
        svg('rect', { x: 4, y: 3, width: 16, height: 15, rx: 2.5 }),
        svg('rect', Object.assign({ x: 6, y: 5.5, width: 12, height: 5.5, rx: 1 }, white)),
        svg('circle', Object.assign({ cx: 8, cy: 14.5, r: 1.1 }, white)),
        svg('circle', Object.assign({ cx: 16, cy: 14.5, r: 1.1 }, white)),
        svg('circle', { cx: 8, cy: 20, r: 1.8 }),
        svg('circle', { cx: 16, cy: 20, r: 1.8 })
      ];
    } else if (mode === 'covoiturage') {
      parts = [
        svg('path', { d: 'M6 11l2.2-5h7.6L18 11z' }),
        svg('rect', { x: 3, y: 11, width: 18, height: 6, rx: 2 }),
        svg('circle', { cx: 7.5, cy: 18, r: 2 }),
        svg('circle', { cx: 16.5, cy: 18, r: 2 }),
        svg('rect', Object.assign({ x: 9, y: 7.5, width: 6, height: 2.5, rx: .6 }, white))
      ];
    } else {
      parts = [
        svg('rect', { x: 5, y: 3, width: 14, height: 14, rx: 3 }),
        svg('rect', Object.assign({ x: 7.5, y: 5.8, width: 9, height: 5, rx: 1 }, white)),
        svg('circle', Object.assign({ cx: 9, cy: 14, r: 1.1 }, white)),
        svg('circle', Object.assign({ cx: 15, cy: 14, r: 1.1 }, white)),
        svg('path', { d: 'M8 17l-2.2 4M16 17l2.2 4', stroke: '#3C3228', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' })
      ];
    }
    return svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' }, parts);
  }

  function logo(extraClass) {
    return h('img', { class: 'logo ' + extraClass, src: LOGO_SRC, alt: 'MoveWise', width: 394, height: 300 });
  }

  function render(node, focusTarget) {
    app.textContent = '';
    app.appendChild(node);
    if (focusTarget) {
      focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: false });
    }
    window.scrollTo(0, 0);
  }

  /* ---------- Persistance de la session en cours ---------- */

  function save() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignoré */ }
  }

  function clearSaved() {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignoré */ }
  }

  function loadSaved() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) { return null; }
      var s = JSON.parse(raw);
      var ids = SCENARIOS.map(function (x) { return x.id; });
      var valid = L.normalizeParticipantId(s.participantId) === s.participantId &&
        Array.isArray(s.order) && s.order.slice().sort().join() === ids.slice().sort().join() &&
        Array.isArray(s.decisions) && s.decisions.length <= TOTAL &&
        typeof s.index === 'number' && s.index >= 0 && s.index < TOTAL &&
        s.decisions.every(function (d, i) {
          return d.ordre === i + 1 && d.scenarioId === s.order[i] && L.CHOICES.indexOf(d.choix) >= 0;
        });
      return valid ? s : null;
    } catch (e) { return null; }
  }

  /* ---------- Écran A : accueil ---------- */

  function showHome() {
    var input = h('input', {
      id: 'participant', name: 'participant', type: 'text', maxlength: '3',
      autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false',
      'aria-describedby': 'participant-error', required: true
    });
    var error = h('p', { id: 'participant-error', class: 'error', role: 'alert', hidden: true });

    var form = h('form', { novalidate: true, onsubmit: function (e) {
      e.preventDefault();
      var id = L.normalizeParticipantId(input.value);
      if (!id) {
        error.textContent = 'Identifiant non reconnu. Saisissez un code du type P01.';
        error.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      startSession(id);
    } }, [
      h('div', { class: 'field' }, [
        h('label', { for: 'participant', text: 'Identifiant participant' }),
        input,
        error
      ]),
      h('div', { class: 'actions' }, [
        h('button', { type: 'submit', class: 'btn btn--primary btn--inline', text: 'Suivant' })
      ])
    ]);

    var main = h('main', { class: 'screen' }, [
      logo('logo--home'),
      h('h1', { class: 'sr-only', text: 'Simulation MoveWise' }),
      h('p', { class: 'intro', text: 'MoveWise aide les voyageurs à comparer des trajets qui combinent plusieurs transports. ' +
        'Cette simulation utilise des trajets fictifs : aucune réservation n’est réellement effectuée.' }),
      form,
      h('p', { class: 'note-simulation', text: 'Simulation — trajets et horaires fictifs.' })
    ]);
    render(main, null);
    input.focus();
  }

  function startSession(participantId) {
    state = {
      participantId: participantId,
      order: L.shuffle(SCENARIOS.map(function (s) { return s.id; })),
      index: 0,
      decisions: [],
      startedAt: Date.now(),
      finished: false
    };
    save();
    showScenario();
  }

  /* ---------- Écran B/C : scénario ---------- */

  function scenarioById(id) {
    return SCENARIOS.filter(function (s) { return s.id === id; })[0];
  }

  function stopRow(time, city, label) {
    return h('li', { class: 'tl-row tl-stop' }, [
      h('div', { class: 'tl-time' }, [h('span', { class: 'pill', text: L.formatTime(time) })]),
      h('div', { class: 'tl-line', 'aria-hidden': 'true' }),
      h('div', { class: 'tl-main' }, [
        h('p', { class: 'city', text: city }),
        h('p', { class: 'small', text: label })
      ])
    ]);
  }

  function transportRow(segment, minutes) {
    return h('li', { class: 'tl-row tl-transport' }, [
      h('div', { class: 'tl-time' }, [h('span', { class: 'seg-dur', text: L.formatDuration(minutes) })]),
      h('div', { class: 'tl-line', 'aria-hidden': 'true' }),
      h('div', { class: 'tl-main' }, [
        h('div', { class: 'transport' }, [modeIcon(segment.mode), h('span', { text: MODE_LABELS[segment.mode] })])
      ])
    ]);
  }

  function waitRow(minutes) {
    return h('li', { class: 'tl-row tl-wait' }, [
      h('div', { class: 'tl-time' }),
      h('div', { class: 'tl-line', 'aria-hidden': 'true' }),
      h('div', { class: 'tl-main' }, [
        h('div', { class: 'wait-box' }, [
          h('p', { class: 'wait-title', text: 'Correspondance : ' + L.formatDuration(minutes) }),
          h('p', { class: 'wait-note', text: 'Quai, lieux d’arrivée et de départ et déplacement : non précisés.' })
        ])
      ])
    ]);
  }

  function timeline(s) {
    var c = L.computeScenario(s);
    var a = s.segments[0];
    var b = s.segments[1];
    return h('ol', { class: 'timeline', 'aria-label': 'Détail du trajet' }, [
      stopRow(a.depart, s.depart, 'Départ'),
      transportRow(a, c.segment1Min),
      stopRow(a.arrivee, s.changement, 'Arrivée du premier transport'),
      waitRow(c.waitMin),
      stopRow(b.depart, s.changement, 'Départ du second transport'),
      transportRow(b, c.segment2Min),
      stopRow(b.arrivee, s.arrivee, 'Arrivée')
    ]);
  }

  function showScenario() {
    var s = scenarioById(state.order[state.index]);
    var answered = state.decisions.length > state.index;
    var chosen = answered ? state.decisions[state.index].choix : null;
    var isLast = state.index === TOTAL - 1;

    var buttons = L.CHOICES.map(function (label) {
      var selected = chosen === label;
      return h('button', {
        type: 'button', class: 'btn choice', 'aria-pressed': selected ? 'true' : 'false',
        disabled: answered, onclick: function () { choose(label); }
      }, [(selected ? '✓ ' : '') + label]);
    });

    var feedback = h('p', { class: 'feedback', role: 'status', 'aria-live': 'polite' },
      answered ? 'Votre choix est enregistré.' : '');

    var consigne = h('p', { class: 'consigne', text: 'Vous envisagez ce trajet. Que choisissez-vous ?' });

    var next = answered ? h('button', {
      type: 'button', class: 'btn btn--primary next',
      onclick: function () { next_(); }
    }, [isLast ? 'Terminer la session' : 'Scénario suivant']) : null;

    var main = h('main', { class: 'screen' }, [
      h('header', { class: 'topbar' }, [
        logo('logo--small'),
        h('p', { class: 'progress', text: 'Trajet ' + (state.index + 1) + ' sur ' + TOTAL })
      ]),
      h('h1', { class: 'sr-only', text: 'Simulation MoveWise : trajet ' + (state.index + 1) + ' sur ' + TOTAL }),
      consigne,
      timeline(s),
      h('div', { class: 'choices', role: 'group', 'aria-label': 'Votre choix' }, buttons),
      feedback,
      next,
      h('p', { class: 'note-simulation', text: 'Simulation — trajets et horaires fictifs.' })
    ]);
    // Après un choix, le focus va sur le message (pas sur « Scénario suivant »),
    // pour éviter d'enchaîner par erreur avant la question orale.
    render(main, answered ? feedback : consigne);
  }

  function choose(label) {
    if (!state || state.decisions.length > state.index) { return; } // choix verrouillé
    state.decisions.push({
      ordre: state.index + 1,
      scenarioId: state.order[state.index],
      choix: label
    });
    save();
    showScenario();
  }

  function next_() {
    if (state.decisions.length <= state.index) { return; }
    if (state.index < TOTAL - 1) {
      state.index += 1;
      save();
      showScenario();
    } else {
      state.finished = true;
      save();
      showEnd();
    }
  }

  /* ---------- Écran D : fin de session ---------- */

  function downloadCsv() {
    var csv = L.buildCsv(state.participantId, state.decisions);
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = L.csvFileName(state.participantId, new Date(state.startedAt));
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function showEnd() {
    var title = h('h1', { text: 'La session est terminée. Merci.' });
    var main = h('main', { class: 'screen end' }, [
      logo('logo--home'),
      title,
      h('div', { class: 'actions' }, [
        h('button', { type: 'button', class: 'btn btn--primary btn--inline', text: 'Télécharger le CSV', onclick: downloadCsv }),
        h('button', { type: 'button', class: 'btn btn--inline', text: 'Nouvelle session', onclick: newSession })
      ]),
      h('p', { class: 'filename', text: L.csvFileName(state.participantId, new Date(state.startedAt)) })
    ]);
    render(main, title);
  }

  function newSession() {
    clearSaved();
    state = null;
    showHome();
  }

  /* ---------- Écran d'erreur bloquante ---------- */

  function showBlockingError(errors) {
    var main = h('main', { class: 'screen' }, [
      h('div', { class: 'blocking', role: 'alert' }, [
        h('h1', { text: 'Simulation indisponible' }),
        h('p', { text: 'Les données des scénarios sont incohérentes. Prévenez Ophelia avant de continuer.' }),
        h('ul', {}, errors.map(function (e) { return h('li', { text: e }); }))
      ])
    ]);
    render(main, null);
  }

  /* ---------- Contrôle opératrice : interruption + CSV partiel ---------- */
  // Ctrl + Option (Alt) + E : interrompt la session en cours, télécharge un CSV
  // contenant les choix déjà faits, puis affiche l'écran de fin.

  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey && e.altKey && e.code === 'KeyE')) { return; }
    if (!state || state.finished || state.decisions.length === 0) { return; }
    e.preventDefault();
    state.finished = true;
    save();
    downloadCsv();
    showEnd();
  });

  window.addEventListener('beforeunload', function (e) {
    if (state && !state.finished) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  /* ---------- Démarrage ---------- */

  var errors = L.validateScenarios(SCENARIOS);
  if (errors.length) {
    showBlockingError(errors);
    return;
  }

  var saved = loadSaved();
  if (saved) {
    state = saved;
    if (state.finished) { showEnd(); } else { showScenario(); }
  } else {
    showHome();
  }
})();
