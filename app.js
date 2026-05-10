const rawData = {"flashcards":[{"id":"fc001","question":"What does HTML stand for?","answer":"HyperText Markup Language","category":"Web Development","knownCount":0},{"id":"fc002","question":"What is the difference between 'let' and 'const' in JavaScript?","answer":"'let' allows you to reassign the variable, while 'const' creates a constant reference that cannot be reassigned. Both are block-scoped.","category":"JavaScript","knownCount":2},{"id":"fc003","question":"What does CSS stand for?","answer":"Cascading Style Sheets","category":"Web Development","knownCount":0},{"id":"fc004","question":"What is the capital of France?","answer":"Paris","category":"Geography","knownCount":5},{"id":"fc005","question":"What is a closure in JavaScript?","answer":"A closure is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned.","category":"JavaScript","knownCount":1},{"id":"fc006","question":"What does DOM stand for?","answer":"Document Object Model","category":"Web Development","knownCount":3},{"id":"fc007","question":"What is the Pythagorean theorem?","answer":"In a right triangle, a^2 + b^2 = c^2, where c is the hypotenuse","category":"Mathematics","knownCount":5},{"id":"fc008","question":"What is the difference between '==' and '===' in JavaScript?","answer":"'==' checks for value equality with type coercion, while '===' checks for both value and type equality (strict equality).","category":"JavaScript","knownCount":4},{"id":"fc009","question":"What is Flexbox used for in CSS?","answer":"Flexbox is a CSS layout model that helps distribute space and align items in a container, making it easier to create responsive layouts.","category":"CSS","knownCount":0},{"id":"fc010","question":"Who wrote 'Romeo and Juliet'?","answer":"William Shakespeare","category":"Literature","knownCount":5},{"id":"fc011","question":"What is the purpose of the 'async' keyword in JavaScript?","answer":"The 'async' keyword declares an asynchronous function that returns a Promise and allows the use of 'await' inside it.","category":"JavaScript","knownCount":2},{"id":"fc012","question":"What are semantic HTML elements?","answer":"HTML elements that clearly describe their meaning to both the browser and the developer, like <header>, <nav>, <article>, <footer>, etc.","category":"HTML","knownCount":1},{"id":"fc013","question":"What is the speed of light?","answer":"Approximately 299,792,458 meters per second (or about 186,282 miles per second)","category":"Science","knownCount":0},{"id":"fc014","question":"What is event bubbling in JavaScript?","answer":"Event bubbling is when an event triggered on a child element propagates up through its parent elements in the DOM tree.","category":"JavaScript","knownCount":3},{"id":"fc015","question":"What is the box model in CSS?","answer":"The CSS box model describes the rectangular boxes generated for elements, consisting of content, padding, border, and margin.","category":"CSS","knownCount":4},{"id":"fc016","question":"What year did World War II end?","answer":"1945","category":"History","knownCount":5},{"id":"fc017","question":"What is the difference between null and undefined in JavaScript?","answer":"'undefined' means a variable has been declared but not assigned a value. 'null' is an intentional assignment representing no value or empty object.","category":"JavaScript","knownCount":2},{"id":"fc018","question":"What is CSS Grid?","answer":"CSS Grid is a two-dimensional layout system that allows you to create complex responsive layouts using rows and columns.","category":"CSS","knownCount":1},{"id":"fc019","question":"What is the largest planet in our solar system?","answer":"Jupiter","category":"Science","knownCount":5},{"id":"fc020","question":"What is hoisting in JavaScript?","answer":"Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before code execution.","category":"JavaScript","knownCount":0},{"id":"fc021","question":"What does the 'viewport' meta tag do?","answer":"It controls how a webpage is displayed on mobile devices by setting the viewport width and initial scale for responsive design.","category":"HTML","knownCount":3},{"id":"fc022","question":"What is the capital of Japan?","answer":"Tokyo","category":"Geography","knownCount":5},{"id":"fc023","question":"What is the 'this' keyword in JavaScript?","answer":"'this' refers to the object that is executing the current function. Its value depends on how the function is called.","category":"JavaScript","knownCount":2},{"id":"fc024","question":"What is specificity in CSS?","answer":"Specificity determines which CSS rule is applied when multiple rules target the same element. It's calculated based on selector types (inline, IDs, classes, elements).","category":"CSS","knownCount":1},{"id":"fc025","question":"How many continents are there?","answer":"Seven: Africa, Antarctica, Asia, Europe, North America, Australia (Oceania), and South America","category":"Geography","knownCount":5},{"id":"fc026","question":"What is the difference between a for loop and forEach in JavaScript?","answer":"A for loop can be broken or continued with keywords, while forEach cannot. For loops can iterate over any iterable, forEach is only for arrays.","category":"JavaScript","knownCount":0},{"id":"fc027","question":"What is localStorage in the browser?","answer":"localStorage is a web storage API that allows you to store key-value pairs in the browser with no expiration date, persisting even after the browser is closed.","category":"Web Development","knownCount":4},{"id":"fc028","question":"What is the chemical formula for water?","answer":"H2O (two hydrogen atoms and one oxygen atom)","category":"Science","knownCount":5},{"id":"fc029","question":"What is a Promise in JavaScript?","answer":"A Promise is an object representing the eventual completion or failure of an asynchronous operation, with three states: pending, fulfilled, or rejected.","category":"JavaScript","knownCount":3},{"id":"fc030","question":"What is the purpose of the 'alt' attribute in an <img> tag?","answer":"The 'alt' attribute provides alternative text for an image if it cannot be displayed, and is essential for accessibility and SEO.","category":"HTML","knownCount":2},{"id":"fc031","question":"Who painted the Mona Lisa?","answer":"Leonardo da Vinci","category":"Art","knownCount":5},{"id":"fc032","question":"What is the spread operator in JavaScript?","answer":"The spread operator (...) expands an iterable (like an array) into individual elements, useful for copying arrays or passing multiple arguments.","category":"JavaScript","knownCount":1},{"id":"fc033","question":"What is the z-index property in CSS?","answer":"The z-index property controls the stacking order of positioned elements, with higher values appearing in front of lower values.","category":"CSS","knownCount":0},{"id":"fc034","question":"What is destructuring in JavaScript?","answer":"Destructuring is a syntax that allows you to unpack values from arrays or properties from objects into distinct variables in a concise way.","category":"JavaScript","knownCount":2},{"id":"fc035","question":"What does HTTP stand for?","answer":"HyperText Transfer Protocol","category":"Web Development","knownCount":4},{"id":"fc036","question":"What is the difference between margin and padding in CSS?","answer":"Margin is the space outside an element's border, while padding is the space inside an element's border, between the border and content.","category":"CSS","knownCount":5},{"id":"fc037","question":"What is an API?","answer":"Application Programming Interface - a set of rules and protocols that allows different software applications to communicate with each other.","category":"Programming Concepts","knownCount":3},{"id":"fc038","question":"What is the capital of Australia?","answer":"Canberra","category":"Geography","knownCount":0},{"id":"fc039","question":"What is a callback function in JavaScript?","answer":"A callback function is a function passed as an argument to another function, to be executed after the first function completes.","category":"JavaScript","knownCount":4},{"id":"fc040","question":"What is responsive web design?","answer":"An approach to web design that makes web pages render well on various devices and screen sizes using flexible layouts, images, and CSS media queries.","category":"Web Development","knownCount":5}]};
let cards = rawData.flashcards.map(c => ({ ...c }));
let filteredCards = [...cards];
let currentIndex = 0;
let isFlipped = false;
let activeTab = 'study';
let studyHideMastered = false;
let allHideMastered = false;
let studyCategory = 'all';
let allCategory = 'all';
const MAX_KNOWN = 5;
function getCategories() {
  const cats = [...new Set(cards.map(c => c.category))].sort();
  return cats;
}
function populateCategorySelects() {
  const cats = getCategories();
  [document.getElementById('categoryFilter'), document.getElementById('allCategoryFilter')].forEach(sel => {
    const current = sel.value;
    sel.innerHTML = '<option value="all">All Categories</option>';
    cats.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      sel.appendChild(opt);
    });
    sel.value = current || 'all';
  });
}
function applyStudyFilter() {
  filteredCards = cards.filter(c => {
    const catMatch = studyCategory === 'all' || c.category === studyCategory;
    const masteredMatch = !studyHideMastered || c.knownCount < MAX_KNOWN;
    return catMatch && masteredMatch;
  });
  currentIndex = 0;
  renderStudyCard();
}
function renderStudyCard() {
  const card = filteredCards[currentIndex];
  if (!card) {
    document.getElementById('cardQuestion').textContent = 'No cards match your filters.';
    document.getElementById('cardAnswer').textContent = '';
    document.getElementById('cardCategory').textContent = '';
    document.getElementById('cardCategoryBack').textContent = '';
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('progressFillBack').style.width = '0%';
    document.getElementById('progressText').textContent = '0/5';
    document.getElementById('progressTextBack').textContent = '0/5';
    document.getElementById('cardCounter').textContent = 'Card 0 of 0';
    return;
  }
  if (isFlipped) flipCard();
  document.getElementById('cardQuestion').textContent = card.question;
  document.getElementById('cardAnswer').textContent = card.answer;
  document.getElementById('cardCategory').textContent = card.category;
  document.getElementById('cardCategoryBack').textContent = card.category;
  const pct = (card.knownCount / MAX_KNOWN) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressFillBack').style.width = pct + '%';
  document.getElementById('progressText').textContent = card.knownCount + '/' + MAX_KNOWN;
  document.getElementById('progressTextBack').textContent = card.knownCount + '/' + MAX_KNOWN;
  document.getElementById('cardCounter').textContent = 'Card ' + (currentIndex + 1) + ' of ' + filteredCards.length;
  updateStats();
}
function flipCard() {
  isFlipped = !isFlipped;
  const inner = document.getElementById('cardInner');
  if (isFlipped) {
    inner.classList.add('flipped');
  } else {
    inner.classList.remove('flipped');
  }
}
function updateStats() {
  const total = cards.length;
  const mastered = cards.filter(c => c.knownCount >= MAX_KNOWN).length;
  const inProgress = cards.filter(c => c.knownCount > 0 && c.knownCount < MAX_KNOWN).length;
  const notStarted = cards.filter(c => c.knownCount === 0).length;
  document.getElementById('statTotal').textContent = total;
  document.getElementById('statMastered').textContent = mastered;
  document.getElementById('statInProgress').textContent = inProgress;
  document.getElementById('statNotStarted').textContent = notStarted;
}
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function renderAllCards() {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';
  const visible = cards.filter(c => {
    const catMatch = allCategory === 'all' || c.category === allCategory;
    const masteredMatch = !allHideMastered || c.knownCount < MAX_KNOWN;
    return catMatch && masteredMatch;
  });
  visible.forEach(card => {
    const pct = (card.knownCount / MAX_KNOWN) * 100;
    const isMastered = card.knownCount >= MAX_KNOWN;
    const el = document.createElement('div');
    el.className = 'grid-card';
    el.innerHTML = `
      <div class="grid-card-header">
        <span class="grid-cat-badge">${card.category}</span>
        ${isMastered ? '<span class="grid-mastered-badge">Mastered</span>' : ''}
      </div>
      <p class="grid-question">${card.question}</p>
      <p class="grid-answer">${card.answer}</p>
      <div class="grid-progress">
        <div class="grid-progress-track">
          <div class="grid-progress-fill" style="width:${pct}%"></div>
        </div>
        <span class="grid-progress-text">${card.knownCount}/${MAX_KNOWN}</span>
      </div>
    `;
    grid.appendChild(el);
  });
}
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('studyPanel').classList.toggle('hidden', tab !== 'study');
  document.getElementById('allcardsPanel').classList.toggle('hidden', tab !== 'allcards');
  if (tab === 'allcards') renderAllCards();
}
document.getElementById('flashcard').addEventListener('click', flipCard);
document.getElementById('nextBtn').addEventListener('click', () => {
  if (currentIndex < filteredCards.length - 1) {
    currentIndex++;
    isFlipped = false;
    document.getElementById('cardInner').classList.remove('flipped');
    renderStudyCard();
  }
});
document.getElementById('prevBtn').addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    isFlipped = false;
    document.getElementById('cardInner').classList.remove('flipped');
    renderStudyCard();
  }
});
document.getElementById('iKnowBtn').addEventListener('click', () => {
  const card = filteredCards[currentIndex];
  if (!card) return;
  const original = cards.find(c => c.id === card.id);
  if (original && original.knownCount < MAX_KNOWN) {
    original.knownCount++;
    card.knownCount = original.knownCount;
  }
  renderStudyCard();
  if (studyHideMastered && card.knownCount >= MAX_KNOWN) {
    filteredCards.splice(currentIndex, 1);
    if (currentIndex >= filteredCards.length) currentIndex = Math.max(0, filteredCards.length - 1);
    isFlipped = false;
    document.getElementById('cardInner').classList.remove('flipped');
    renderStudyCard();
  }
});
document.getElementById('resetBtn').addEventListener('click', () => {
  cards.forEach(c => c.knownCount = 0);
  applyStudyFilter();
  updateStats();
});
document.getElementById('shuffleBtn').addEventListener('click', () => {
  shuffleArray(filteredCards);
  currentIndex = 0;
  isFlipped = false;
  document.getElementById('cardInner').classList.remove('flipped');
  renderStudyCard();
});
document.getElementById('allShuffleBtn').addEventListener('click', () => {
  shuffleArray(cards);
  renderAllCards();
});
document.getElementById('categoryFilter').addEventListener('change', function() {
  studyCategory = this.value;
  applyStudyFilter();
});
document.getElementById('hideMastered').addEventListener('change', function() {
  studyHideMastered = this.checked;
  applyStudyFilter();
});
document.getElementById('allCategoryFilter').addEventListener('change', function() {
  allCategory = this.value;
  renderAllCards();
});
document.getElementById('allHideMastered').addEventListener('change', function() {
  allHideMastered = this.checked;
  renderAllCards();
});
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.getElementById('createCardBtn').addEventListener('click', () => {
  const q = document.getElementById('newQuestion').value.trim();
  const a = document.getElementById('newAnswer').value.trim();
  const cat = document.getElementById('newCategory').value.trim();
  if (!q || !a || !cat) return;
  const newCard = {
    id: 'fc' + (Date.now()),
    question: q,
    answer: a,
    category: cat,
    knownCount: 0
  };
  cards.push(newCard);
  document.getElementById('newQuestion').value = '';
  document.getElementById('newAnswer').value = '';
  document.getElementById('newCategory').value = '';
  populateCategorySelects();
  renderAllCards();
  updateStats();
});
populateCategorySelects();
applyStudyFilter();
updateStats();