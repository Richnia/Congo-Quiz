'use strict';

/*
 * Congo Quiz V2
 * Banque de questions sur la République du Congo.
 */
const questionBank = [
  // GÉOGRAPHIE
  {category:'Géographie',question:'Quelle est la capitale de la République du Congo ?',answers:['Pointe-Noire','Brazzaville','Dolisie'],correct:1,explanation:'Brazzaville est la capitale de la République du Congo. Elle se trouve sur la rive droite du fleuve Congo, face à Kinshasa.'},
  {category:'Géographie',question:'Quelle est la superficie approximative de la République du Congo ?',answers:['342 000 km²','1 200 000 km²','75 000 km²'],correct:0,explanation:'La République du Congo couvre environ 342 000 km².'},
  {category:'Géographie',question:'Dans quelle grande région d’Afrique se situe la République du Congo ?',answers:['Afrique de l’Ouest','Afrique centrale','Afrique du Nord'],correct:1,explanation:'La République du Congo est un pays d’Afrique centrale, dans le bassin du Congo.'},
  {category:'Géographie',question:'Sur quel océan s’ouvre la côte de la République du Congo ?',answers:['Océan Indien','Océan Atlantique','Océan Arctique'],correct:1,explanation:'Le pays possède une façade maritime sur l’océan Atlantique, autour de Pointe-Noire et du Kouilou.'},
  {category:'Géographie',question:'Quel fleuve sépare Brazzaville et Kinshasa ?',answers:['Le fleuve Congo','Le fleuve Niger','Le fleuve Sénégal'],correct:0,explanation:'Les deux capitales se font face de part et d’autre du fleuve Congo.'},
  {category:'Géographie',question:'Laquelle de ces villes fait partie des principales villes du pays, avec Brazzaville et Pointe-Noire ?',answers:['Dolisie','Bamako','Libreville'],correct:0,explanation:'Dolisie compte parmi les principales villes de la République du Congo.'},
  {category:'Géographie',question:'Quel pays se trouve de l’autre côté du fleuve Congo, face à Brazzaville ?',answers:['Gabon','République démocratique du Congo','Cameroun'],correct:1,explanation:'Kinshasa, capitale de la République démocratique du Congo, fait face à Brazzaville de l’autre côté du fleuve.'},

  // ADMINISTRATION
  {category:'Administration',question:'Combien de départements compte la République du Congo depuis la réforme territoriale récente ?',answers:['12','15','18'],correct:1,explanation:'Le Gouvernement a publié en mars 2025 la nomination des préfets des quinze départements. La réforme de 2024 a fait passer le nombre de 12 à 15.'},
  {category:'Administration',question:'Lequel de ces noms est un département de la République du Congo ?',answers:['Congo-Oubangui','Haut-Ogooué','Kasaï'],correct:0,explanation:'Congo-Oubangui est l’un des quinze départements du pays.'},
  {category:'Administration',question:'Lequel de ces départements fait partie des trois créations du nouveau découpage territorial ?',answers:['Djoué-Léfini','Lékoumou','Kouilou'],correct:0,explanation:'Djoué-Léfini fait partie des nouveaux départements. Les deux autres sont Congo-Oubangui et Nkéni-Alima.'},
  {category:'Administration',question:'Combien d’arrondissements compte Brazzaville ?',answers:['6','8','9'],correct:2,explanation:'Brazzaville compte neuf arrondissements : Makélékélé, Bacongo, Poto-Poto, Moungali, Ouenzé, Talangaï, Mfilou, Madibou et Djiri.'},
  {category:'Administration',question:'Lequel de ces noms est un arrondissement de Brazzaville ?',answers:['Djiri','Ngoyo','Mvou-Mvou'],correct:0,explanation:'Djiri est le neuvième arrondissement de Brazzaville. Ngoyo et Mvou-Mvou sont des arrondissements de Pointe-Noire.'},
  {category:'Administration',question:'Combien d’arrondissements compte la ville de Pointe-Noire ?',answers:['4','6','9'],correct:1,explanation:'Pointe-Noire compte six arrondissements : Lumumba, Mvou-Mvou, Tié-Tié, Loandjili, Mongo-Mpoukou et Ngoyo.'},
  {category:'Administration',question:'Lequel de ces noms est un arrondissement de Pointe-Noire ?',answers:['Bacongo','Loandjili','Moungali'],correct:1,explanation:'Loandjili figure parmi les six arrondissements de Pointe-Noire. Bacongo et Moungali sont à Brazzaville.'},
  {category:'Administration',question:'Quel organe représente l’État dans un département ?',answers:['Le préfet','Le maire d’arrondissement','Le président d’un club'],correct:0,explanation:'Le préfet est le représentant de l’État dans le département. Le Congo compte quinze départements.'},

  // HISTOIRE
  {category:'Histoire',question:'À quelle date la République du Congo a-t-elle proclamé son indépendance ?',answers:['15 août 1960','30 juin 1960','1er janvier 1963'],correct:0,explanation:'La République du Congo a proclamé son indépendance le 15 août 1960.'},
  {category:'Histoire',question:'De quelle puissance coloniale la République du Congo est-elle devenue indépendante en 1960 ?',answers:['Portugal','France','Belgique'],correct:1,explanation:'La région de l’actuelle République du Congo a été colonisée par la France avant l’indépendance de 1960.'},
  {category:'Histoire',question:'Qui est devenu le premier président de la République du Congo indépendante ?',answers:['Fulbert Youlou','Marien Ngouabi','Pascal Lissouba'],correct:0,explanation:'L’abbé Fulbert Youlou est devenu président lors de la proclamation de l’indépendance, le 15 août 1960.'},
  {category:'Histoire',question:'Quel dirigeant a succédé à Fulbert Youlou en 1963 ?',answers:['Denis Sassou-Nguesso','Alphonse Massamba-Débat','Joachim Yhombi-Opango'],correct:1,explanation:'Alphonse Massamba-Débat accède à la magistrature suprême en décembre 1963.'},
  {category:'Histoire',question:'Quel président a dirigé le Congo de 1992 à 1997 ?',answers:['Pascal Lissouba','Marien Ngouabi','Fulbert Youlou'],correct:0,explanation:'Pascal Lissouba a remporté l’élection présidentielle de 1992 et a dirigé le pays jusqu’en octobre 1997.'},
  {category:'Histoire',question:'Quel navigateur portugais est associé à l’arrivée des Européens à l’embouchure du fleuve Congo vers 1482 ?',answers:['Vasco de Gama','Diogo Cão','Fernand de Magellan'],correct:1,explanation:'Les travaux historiques associent Diogo Cão à l’arrivée d’une expédition portugaise à l’embouchure vers 1482. Le mot « arrivée » est préférable à « découverte » : la région était déjà habitée.'},
  {category:'Histoire',question:'En quelle année Marien Ngouabi prend-il la tête de l’État ?',answers:['1963','1969','1979'],correct:1,explanation:'Marien Ngouabi devient chef de l’État le 1er janvier 1969, selon la chronologie de l’ambassade du Congo.'},
  {category:'Histoire',question:'Quel dirigeant arrive au pouvoir en 1979 après le départ de Joachim Yhombi-Opango ?',answers:['Denis Sassou-Nguesso','Pascal Lissouba','Fulbert Youlou'],correct:0,explanation:'Denis Sassou-Nguesso est nommé chef de l’État en février 1979.'},

  // INSTITUTIONS ET SYMBOLES
  {category:'Institutions',question:'Quelle est la devise officielle de la République du Congo ?',answers:['Unité-Travail-Progrès','Liberté-Égalité-Fraternité','Paix-Justice-Solidarité'],correct:0,explanation:'L’article 4 de la Constitution fixe la devise de la République : « Unité-Travail-Progrès ».'},
  {category:'Institutions',question:'Quel est le titre de l’hymne national congolais ?',answers:['La Congolaise','Debout Congolais','La Marseillaise'],correct:0,explanation:'L’article 4 de la Constitution indique que l’hymne national est « La Congolaise ».'},
  {category:'Institutions',question:'Quelle est la langue officielle de la République du Congo ?',answers:['Le lingala','Le français','Le kituba'],correct:1,explanation:'La Constitution indique que le français est la langue officielle. Le lingala et le kituba sont les langues nationales véhiculaires.'},
  {category:'Institutions',question:'Quelles sont les deux langues nationales véhiculaires citées dans la Constitution ?',answers:['Lingala et kituba','Lari et téké','Français et anglais'],correct:0,explanation:'L’article 4 de la Constitution cite le lingala et le kituba comme langues nationales véhiculaires.'},
  {category:'Institutions',question:'Quelle monnaie est utilisée en République du Congo ?',answers:['Le naira','Le franc CFA d’Afrique centrale','Le cedi'],correct:1,explanation:'La monnaie indiquée pour la République du Congo est le franc CFA d’Afrique centrale, code XAF.'},
  {category:'Institutions',question:'Quelles sont les trois couleurs du drapeau congolais ?',answers:['Vert, jaune et rouge','Bleu, blanc et rouge','Vert, blanc et noir'],correct:0,explanation:'La Constitution décrit un drapeau tricolore vert, jaune et rouge, avec une bande jaune en diagonale.'},
  {category:'Institutions',question:'Quel est l’âge minimum indiqué par la Constitution pour être électeur, sous réserve des conditions légales ?',answers:['16 ans','18 ans','21 ans'],correct:1,explanation:'L’article 6 précise que sont électeurs les Congolais âgés de dix-huit ans révolus qui jouissent de leurs droits civils et politiques.'},
  {category:'Institutions',question:'Comment la Constitution qualifie-t-elle l’État congolais ?',answers:['Unitaire et indivisible','Fédéral et monarchique','Confédéral et impérial'],correct:0,explanation:'L’article 1 présente la République du Congo comme un État souverain, unitaire et indivisible, décentralisé, laïc et démocratique.'},
  {category:'Institutions',question:'Qui est le président de la République du Congo ?',answers:['Denis Sassou N’Guesso','Anatole Collinet Makosso','Pascal Lissouba'],correct:0,explanation:'Denis Sassou N’Guesso est le chef de l’État de la République du Congo.'},

  // CULTURE
  {category:'Culture',question:'Quel genre musical est partagé par les deux Congo et reconnu comme patrimoine culturel immatériel en 2021 ?',answers:['La rumba congolaise','Le flamenco','Le reggae'],correct:0,explanation:'La rumba congolaise a été reconnue en 2021 dans un dossier commun aux deux Congo.'},
  {category:'Culture',question:'De quelle plante sont principalement faites les feuilles utilisées dans le saka-saka ?',answers:['Du manioc','Du blé','Du riz'],correct:0,explanation:'Le saka-saka est préparé avec des feuilles de manioc pilées ou hachées. Les recettes varient selon les familles et les régions.'},
  {category:'Culture',question:'De quelle plante est principalement fabriquée la chikwangue ?',answers:['Du manioc','Du maïs doux','De la banane plantain'],correct:0,explanation:'La chikwangue est préparée à partir de racines de manioc transformées en pâte, puis cuites et enveloppées.'},
  {category:'Culture',question:'À quelle ancienne danse le nom « nkumba » est-il associé dans l’histoire de la rumba ?',answers:['Une danse liée à la taille','Une danse de sabre','Une danse de masques'],correct:0,explanation:'Le terme « nkumba » est associé à une danse liée à la taille.'},
  {category:'Culture',question:'Quelle langue est la langue officielle de la République du Congo et la principale langue d’enseignement ?',answers:['Le français','Le kikongo','Le portugais'],correct:0,explanation:'Le français est la langue officielle et reste la langue d’enseignement dans le cursus scolaire et universitaire.'},

  // PATRIMOINE
  {category:'Patrimoine',question:'Combien de biens de la République du Congo sont inscrits sur la Liste du patrimoine mondial ?',answers:['1','2','5'],correct:1,explanation:'Deux biens de la République du Congo figurent sur la Liste du patrimoine mondial : le Trinational de la Sangha et le Massif forestier d’Odzala-Kokoua.'},
  {category:'Patrimoine',question:'En quelle année le Trinational de la Sangha a-t-il été inscrit au patrimoine mondial ?',answers:['2005','2012','2023'],correct:1,explanation:'Le Trinational de la Sangha est inscrit sur la Liste du patrimoine mondial depuis 2012.'},
  {category:'Patrimoine',question:'En quelle année le Massif forestier d’Odzala-Kokoua a-t-il été inscrit au patrimoine mondial ?',answers:['2012','2018','2023'],correct:2,explanation:'Le Massif forestier d’Odzala-Kokoua figure sur la Liste du patrimoine mondial depuis 2023.'},
  {category:'Patrimoine',question:'Quel site congolais figure sur la liste indicative du patrimoine mondial, mais pas parmi les biens déjà inscrits ?',answers:['L’ancien port d’embarquement des esclaves de Loango','Le Trinational de la Sangha','Le Massif forestier d’Odzala-Kokoua'],correct:0,explanation:'L’ancien port d’embarquement des esclaves de Loango apparaît sur la liste indicative du Congo. Une liste indicative n’est pas la même chose qu’une inscription au patrimoine mondial.'},
  {category:'Patrimoine',question:'Dans quelle catégorie de patrimoine la rumba congolaise est-elle classée ?',answers:['Patrimoine culturel immatériel','Patrimoine architectural bâti','Patrimoine géologique'],correct:0,explanation:'La rumba congolaise fait partie du patrimoine culturel immatériel de l’humanité.'},

  // SOCIÉTÉ & ÉCONOMIE
  {category:'Société & économie',question:'Quelle était la population estimée de la République du Congo en 2024 ?',answers:['Environ 2,1 millions','Environ 6,3 millions','Environ 25 millions'],correct:1,explanation:'La population était estimée à environ 6,3 millions d’habitants en 2024. Il s’agit d’une estimation et non d’un décompte en temps réel.'},
  {category:'Société & économie',question:'Quelle ville abrite le seul port maritime de la République du Congo ?',answers:['Ouesso','Pointe-Noire','Djambala'],correct:1,explanation:'Pointe-Noire abrite le seul port maritime du pays.'},
  {category:'Société & économie',question:'Dans quel grand ensemble géographique se trouve la forêt congolaise ?',answers:['Le bassin du Congo','Le bassin du Nil','Le Sahel'],correct:0,explanation:'La République du Congo fait partie du bassin du Congo, vaste région d’Afrique centrale connue pour ses forêts tropicales.'},
  {category:'Société & économie',question:'Quel pourcentage approximatif du territoire congolais est couvert par les forêts ?',answers:['Environ 20 %','Environ 45 %','Environ 70 %'],correct:2,explanation:'Les forêts couvrent environ 70 % du territoire. Cette valeur est une estimation.'},

  // ÉDUCATION
  {category:'Éducation',question:'Quelle université publique est installée à Brazzaville et porte le nom de Marien Ngouabi ?',answers:['Université Marien-Ngouabi','Université de Kinshasa','Université de Lomé'],correct:0,explanation:'L’Université Marien-Ngouabi est une université publique située à Brazzaville.'},
  {category:'Éducation',question:'En quelle année l’Université Marien-Ngouabi a-t-elle été fondée ?',answers:['1960','1971','1992'],correct:1,explanation:'Les repères institutionnels de l’UMNG indiquent une fondation le 4 décembre 1971, sous le nom d’Université de Brazzaville.'},
  {category:'Éducation',question:'Quel était le nom d’origine de l’Université Marien-Ngouabi ?',answers:['Université de Brazzaville','Université du Congo-Oubangui','Université de Pointe-Noire'],correct:0,explanation:'Son nom d’origine était Université de Brazzaville.'},
  {category:'Éducation',question:'Quelle est l’une des missions de l’Université Marien-Ngouabi ?',answers:['L’enseignement supérieur et la recherche','La gestion des frontières nationales','La délivrance des passeports'],correct:0,explanation:'L’université présente ses missions comme l’enseignement supérieur, la recherche et la mise à disposition de son expertise.'},

  // SPORT
  {category:'Sport',question:'Quel est le surnom de l’équipe nationale de football de la République du Congo ?',answers:['Les Éléphants','Les Diables Rouges','Les Lions indomptables'],correct:1,explanation:'La Fédération Congolaise de Football présente la sélection nationale sous le surnom des « Diables Rouges ».'},
  {category:'Sport',question:'En quelle année la République du Congo a-t-elle remporté la Coupe d’Afrique des Nations de football ?',answers:['1968','1972','1988'],correct:1,explanation:'La sélection congolaise a remporté la CAN en 1972 à Yaoundé. C’est le titre continental senior remporté par la sélection congolaise.'},
  {category:'Sport',question:'Quelle équipe le Congo a-t-il battue en finale de la CAN 1972 ?',answers:['Le Cameroun','Le Mali','Le Ghana'],correct:1,explanation:'Le Congo a battu le Mali 3 buts à 2 en finale de la CAN 1972.'},
  {category:'Sport',question:'En quelle année la sélection nationale du Congo a-t-elle joué son premier match officiel ?',answers:['1958','1960','1965'],correct:1,explanation:'Le premier match officiel de la sélection A a eu lieu le 13 avril 1960.'},

  // NUMÉRIQUE
  {category:'Numérique',question:'Quel langage permet de structurer le contenu d’une page web ?',answers:['HTML','CSS','SQL'],correct:0,explanation:'HTML sert à structurer le contenu d’une page. CSS s’occupe de sa présentation et JavaScript de ses interactions.'},
  {category:'Numérique',question:'À quoi sert principalement CSS dans une application web ?',answers:['À présenter et mettre en forme la page','À créer une base de données','À remplacer le navigateur'],correct:0,explanation:'CSS définit notamment les couleurs, les polices, les espacements et la disposition des éléments.'},
  {category:'Numérique',question:'Quel langage est utilisé dans ce projet pour gérer les interactions du quiz dans le navigateur ?',answers:['JavaScript','SQL','Bash uniquement'],correct:0,explanation:'JavaScript gère ici les interactions : choisir une réponse, valider, calculer le score et afficher les résultats.'}
];

