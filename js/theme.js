(function () {
  var root = document.documentElement;
  var THEME_KEY = 'drift-theme';
  var LANG_KEY = 'drift-lang';

  function applyTheme(theme) {
    root.classList.toggle('dark', theme === 'dark');
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }

  function initTheme() {
    var saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === 'dark' ? 'dark' : 'light');
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    });
  }

  var STRINGS = {
    en: {
      heroLine1: 'You are not behind. You are <em>early enough</em> to choose well.',
      heroLine2: 'Figure out what you want to build <em>before someone else decides for you.</em>',
      howHeading: 'How this works',
      howIntro: 'Ten questions, a few of them interactive. Choose your pace, answer honestly, and Drift matches you to the specialisation your instincts already point toward.',
      howStep1Title: 'Tell us about you',
      howStep1Desc: 'Name, student ID, email',
      howStep2Title: 'Take the evaluation',
      howStep2Desc: 'Ten questions with a timer you control',
      howStep3Title: 'Get matched',
      howStep3Desc: 'See your profile and what to explore next',
      empathyEyebrow: 'Feeling unsure?',
      empathyTitle: 'You do not have to know yet',
      empathyLead: 'Most students walk in unsure which direction to take. Software engineering is broad, and the specialisations sound technical before you have any context for what they actually mean.',
      empathySub: 'That is normal. There are dozens of paths out there, and you will discover some as you go. But your degree is built around four core specialisations. Start there.',
      pathsHeading: 'Where you could end up',
      pathsIntro: 'Each path leads somewhere different. Here is what they look like.',
      ctaHeading: 'Ready to find out?',
      ctaCopy: 'Answer honestly and get matched in about seven minutes.',
      ctaButton: 'Take the Evaluation',
      navHome: 'Home',
      navEvaluation: 'Evaluation',
      navContact: 'Contact',
      navSpecialisations: 'Specialisations',
      footerNavigate: 'Navigate',
      footerSpecialisations: 'Specialisations',
      footerConnect: 'Connect',
      footerGithub: 'GitHub',
      footerSendFeedback: 'Send feedback',
      footerTagline: 'A BSE specialisation advisor that points you toward the path your instincts already favour.',
      loginBtn: 'Log in',
      profileStudentId: 'Student ID',
      profileMatchedPath: 'Matched path',
      profileViewResults: 'View full results',
      profileNoResult: "You haven't taken the evaluation yet.",
      profileTakeEval: 'Take the evaluation',
      profileLogout: 'Log out',
      profileLoggedOutTitle: "You're not logged in",
      profileLoggedOutCopy: 'Log in to see your saved profile and results.',

      specLowlevelEyebrow: 'Low-Level Programming',
      specLowlevelTitle: 'Close to the hardware',
      specLowlevelDesc: 'Memory, registers, operating systems, and compilers. Understanding exactly what the machine is doing underneath everything else.',
      specArvrEyebrow: 'AR/VR',
      specArvrTitle: 'Building immersive worlds',
      specArvrDesc: '3D environments, interaction models, and presence. Where the interface disappears and the experience takes over.',
      specFullstackEyebrow: 'Full-Stack Web Dev',
      specFullstackTitle: 'The whole picture',
      specFullstackDesc: 'Interfaces, APIs, databases, and deployment. Fast iteration, broad tooling, and a live URL to show for it.',
      specMlEyebrow: 'Machine Learning',
      specMlTitle: 'Teaching machines to learn',
      specMlDesc: 'Data, models, and evaluation. Building things that improve as they see more examples.',
      specExploreLink: 'Explore this path',

      quizCreateAccount: 'Create your account',
      quizCreateAccountIntro: 'A few details so we can personalise your results and save them for when you come back.',
      fieldFullName: 'Full Name',
      fieldStudentId: 'Student ID',
      fieldInstitutionalEmail: 'Institutional Email',
      fieldPersonalEmail: 'Personal Email',
      fieldPhone: 'Phone',
      fieldProgrammeYear: 'Programme Year',
      fieldPassword: 'Password',
      btnContinue: 'Continue',
      selectYear: 'Select your year',
      year1: 'Year 1',
      year2: 'Year 2',
      year3: 'Year 3',
      year4: 'Year 4',
      btnCreateAccountContinue: 'Create Account & Continue',
      quizChoosePace: 'Choose your pace',
      quizChoosePaceIntro: 'How much time do you want for ten questions?',
      paceRelaxed: 'Relaxed',
      paceRelaxedNote: 'No pressure',
      paceStandard: 'Standard',
      paceRecommended: 'Recommended',
      paceChallenge: 'Challenge',
      paceChallengeNote: 'Stay sharp',
      btnStart: 'Start',
      quizTimeUp: 'Time is up',
      quizTimeUpCopy: 'We have saved your answers so far.',
      btnSeeResults: 'See my results',
      loadingCalculating: 'Calculating your profile...',
      btnBack: 'Back',
      btnNext: 'Next',

      contactViewRepo: 'View repository',
      contactLiveSite: 'Live site',
      contactVideoWalkthrough: 'Video walkthrough',
      contactSendFeedback: 'Send feedback',
      contactIntro: 'Found a bug, have a suggestion, or just want to say something.',
      fieldName: 'Name',
      fieldEmail: 'Email',
      fieldSubject: 'Subject',
      selectSubject: 'Select a subject',
      subjectBug: 'Bug report',
      subjectSuggestion: 'Suggestion',
      subjectGeneral: 'General feedback',
      fieldMessage: 'Message',
      btnSend: 'Send',
      contactNote: 'Response times may vary. This form is for feedback purposes.',

      resultsYourProfile: 'Your profile',
      resultsWhyFits: 'Why this fits, and where it can take you',
      resultsGearUp: 'Gear up',
      resultsNextSteps: 'What to explore next',
      resultsNotExpected: 'Not what you expected?',
      resultsRetakeCopy: 'Your instincts might shift with different answers. Try again.',
      resultsRetakeBtn: 'Retake the evaluation',

      specOverview: 'What this path is about',
      specTools: 'Languages and tools you will use',
      specBuild: 'What you will build',
      specCareers: 'Where this leads',
      specCtaHeading: 'Think this is your path?',
      specCtaCopy: 'Take the evaluation and find out.',
      specCtaButton: 'Start the evaluation',

      lowlevelTagline: 'Understand the machine from the ground up',
      lowlevelP1: 'Low-level programming is about getting as close to the hardware as possible. You work with memory directly, manage how data moves between registers, and understand what happens between the code you write and the electricity running through the chip.',
      lowlevelP2: 'This is not about building apps. This is about understanding what makes apps possible. You will learn how operating systems manage processes, how compilers turn human-readable code into machine instructions, and how embedded systems run with limited resources and no room for error.',
      lowlevelP3: 'If you are the kind of person who wants to know why something works, not just that it works, this is your path.',
      lowlevelProj1Name: 'Memory allocator',
      lowlevelProj1Desc: 'Build a custom malloc() implementation that manages heap memory, handles fragmentation, and frees blocks efficiently.',
      lowlevelProj2Name: 'Shell interpreter',
      lowlevelProj2Desc: 'Create a basic Unix shell that parses commands, manages processes with fork/exec, and handles pipes and redirects.',
      lowlevelProj3Name: 'Embedded sensor system',
      lowlevelProj3Desc: 'Program a microcontroller to read sensor data, process it in real time, and communicate over serial protocol.',
      lowlevelCareer1: 'Systems Programmer',
      lowlevelCareer2: 'Embedded Engineer',
      lowlevelCareer3: 'OS Developer',
      lowlevelCareer4: 'Firmware Engineer',
      lowlevelCareer5: 'Compiler Engineer',
      lowlevelCareer6: 'Security Researcher',

      arvrTagline: 'Build spaces people can step into',
      arvrP1: 'AR/VR is about creating experiences that go beyond the screen. You build environments people can walk through, objects they can reach out and grab, and interactions that feel natural even though nothing is physically there.',
      arvrP2: 'This path combines programming with spatial thinking. You will learn 3D mathematics, physics simulation, interaction design for three-dimensional space, and how to optimise performance so your world runs smoothly at 90 frames per second, because in VR, lag does not just look bad, it makes people sick.',
      arvrP3: 'If you think in spaces rather than pages, and you want to build things people experience rather than just look at, this is your direction.',
      arvrProj1Name: 'Walkable environment',
      arvrProj1Desc: 'Build a VR room or outdoor space the user can move through, with lighting, textures, and at least one interactive object.',
      arvrProj2Name: 'AR overlay app',
      arvrProj2Desc: 'Create a mobile AR application that places digital objects on real surfaces using camera and gyroscope data.',
      arvrProj3Name: 'Interaction prototype',
      arvrProj3Desc: 'Design and build a VR interface where users grab, move, and manipulate 3D objects using hand tracking or controllers.',
      arvrCareer1: 'XR Developer',
      arvrCareer2: '3D Interaction Designer',
      arvrCareer3: 'Spatial Computing Engineer',
      arvrCareer4: 'Game Developer',
      arvrCareer5: 'Simulation Engineer',
      arvrCareer6: 'UX Engineer (Spatial)',

      fullstackTagline: 'Own the whole picture, from browser to server',
      fullstackP1: 'Full-stack web development means you build everything. The interface the user sees, the server that handles their requests, the database that stores their data, and the infrastructure that keeps it all running.',
      fullstackP2: 'This is the broadest path. You will move between HTML, CSS, and JavaScript on the frontend, then switch to backend languages and frameworks, write database queries, set up APIs, and deploy your work to a live URL that anyone in the world can visit.',
      fullstackP3: 'If you want to build things people actually use, ship them fast, and have a portfolio of live projects you can point to, this is the path that gets you there.',
      fullstackProj1Name: 'Personal portfolio',
      fullstackProj1Desc: 'Build and deploy a responsive portfolio site with project showcases, a contact form, and clean design on a custom domain.',
      fullstackProj2Name: 'Full-stack CRUD app',
      fullstackProj2Desc: 'Create an application with user authentication, database storage, API endpoints, and a polished frontend. A task manager, a budgeting tool, or a recipe organiser.',
      fullstackProj3Name: 'API integration project',
      fullstackProj3Desc: 'Build a frontend that consumes a public API (weather, sports, maps), processes the data, and presents it in a useful interface.',
      fullstackCareer1: 'Frontend Developer',
      fullstackCareer2: 'Backend Developer',
      fullstackCareer3: 'Full-Stack Engineer',
      fullstackCareer4: 'Web Designer',
      fullstackCareer5: 'DevOps Engineer',
      fullstackCareer6: 'Product Engineer',

      mlTagline: 'Teach systems to learn from data',
      mlP1: 'Machine learning is about building systems that improve with experience. Instead of writing rules for every situation, you feed data to a model and let it discover patterns on its own.',
      mlP2: 'This path is heavy on mathematics and programming. You will learn statistics, linear algebra, probability, and how to translate those concepts into code that trains models, evaluates their performance, and deploys them for real use.',
      mlP3: 'If you are drawn to data, patterns, and building things that get better the more examples they see, this is where you belong.',
      mlProj1Name: 'Prediction model',
      mlProj1Desc: 'Train a model on a real dataset to predict an outcome: house prices, student grades, or sports results. Evaluate accuracy and iterate.',
      mlProj2Name: 'Classification system',
      mlProj2Desc: 'Build an image or text classifier that sorts inputs into categories using supervised learning techniques.',
      mlProj3Name: 'Data pipeline',
      mlProj3Desc: 'Create an end-to-end pipeline that collects raw data, cleans it, trains a model, evaluates performance, and outputs predictions.',
      mlCareer1: 'Data Scientist',
      mlCareer2: 'ML Engineer',
      mlCareer3: 'Data Analyst',
      mlCareer4: 'AI Researcher',
      mlCareer5: 'Business Intelligence Analyst',
      mlCareer6: 'NLP Engineer'
    },
    fr: {
      heroLine1: 'Vous n\'êtes pas en retard. Vous êtes <em>encore à temps</em> pour bien choisir.',
      heroLine2: 'Découvrez ce que vous voulez construire <em>avant qu\'on ne décide à votre place.</em>',
      howHeading: 'Comment ça marche',
      howIntro: 'Dix questions, dont certaines interactives. Choisissez votre rythme, répondez honnêtement, et Drift vous oriente vers la spécialisation que votre instinct privilégie déjà.',
      howStep1Title: 'Parlez-nous de vous',
      howStep1Desc: 'Nom, numéro étudiant, email',
      howStep2Title: "Passez l'évaluation",
      howStep2Desc: 'Dix questions avec une minuterie que vous contrôlez',
      howStep3Title: 'Découvrez votre profil',
      howStep3Desc: 'Consultez votre profil et les pistes à explorer',
      empathyEyebrow: 'Vous hésitez encore ?',
      empathyTitle: "Vous n'êtes pas obligé de savoir déjà",
      empathyLead: "La plupart des étudiants arrivent sans savoir quelle direction prendre. Le génie logiciel est vaste, et les spécialisations paraissent techniques tant qu'on n'a pas de contexte pour comprendre ce qu'elles signifient vraiment.",
      empathySub: "C'est normal. Il existe des dizaines de voies possibles, et vous en découvrirez certaines en chemin. Mais votre diplôme s'articule autour de quatre spécialisations principales. Commencez par là.",
      pathsHeading: 'Où cela peut vous mener',
      pathsIntro: 'Chaque parcours mène quelque part de différent. Voici à quoi ils ressemblent.',
      ctaHeading: 'Prêt à découvrir ?',
      ctaCopy: 'Répondez honnêtement et obtenez votre profil en environ sept minutes.',
      ctaButton: "Commencer l'évaluation",
      navHome: 'Accueil',
      navEvaluation: 'Évaluation',
      navContact: 'Contact',
      navSpecialisations: 'Spécialisations',
      footerNavigate: 'Naviguer',
      footerSpecialisations: 'Spécialisations',
      footerConnect: 'Contact',
      footerGithub: 'GitHub',
      footerSendFeedback: 'Envoyer un commentaire',
      footerTagline: 'Un conseiller de spécialisation BSE qui vous oriente vers la voie que votre instinct privilégie déjà.',
      loginBtn: 'Connexion',
      profileStudentId: 'Numéro étudiant',
      profileMatchedPath: 'Voie identifiée',
      profileViewResults: 'Voir les résultats complets',
      profileNoResult: "Vous n'avez pas encore passé l'évaluation.",
      profileTakeEval: "Commencer l'évaluation",
      profileLogout: 'Déconnexion',
      profileLoggedOutTitle: "Vous n'êtes pas connecté",
      profileLoggedOutCopy: 'Connectez-vous pour voir votre profil et vos résultats enregistrés.',

      specLowlevelEyebrow: 'Programmation Bas Niveau',
      specLowlevelTitle: 'Au plus près du matériel',
      specLowlevelDesc: "Mémoire, registres, systèmes d'exploitation et compilateurs. Comprendre exactement ce que fait la machine sous chaque couche du logiciel.",
      specArvrEyebrow: 'RA/RV',
      specArvrTitle: "Construire des mondes immersifs",
      specArvrDesc: "Environnements 3D, modèles d'interaction et présence. Là où l'interface disparaît et où l'expérience prend le dessus.",
      specFullstackEyebrow: 'Développement Web Full-Stack',
      specFullstackTitle: "La vue d'ensemble",
      specFullstackDesc: "Interfaces, API, bases de données et déploiement. Itération rapide, outils variés, et une URL en ligne à montrer.",
      specMlEyebrow: 'Apprentissage Automatique',
      specMlTitle: 'Apprendre aux machines à apprendre',
      specMlDesc: "Données, modèles et évaluation. Construire des systèmes qui s'améliorent à mesure qu'ils voient plus d'exemples.",
      specExploreLink: 'Découvrir ce parcours',

      quizCreateAccount: 'Créez votre compte',
      quizCreateAccountIntro: 'Quelques informations pour personnaliser vos résultats et les retrouver à votre retour.',
      fieldFullName: 'Nom complet',
      fieldStudentId: 'Numéro étudiant',
      fieldInstitutionalEmail: 'Email institutionnel',
      fieldPersonalEmail: 'Email personnel',
      fieldPhone: 'Téléphone',
      fieldProgrammeYear: "Année d'études",
      fieldPassword: 'Mot de passe',
      btnContinue: 'Continuer',
      selectYear: 'Sélectionnez votre année',
      year1: 'Année 1',
      year2: 'Année 2',
      year3: 'Année 3',
      year4: 'Année 4',
      btnCreateAccountContinue: 'Créer le compte et continuer',
      quizChoosePace: 'Choisissez votre rythme',
      quizChoosePaceIntro: 'Combien de temps voulez-vous pour dix questions ?',
      paceRelaxed: 'Détendu',
      paceRelaxedNote: 'Sans pression',
      paceStandard: 'Standard',
      paceRecommended: 'Recommandé',
      paceChallenge: 'Défi',
      paceChallengeNote: 'Restez concentré',
      btnStart: 'Commencer',
      quizTimeUp: 'Le temps est écoulé',
      quizTimeUpCopy: 'Nous avons enregistré vos réponses jusqu\'ici.',
      btnSeeResults: 'Voir mes résultats',
      loadingCalculating: 'Calcul de votre profil...',
      btnBack: 'Retour',
      btnNext: 'Suivant',

      contactViewRepo: 'Voir le dépôt',
      contactLiveSite: 'Voir le site',
      contactVideoWalkthrough: 'Vidéo de démonstration',
      contactSendFeedback: 'Envoyer un commentaire',
      contactIntro: 'Un bug à signaler, une suggestion, ou juste envie de dire bonjour ?',
      fieldName: 'Nom',
      fieldEmail: 'Email',
      fieldSubject: 'Sujet',
      selectSubject: 'Choisissez un sujet',
      subjectBug: 'Signaler un bug',
      subjectSuggestion: 'Suggestion',
      subjectGeneral: 'Commentaire général',
      fieldMessage: 'Message',
      btnSend: 'Envoyer',
      contactNote: 'Le délai de réponse peut varier. Ce formulaire est réservé aux commentaires.',

      resultsYourProfile: 'Votre profil',
      resultsWhyFits: 'Pourquoi ce choix vous correspond, et où il peut vous mener',
      resultsGearUp: 'Équipez-vous',
      resultsNextSteps: 'À explorer ensuite',
      resultsNotExpected: "Ce n'est pas ce que vous attendiez ?",
      resultsRetakeCopy: "Votre instinct pourrait changer avec des réponses différentes. Réessayez.",
      resultsRetakeBtn: "Refaire l'évaluation",

      specOverview: 'En quoi consiste ce parcours',
      specTools: 'Langages et outils que vous utiliserez',
      specBuild: 'Ce que vous allez créer',
      specCareers: 'Où cela mène',
      specCtaHeading: "Vous pensez que c'est votre voie ?",
      specCtaCopy: "Faites l'évaluation pour le découvrir.",
      specCtaButton: "Commencer l'évaluation",

      lowlevelTagline: 'Comprendre la machine depuis ses fondations',
      lowlevelP1: "La programmation bas niveau consiste à se rapprocher le plus possible du matériel. Vous manipulez directement la mémoire, gérez le déplacement des données entre les registres, et comprenez ce qui se passe entre le code que vous écrivez et l'électricité qui parcourt la puce.",
      lowlevelP2: "Il ne s'agit pas de créer des applications, mais de comprendre ce qui les rend possibles. Vous apprendrez comment les systèmes d'exploitation gèrent les processus, comment les compilateurs transforment un code lisible en instructions machine, et comment les systèmes embarqués fonctionnent avec des ressources limitées et sans marge d'erreur.",
      lowlevelP3: "Si vous êtes du genre à vouloir savoir pourquoi quelque chose fonctionne, pas seulement que ça fonctionne, cette voie est faite pour vous.",
      lowlevelProj1Name: 'Allocateur de mémoire',
      lowlevelProj1Desc: "Développez une implémentation personnalisée de malloc() qui gère la mémoire du tas, traite la fragmentation et libère les blocs efficacement.",
      lowlevelProj2Name: 'Interpréteur de shell',
      lowlevelProj2Desc: "Créez un shell Unix basique qui interprète les commandes, gère les processus avec fork/exec, et prend en charge les tubes et redirections.",
      lowlevelProj3Name: 'Système de capteurs embarqué',
      lowlevelProj3Desc: "Programmez un microcontrôleur pour lire des données de capteurs, les traiter en temps réel et communiquer via un protocole série.",
      lowlevelCareer1: 'Programmeur systèmes',
      lowlevelCareer2: 'Ingénieur embarqué',
      lowlevelCareer3: "Développeur de systèmes d'exploitation",
      lowlevelCareer4: 'Ingénieur firmware',
      lowlevelCareer5: 'Ingénieur compilateurs',
      lowlevelCareer6: 'Chercheur en sécurité',

      arvrTagline: 'Construisez des espaces où l’on peut entrer',
      arvrP1: "La RA/RV consiste à créer des expériences qui vont au-delà de l'écran. Vous construisez des environnements que l'on peut traverser, des objets que l'on peut saisir, et des interactions qui semblent naturelles alors que rien n'existe physiquement.",
      arvrP2: "Cette voie combine programmation et pensée spatiale. Vous apprendrez les mathématiques 3D, la simulation physique, la conception d'interactions dans l'espace tridimensionnel, et comment optimiser les performances pour que votre monde tourne à 90 images par seconde, car en RV, un ralentissement ne fait pas que mal paraître, il rend les gens malades.",
      arvrP3: "Si vous pensez en espaces plutôt qu'en pages, et que vous voulez créer des choses que l'on vit plutôt que l'on regarde, c'est votre direction.",
      arvrProj1Name: 'Environnement explorable',
      arvrProj1Desc: "Créez une pièce ou un espace extérieur en RV que l'utilisateur peut traverser, avec éclairage, textures et au moins un objet interactif.",
      arvrProj2Name: 'Application de superposition RA',
      arvrProj2Desc: "Créez une application mobile de RA qui place des objets numériques sur des surfaces réelles à l'aide de la caméra et du gyroscope.",
      arvrProj3Name: "Prototype d'interaction",
      arvrProj3Desc: "Concevez une interface RV où les utilisateurs saisissent, déplacent et manipulent des objets 3D avec le suivi des mains ou des manettes.",
      arvrCareer1: 'Développeur XR',
      arvrCareer2: "Concepteur d'interaction 3D",
      arvrCareer3: 'Ingénieur informatique spatiale',
      arvrCareer4: 'Développeur de jeux',
      arvrCareer5: 'Ingénieur simulation',
      arvrCareer6: 'Ingénieur UX (spatial)',

      fullstackTagline: "Maîtrisez l'ensemble, du navigateur au serveur",
      fullstackP1: "Le développement web full-stack signifie que vous construisez tout : l'interface que voit l'utilisateur, le serveur qui traite ses requêtes, la base de données qui stocke ses informations, et l'infrastructure qui fait tourner l'ensemble.",
      fullstackP2: "C'est la voie la plus large. Vous alternerez entre HTML, CSS et JavaScript côté frontend, puis passerez aux langages et frameworks backend, écrirez des requêtes de base de données, mettrez en place des API, et déploierez votre travail sur une URL accessible à tous.",
      fullstackP3: "Si vous voulez créer des choses que les gens utilisent vraiment, les livrer rapidement, et avoir un portfolio de projets en ligne à montrer, c'est la voie qui vous y mène.",
      fullstackProj1Name: 'Portfolio personnel',
      fullstackProj1Desc: "Créez et déployez un site portfolio responsive avec vitrine de projets, formulaire de contact et design soigné sur un domaine personnalisé.",
      fullstackProj2Name: 'Application CRUD full-stack',
      fullstackProj2Desc: "Créez une application avec authentification, stockage en base de données, points d'API et un frontend soigné. Un gestionnaire de tâches, un outil budgétaire, ou un organisateur de recettes.",
      fullstackProj3Name: "Projet d'intégration d'API",
      fullstackProj3Desc: "Créez un frontend qui consomme une API publique (météo, sport, cartes), traite les données et les présente dans une interface utile.",
      fullstackCareer1: 'Développeur frontend',
      fullstackCareer2: 'Développeur backend',
      fullstackCareer3: 'Ingénieur full-stack',
      fullstackCareer4: 'Concepteur web',
      fullstackCareer5: 'Ingénieur DevOps',
      fullstackCareer6: 'Ingénieur produit',

      mlTagline: 'Apprenez aux systèmes à apprendre des données',
      mlP1: "L'apprentissage automatique consiste à construire des systèmes qui s'améliorent avec l'expérience. Plutôt que d'écrire des règles pour chaque situation, vous fournissez des données à un modèle et le laissez découvrir des motifs par lui-même.",
      mlP2: "Cette voie repose beaucoup sur les mathématiques et la programmation. Vous apprendrez les statistiques, l'algèbre linéaire, les probabilités, et comment traduire ces concepts en code qui entraîne des modèles, évalue leurs performances, et les déploie pour un usage réel.",
      mlP3: "Si vous êtes attiré par les données, les motifs, et la construction de choses qui s'améliorent à mesure qu'elles voient plus d'exemples, c'est ici que vous appartenez.",
      mlProj1Name: 'Modèle de prédiction',
      mlProj1Desc: "Entraînez un modèle sur un jeu de données réel pour prédire un résultat : prix immobiliers, notes d'étudiants, ou résultats sportifs. Évaluez la précision et itérez.",
      mlProj2Name: 'Système de classification',
      mlProj2Desc: "Créez un classificateur d'images ou de texte qui trie les entrées en catégories à l'aide de techniques d'apprentissage supervisé.",
      mlProj3Name: 'Pipeline de données',
      mlProj3Desc: "Créez un pipeline de bout en bout qui collecte des données brutes, les nettoie, entraîne un modèle, évalue les performances et produit des prédictions.",
      mlCareer1: 'Data Scientist',
      mlCareer2: 'Ingénieur ML',
      mlCareer3: 'Analyste de données',
      mlCareer4: 'Chercheur en IA',
      mlCareer5: 'Analyste business intelligence',
      mlCareer6: 'Ingénieur NLP'
    }
  };

  function applyLang(lang) {
    var strings = STRINGS[lang] || STRINGS.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (strings[key]) el.textContent = strings[key];
    });
    // Same lookup table, but for the handful of strings that need embedded
    // markup (e.g. <em> emphasis) rather than plain text.
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (strings[key]) el.innerHTML = strings[key];
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
  }

  function initLang() {
    var saved = localStorage.getItem(LANG_KEY) || 'en';
    applyLang(saved);
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.dataset.lang;
        localStorage.setItem(LANG_KEY, lang);
        applyLang(lang);
      });
    });
  }

  function initNavDropdown() {
    document.querySelectorAll('.nav-dropdown').forEach(function (dropdown) {
      var trigger = dropdown.querySelector('.nav-dropdown-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = dropdown.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
    document.addEventListener('click', function (e) {
      document.querySelectorAll('.nav-dropdown.is-open').forEach(function (dropdown) {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove('is-open');
          var trigger = dropdown.querySelector('.nav-dropdown-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  initTheme();
  initLang();
  initNavDropdown();
})();
