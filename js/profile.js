(function () {
  var SPEC_LABELS = {
    en: {
      lowLevel: 'Low-Level Programming',
      arVr: 'AR/VR',
      fullStack: 'Full-Stack Web Dev',
      ml: 'Machine Learning'
    },
    fr: {
      lowLevel: 'Programmation Bas Niveau',
      arVr: 'RA/RV',
      fullStack: 'Développement Web Full-Stack',
      ml: 'Apprentissage Automatique'
    }
  };

  var RESULT_PAGES = {
    lowLevel: 'specialisation-lowlevel.html',
    arVr: 'specialisation-arvr.html',
    fullStack: 'specialisation-fullstack.html',
    ml: 'specialisation-ml.html'
  };

  function currentLang() {
    return localStorage.getItem('drift-lang') === 'fr' ? 'fr' : 'en';
  }

  function initials(name) {
    var parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var loggedIn = document.getElementById('profile-loggedin');
    var loggedOut = document.getElementById('profile-loggedout');
    var raw = localStorage.getItem('driftAccount');

    if (!raw) {
      loggedOut.classList.remove('hidden');
      return;
    }

    var account;
    try {
      account = JSON.parse(raw);
    } catch (e) {
      loggedOut.classList.remove('hidden');
      return;
    }

    loggedIn.classList.remove('hidden');

    var name = account.fullName || 'Drift Student';
    document.getElementById('profile-name').textContent = name;
    document.getElementById('profile-avatar').textContent = initials(name);
    document.getElementById('profile-email').textContent = account.institutionalEmail || account.personalEmail || '';

    var sidRow = document.getElementById('profile-sid-row');
    if (account.studentId) {
      document.getElementById('profile-sid').textContent = account.studentId;
    } else {
      sidRow.style.display = 'none';
    }

    var resultBox = document.getElementById('profile-result');
    var resultRaw = localStorage.getItem('driftResult');
    var lang = currentLang();
    var strings = lang === 'fr'
      ? { matched: 'Voie identifiée', view: 'Voir les résultats complets', none: "Vous n'avez pas encore passé l'évaluation.", take: "Commencer l'évaluation" }
      : { matched: 'Matched path', view: 'View full results', none: "You haven't taken the evaluation yet.", take: 'Take the evaluation' };

    if (resultRaw) {
      var result;
      try { result = JSON.parse(resultRaw); } catch (e) { result = null; }
      if (result && result.winner) {
        var label = SPEC_LABELS[lang][result.winner] || result.winner;
        resultBox.innerHTML =
          '<p class="profile-result-label">' + strings.matched + '</p>' +
          '<p class="profile-result-value">' + label + '</p>' +
          '<a href="results.html">' + strings.view + '</a>';
      }
    } else {
      resultBox.innerHTML =
        '<p class="profile-result-label">' + strings.matched + '</p>' +
        '<p>' + strings.none + '</p>' +
        '<a href="quiz.html">' + strings.take + '</a>';
    }

    document.getElementById('profile-logout').addEventListener('click', function () {
      localStorage.removeItem('driftAccount');
      localStorage.removeItem('driftResult');
      sessionStorage.removeItem('drift-user-name');
      window.location.href = 'index.html';
    });
  });
})();