const QUESTIONS_PER_GAME = 10;
const $ = id => document.getElementById(id);
let selectedCategory = 'Toutes';
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let mistakes = [];
let lastPhotoIndex = -1;
let photoTimer = null;

const categoryButtons = [...document.querySelectorAll('.theme-chip')];
const themeSection = $('themes');
const heroSection = document.querySelector('.hero');
const introStrip = document.querySelector('.intro-strip');
const quizSection = $('quiz-section');
const resultSection = $('result-section');
const answerContainer = $('answers');
const nextButton = $('next-button');

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function poolForCategory(category = selectedCategory) {
  return category === 'Toutes' ? questionBank : questionBank.filter(q => q.category === category);
}

function chosenQuestionCount(poolLength) {
  const value = $('question-limit').value;
  if (value === 'all') return poolLength;
  return Math.min(Number(value), poolLength);
}

function updateCounts() {
  $('question-total').textContent = String(questionBank.length);
  $('category-total').textContent = String(categoryButtons.length - 1);
  categoryButtons.forEach(button => {
    const category = button.dataset.category;
    const count = category === 'Toutes' ? questionBank.length : questionBank.filter(q => q.category === category).length;
    const countNode = button.querySelector('.theme-count');
    if (countNode) countNode.textContent = count;
  });
  updateSummary();
}

