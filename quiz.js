/* ============================================================
   OVA – Inteligencia Artificial | quiz.js
   Quiz interactivo — 10 preguntas con retroalimentación
   ============================================================ */

const QUESTIONS = [
  {
    text: "¿En qué año se celebró la Conferencia de Dartmouth, considerada el nacimiento oficial de la Inteligencia Artificial como disciplina?",
    options: ["1943", "1950", "1956", "1969"],
    correct: 2,
    explanation: "La Conferencia de Dartmouth se realizó en 1956. Fue organizada por John McCarthy, quien también acuñó el término 'Inteligencia Artificial'."
  },
  {
    text: "¿Cómo se llama la prueba propuesta por Alan Turing en 1950 para evaluar la inteligencia de una máquina?",
    options: ["Test de Shannon", "Test de Turing", "Test de McCarthy", "Test de Von Neumann"],
    correct: 1,
    explanation: "El Test de Turing fue propuesto en el artículo 'Computing Machinery and Intelligence' (1950). Evalúa si una máquina puede exhibir comportamiento inteligente indistinguible del humano."
  },
  {
    text: "¿Cuál de las siguientes opciones describe correctamente la IA Estrecha (ANI)?",
    options: [
      "Una IA que supera la inteligencia humana en todos los aspectos",
      "Una IA capaz de realizar cualquier tarea cognitiva humana",
      "Una IA diseñada para una tarea específica",
      "Una IA con consciencia propia"
    ],
    correct: 2,
    explanation: "La IA Estrecha o ANI (Artificial Narrow Intelligence) está diseñada para tareas específicas. Es el único tipo de IA que existe actualmente. Ejemplos: reconocimiento facial, asistentes virtuales."
  },
  {
    text: "¿Qué evento de 1997 marcó un hito histórico en el desarrollo de la IA?",
    options: [
      "La creación de Internet",
      "Deep Blue de IBM venció al campeón mundial de ajedrez Garry Kasparov",
      "El lanzamiento de los primeros teléfonos inteligentes",
      "La publicación del algoritmo de backpropagation"
    ],
    correct: 1,
    explanation: "En 1997, Deep Blue de IBM derrotó a Garry Kasparov en una serie de partidas oficiales. Fue la primera vez que un sistema computacional venció al campeón mundial de ajedrez en condiciones reglamentarias."
  },
  {
    text: "¿Cuál es la principal diferencia entre Machine Learning y Deep Learning?",
    options: [
      "Machine Learning no usa datos, Deep Learning sí",
      "Deep Learning usa redes neuronales artificiales con múltiples capas, Machine Learning no necesariamente",
      "Machine Learning es más moderno que Deep Learning",
      "No hay diferencia; son términos equivalentes"
    ],
    correct: 1,
    explanation: "Deep Learning es una subcategoría del Machine Learning que utiliza redes neuronales artificiales con múltiples capas para analizar datos complejos. Machine Learning engloba métodos más amplios de aprendizaje automático."
  },
  {
    text: "¿Cuál de los siguientes es un ejemplo de IA Generativa?",
    options: [
      "El filtro antiспам de Gmail",
      "El sistema de recomendación de Amazon",
      "DALL·E, que genera imágenes a partir de texto",
      "El piloto automático de un avión"
    ],
    correct: 2,
    explanation: "DALL·E es un modelo de IA Generativa desarrollado por OpenAI capaz de crear imágenes originales a partir de descripciones en texto. La IA generativa crea contenido nuevo."
  },
  {
    text: "¿Qué concepto describe la situación en que un algoritmo de IA perpetúa y amplifica discriminaciones presentes en los datos de entrenamiento?",
    options: [
      "Overfitting",
      "Sesgo algorítmico",
      "Underfitting",
      "Regularización"
    ],
    correct: 1,
    explanation: "El sesgo algorítmico ocurre cuando los sistemas de IA reproducen patrones de discriminación presentes en los datos con los que fueron entrenados, afectando decisiones en áreas críticas como contratación, crédito o justicia."
  },
  {
    text: "¿Cuál fue la importancia del concurso ImageNet en 2012 para el desarrollo de la IA?",
    options: [
      "Se creó el primer robot autónomo",
      "Se inventó el lenguaje Python",
      "AlexNet demostró la superioridad de las redes neuronales profundas en reconocimiento de imágenes",
      "Se desarrolló el primer modelo de lenguaje GPT"
    ],
    correct: 2,
    explanation: "En 2012, AlexNet ganó el concurso ImageNet con una ventaja sin precedentes, demostrando el poder del deep learning y marcando el inicio de la revolución de las redes neuronales profundas."
  },
  {
    text: "¿Cuál de las siguientes aplicaciones pertenece al área de IA en salud?",
    options: [
      "Trading algorítmico en bolsas de valores",
      "Optimización de rutas de entrega",
      "Diagnóstico de enfermedades a través de imágenes médicas",
      "Moderación de contenido en redes sociales"
    ],
    correct: 2,
    explanation: "El diagnóstico por imagen es una de las aplicaciones más prometedoras de la IA en salud, permitiendo detectar enfermedades como cáncer en etapas tempranas con una precisión comparable o superior a la de los médicos."
  },
  {
    text: "¿Cuál es una de las principales preocupaciones éticas relacionadas con la IA Generativa?",
    options: [
      "Que consuma demasiada memoria RAM",
      "La creación de deepfakes y desinformación masiva",
      "Que no pueda generar imágenes en blanco y negro",
      "Que sea demasiado costosa para las empresas"
    ],
    correct: 1,
    explanation: "Los deepfakes y la generación automática de contenido falso o manipulado representan una grave amenaza para la democracia, la confianza pública y la privacidad individual."
  }
];

