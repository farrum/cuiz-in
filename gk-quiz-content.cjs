// Pre-built landing pages (/gk-quiz, /gk-questions, /cricket-quiz, /bollywood-quiz).
// Content is hand-checked and lives in src/data/landingQuestions.json, shared with the
// React pages so crawlers and visitors see the same questions and answers.
const LANDING = require('./src/data/landingQuestions.json');

const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function groupQuestions(page) {
  if (!page.grouped) return [{ title: page.listHeading, questions: page.questions }];
  const groups = [];
  for (const q of page.questions) {
    let g = groups.find(x => x.topic === q.t);
    if (!g) { g = { topic: q.t, title: q.t + (page.groupSuffix || ''), questions: [] }; groups.push(g); }
    g.questions.push(q);
  }
  return groups;
}

function buildLandingBody(slug) {
  const page = LANDING[slug];
  let n = 0;
  const sections = groupQuestions(page).map(g => `
      <${page.grouped ? 'h3' : 'h2'}>${esc(g.title)}</${page.grouped ? 'h3' : 'h2'}>
      <ol${page.grouped ? ` start="${n + 1}"` : ''}>${g.questions.map(q => { n++; return `
        <li>
          <p><strong>${n}. ${esc(q.q)}</strong></p>
          <p><strong>Answer:</strong> ${esc(q.a)}</p>
          <p><em>Explanation:</em> ${esc(q.e)}${page.grouped ? '' : ` <small>(${esc(q.t)})</small>`}</p>
        </li>`; }).join('')}
      </ol>`).join('');
  const links = page.links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('');
  const faq = page.faq.map(f => `
      <h3>${esc(f.q)}</h3>
      <p>${esc(f.a)}</p>`).join('');
  return `
      <h1>${esc(page.h1)}</h1>
      <p>${esc(page.intro)}</p>
      <p><a href="${page.cta.href}"><strong>${esc(page.cta.label)} &rarr;</strong></a></p>
      ${page.grouped ? `<h2>${esc(page.listHeading)}</h2>` : ''}${sections}
      <h2>More quizzes and questions</h2>
      <ul>${links}</ul>
      <h2>Frequently Asked Questions</h2>${faq}
    `;
}

function buildLandingJsonLd(slug) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": LANDING[slug].faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
}

function landingPage(slug) {
  const page = LANDING[slug];
  return { title: page.title, description: page.description, bodyHtml: buildLandingBody(slug), jsonLd: buildLandingJsonLd(slug) };
}

module.exports = { LANDING, buildLandingBody, buildLandingJsonLd, landingPage };