function updateSummary() {
  const pool = poolForCategory();
  const count = chosenQuestionCount(pool.length);
  const countLabel = $('question-limit').value === 'all' ? `${count} questions` : `${count} questions`;
  $('selected-summary').textContent = `${selectedCategory === 'Toutes' ? 'Tout le Congo' : selectedCategory} · ${countLabel}`;
  $('start-button').disabled = pool.length === 0;
  $('theme-empty').classList.toggle('hidden', pool.length > 0);
}

function selectCategory(category) {
  selectedCategory = category;
  categoryButtons.forEach(button => {
    const active = button.dataset.category === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  updateSummary();
}

function startGame() {
  const pool = poolForCategory();
  if (!pool.length) return;
  const count = chosenQuestionCount(pool.length);
  activeQuestions = shuffle(pool).slice(0, count);
  currentIndex = 0;
  score = 0;
  selectedAnswer = null;
  answered = false;
  mistakes = [];
  $('live-score').textContent = '0';
  resultSection.classList.add('hidden');
  $('review-list').classList.add('hidden');
  heroSection.classList.add('hidden');
  introStrip.classList.add('hidden');
  themeSection.classList.add('hidden');
  quizSection.classList.remove('hidden');
  renderQuestion();
  quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderQuestion() {
  const item = activeQuestions[currentIndex];
  if (!item || typeof item.question !== 'string' || !item.question.trim()) {
    $('question-text').textContent = 'Cette question est momentanément indisponible. Reviens aux thèmes et relance la partie.';
    answerContainer.replaceChildren();
    nextButton.disabled = true;
    return;
  }
  selectedAnswer = null;
  answered = false;
  $('progress-number').textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(activeQuestions.length).padStart(2, '0')}`;
  $('question-category').textContent = item.category;
  $('question-position').textContent = `Question ${currentIndex + 1} sur ${activeQuestions.length}`;
  $('progress-bar').style.width = `${(currentIndex / activeQuestions.length) * 100}%`;
  const questionHeading = $('question-text');
  questionHeading.textContent = item.question;
  questionHeading.hidden = false;
  $('question-hint').textContent = 'Une explication sera affichée après validation.';
  answerContainer.replaceChildren();
  $('feedback').className = 'feedback hidden';
  $('feedback').replaceChildren();
  nextButton.disabled = true;
  nextButton.textContent = 'Valider la réponse';

  item.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement('span');
    text.textContent = answer;
    button.append(letter, text);
    button.addEventListener('click', () => chooseAnswer(index));
    answerContainer.append(button);
  });
}

function chooseAnswer(index) {
  if (answered) return;
  selectedAnswer = index;
  [...answerContainer.children].forEach((button, i) => button.classList.toggle('selected', i === index));
  nextButton.disabled = false;
}

function validateAnswer() {
  if (selectedAnswer === null || answered) return;
  answered = true;
  const item = activeQuestions[currentIndex];
  const isCorrect = selectedAnswer === item.correct;
  if (isCorrect) score++;
  else mistakes.push({ item, selected: item.answers[selectedAnswer] });
  $('live-score').textContent = String(score);

  [...answerContainer.children].forEach((button, index) => {
    button.disabled = true;
    button.classList.remove('selected');
    const letter = button.querySelector('.answer-letter');
    if (index === item.correct) {
      button.classList.add('correct');
      letter.textContent = '✓';
    } else if (index === selectedAnswer) {
      button.classList.add('incorrect');
      letter.textContent = '×';
    }
  });

  const feedback = $('feedback');
  feedback.className = `feedback${isCorrect ? '' : ' wrong'}`;
  const title = document.createElement('strong');
  title.textContent = isCorrect ? 'Bonne réponse.' : `La bonne réponse était : ${item.answers[item.correct]}.`;
  const explanation = document.createElement('span');
  explanation.textContent = item.explanation;
  feedback.replaceChildren(title, explanation);
  $('progress-bar').style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;
  nextButton.disabled = false;
  nextButton.textContent = currentIndex === activeQuestions.length - 1 ? 'Voir mon résultat' : 'Question suivante';
}

function nextQuestion() {
  if (!answered) {
    validateAnswer();
    return;
  }
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
    $('question-text').focus?.();
  } else {
    showResults();
  }
}

function showResults() {
  quizSection.classList.add('hidden');
  resultSection.classList.remove('hidden');
  const total = activeQuestions.length;
  const percent = Math.round((score / total) * 100);
  $('final-score').textContent = `${score}/${total}`;
  $('result-percent').textContent = `${percent} %`;
  $('result-correct').textContent = String(score);
  $('result-wrong').textContent = String(total - score);
  $('result-bar').style.width = `${percent}%`;
  if (percent >= 80) {
    $('result-title').textContent = 'Très bon résultat.';
    $('result-message').textContent = 'Tu maîtrises une bonne partie de ces sujets. Continue à approfondir les thèmes que tu connais moins.';
  } else if (percent >= 50) {
    $('result-title').textContent = 'De bonnes bases.';
    $('result-message').textContent = 'Tu progresses. Relis les explications pour consolider tes connaissances.';
  } else {
    $('result-title').textContent = 'La découverte continue.';
    $('result-message').textContent = 'Reprends les explications une à une. Chaque partie est une occasion d’apprendre.';
  }
  renderMistakes();
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderMistakes() {
  const container = $('review-list');
  container.replaceChildren();
  const title = document.createElement('h3');
  title.textContent = mistakes.length ? 'Questions à revoir' : 'Aucune erreur sur cette partie';
  container.append(title);
  mistakes.forEach(({ item, selected }) => {
    const row = document.createElement('article');
    row.className = 'review-item';
    const question = document.createElement('strong');
    question.textContent = item.question;
    const yourAnswer = document.createElement('p');
    yourAnswer.textContent = `Ta réponse : ${selected}`;
    const rightAnswer = document.createElement('p');
    rightAnswer.className = 'review-correct';
    rightAnswer.textContent = `Réponse correcte : ${item.answers[item.correct]}`;
    const explanation = document.createElement('p');
    explanation.textContent = item.explanation;
    row.append(question, yourAnswer, rightAnswer, explanation);
    container.append(row);
  });
}

function returnToThemes() {
  resultSection.classList.add('hidden');
  quizSection.classList.add('hidden');
  heroSection.classList.remove('hidden');
  introStrip.classList.remove('hidden');
  themeSection.classList.remove('hidden');
  themeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


function setupPhotoSlideshow() {
  // Les photos placées dans assets/ défilent automatiquement toutes les 3 secondes.
  const photos = [
    { file: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_m75cMoPyr4338qTWxYc1PgGX-qPJrZsAD-wz7QrNDg&s=10', caption: 'Photographie sélectionnée · 01' },
    { file: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnA6p4XLb6M0NoEhkUfx59n94DXV-sNvBjdhQPURhncA&s=10', caption: 'Photographie sélectionnée · 02' },
    { file: 'https://img.magnific.com/photos-gratuite/ville-bangkok-nuit_1203-2687.jpg?semt=ais_hybrid&w=740&q=80', caption: 'Ville de Bangkok · vue nocturne' }
  ];  const layers = [...document.querySelectorAll('.photo-layer')];
  const loaded = [];
  let cursor = 0;
  photos.forEach(photo => {
    const image = new Image();
    image.onload = () => {
      loaded.push({ ...photo, image });
      if (loaded.length === 1) showPhoto(0);
      if (loaded.length >= 2 && !photoTimer) {
        photoTimer = window.setInterval(() => {
          if (loaded.length > 1) showPhoto((cursor + 1) % loaded.length);
        }, 3000);
      }
    };
    image.onerror = () => {};
    image.src = photo.file;
  });

  function showPhoto(index) {
    if (!loaded[index]) return;
    const activeLayerIndex = layers.findIndex(layer => layer.classList.contains('active'));
    const nextLayerIndex = activeLayerIndex === 0 ? 1 : 0;
    layers[nextLayerIndex].style.backgroundImage = `url("${loaded[index].file}")`;
    layers[nextLayerIndex].classList.add('active');
    if (activeLayerIndex >= 0) layers[activeLayerIndex].classList.remove('active');
    $('photo-caption').textContent = loaded[index].caption;
    cursor = index;
  }
}

// Événements principaux
categoryButtons.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.category)));
$('question-limit').addEventListener('change', updateSummary);
$('start-button').addEventListener('click', startGame);
nextButton.addEventListener('click', nextQuestion);
$('quit-button').addEventListener('click', returnToThemes);
$('replay-button').addEventListener('click', startGame);
$('back-button').addEventListener('click', returnToThemes);
$('review-button').addEventListener('click', () => $('review-list').classList.toggle('hidden'));
$('menu-toggle').addEventListener('click', () => {
  const nav = document.querySelector('.main-nav');
  const opening = !nav.classList.contains('open');
  nav.classList.toggle('open', opening);
  $('menu-toggle').setAttribute('aria-expanded', String(opening));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('open');
  $('menu-toggle').setAttribute('aria-expanded', 'false');
}));

updateCounts();
setupPhotoSlideshow();