// ── Estado ──────────────────────────────────────────────────
let current    = 0;
let score      = 0;
let answered   = false;
let wrongAnswers = [];

// ── DOM refs ─────────────────────────────────────────────────
const qNumber     = document.getElementById('q-number');
const qText       = document.getElementById('q-text');
const optionsList = document.getElementById('options-list');
const qFeedback   = document.getElementById('q-feedback');
const btnNext     = document.getElementById('btn-next');
const qCounter    = document.getElementById('q-counter');
const scoreDisplay= document.getElementById('score-display');
const progressFill= document.getElementById('progress-fill');
const questionBlock = document.getElementById('question-block');
const resultsBlock  = document.getElementById('results-block');
const btnRetry    = document.getElementById('btn-retry');

// ── Render question ──────────────────────────────────────────
function renderQuestion() {
  const q     = QUESTIONS[current];
  const total = QUESTIONS.length;
  answered    = false;

  // Update counters
  qNumber.textContent = String(current + 1).padStart(2, '0');
  qText.textContent   = q.text;
  qCounter.innerHTML  = `Pregunta <strong>${current + 1}</strong> de <strong>${total}</strong>`;
  scoreDisplay.innerHTML = `Correctas: <strong>${score}</strong>`;
  progressFill.style.width = `${(current / total) * 100}%`;

  // Clear previous
  optionsList.innerHTML = '';
  qFeedback.style.display = 'none';
  qFeedback.className = 'q-feedback';
  btnNext.style.display = 'none';

  // Render options
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span> ${opt}`;
    btn.addEventListener('click', () => selectOption(i, btn));
    optionsList.appendChild(btn);
  });
}

// ── Handle answer ─────────────────────────────────────────────
function selectOption(index, clickedBtn) {
  if (answered) return;
  answered = true;

  const q      = QUESTIONS[current];
  const allBtns = optionsList.querySelectorAll('.option-btn');

  // Disable all
  allBtns.forEach(b => b.disabled = true);

  if (index === q.correct) {
    clickedBtn.classList.add('correct');
    score++;
    scoreDisplay.innerHTML = `Correctas: <strong>${score}</strong>`;
    showFeedback(true, q.explanation);
  } else {
    clickedBtn.classList.add('incorrect');
    allBtns[q.correct].classList.add('correct');
    wrongAnswers.push(current + 1);
    showFeedback(false, q.explanation);
  }

  btnNext.style.display = 'inline-block';
  btnNext.textContent   = current < QUESTIONS.length - 1
    ? 'Siguiente pregunta →'
    : 'Ver resultados →';
}

// ── Feedback ─────────────────────────────────────────────────
function showFeedback(correct, explanation) {
  qFeedback.style.display = 'block';
  qFeedback.className = `q-feedback ${correct ? 'feedback-correct' : 'feedback-incorrect'}`;
  qFeedback.innerHTML = `
    <strong>${correct ? '✓ ¡Correcto!' : '✗ Incorrecto'}</strong><br/>
    ${explanation}
  `;
}

// ── Next question ─────────────────────────────────────────────
btnNext.addEventListener('click', () => {
  current++;
  if (current < QUESTIONS.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

// ── Results ───────────────────────────────────────────────────
function showResults() {
  questionBlock.style.display = 'none';
  resultsBlock.style.display  = 'block';

  const total   = QUESTIONS.length;
  const pct     = Math.round((score / total) * 100);

  progressFill.style.width = '100%';
  qCounter.innerHTML = `Pregunta <strong>${total}</strong> de <strong>${total}</strong>`;

  // Icon & message based on score
  let icon, title, message;
  if (pct >= 90) {
    icon    = '🏆';
    title   = '¡Excelente dominio del tema!';
    message = 'Demostraste un conocimiento sobresaliente sobre Inteligencia Artificial. ¡Felicitaciones!';
  } else if (pct >= 70) {
    icon    = '🎓';
    title   = '¡Buen trabajo!';
    message = 'Tienes un sólido entendimiento del tema. Puedes repasar los módulos donde tuviste dificultades.';
  } else if (pct >= 50) {
    icon    = '📖';
    title   = 'Vas por buen camino';
    message = 'Tienes conocimientos básicos, pero te recomendamos repasar el material antes de intentarlo de nuevo.';
  } else {
    icon    = '💡';
    title   = 'Sigue aprendiendo';
    message = 'No te desanimes. Regresa al OVA, repasa los módulos y vuelve a intentarlo. ¡Tú puedes!';
  }

  document.getElementById('results-icon').textContent  = icon;
  document.getElementById('results-title').textContent = title;
  document.getElementById('results-score').textContent = `${score} / ${total} (${pct}%)`;
  document.getElementById('results-message').textContent = message;

  // Breakdown
  const breakdown = document.getElementById('results-breakdown');
  if (wrongAnswers.length > 0) {
    breakdown.innerHTML = `
      <p>Preguntas con respuesta incorrecta:
        <strong>${wrongAnswers.map(n => `Nº ${n}`).join(', ')}</strong>
      </p>
      <p>Te recomendamos repasar esos temas en el OVA.</p>
    `;
  } else {
    breakdown.innerHTML = '<p>¡Respondiste correctamente <strong>todas</strong> las preguntas!</p>';
  }
}

// ── Retry ─────────────────────────────────────────────────────
btnRetry.addEventListener('click', () => {
  current      = 0;
  score        = 0;
  answered     = false;
  wrongAnswers = [];

  resultsBlock.style.display  = 'none';
  questionBlock.style.display = 'block';

  renderQuestion();
});

// ── Init ──────────────────────────────────────────────────────
renderQuestion();
