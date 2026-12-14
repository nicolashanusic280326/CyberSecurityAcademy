const lessons = [
  { id: "01A", stage: 1, title: "Windows Desktop Orientation", file: "01A-Windows-Desktop-Orientation.md" },
  { id: "01B", stage: 1, title: "Files, Folders, and Storage", file: "01B-Files-Folders-and-Storage.md" },
  { id: "01C", stage: 1, title: "Settings, Accounts, and Updates", file: "01C-Settings-Accounts-and-Updates.md" },
  { id: "01D", stage: 1, title: "Task Manager, Startup, and Reliability", file: "01D-Task-Manager-and-Startup.md" },
  { id: "01E", stage: 1, title: "Network and Connectivity Basics", file: "01E-Network-and-Connectivity-Basics.md" },
  { id: "02A", stage: 2, title: "PowerShell Navigation and Discovery", file: "02A-PowerShell-Navigation-and-Discovery.md" },
  { id: "02B", stage: 2, title: "Files and Content in PowerShell", file: "02B-Files-and-Content-in-PowerShell.md" },
  { id: "02C", stage: 2, title: "Processes, Services, and System Information", file: "02C-Processes-Services-and-System-Information.md" },
  { id: "02D", stage: 2, title: "Pipelines and Output", file: "02D-Pipelines-and-Output.md" },
  { id: "02E", stage: 2, title: "Safe Scripts and Functions", file: "02E-Safe-Scripts-and-Functions.md" },
  { id: "03A", stage: 3, title: "Backups and Restore Planning", file: "03A-Backups-and-Restore-Planning.md" },
  { id: "03B", stage: 3, title: "Windows Update and Driver Hygiene", file: "03B-Windows-Update-and-Driver-Hygiene.md" },
  { id: "03C", stage: 3, title: "Recovery Options and Rescue Media", file: "03C-Recovery-Options-and-Rescue-Media.md" },
  { id: "03D", stage: 3, title: "Structured Troubleshooting", file: "03D-Structured-Troubleshooting.md" },
  { id: "04A", stage: 4, title: "Accounts, Authentication, and Least Privilege", file: "04A-Accounts-Authentication-and-Least-Privilege.md" },
  { id: "04B", stage: 4, title: "Defender and Firewall Fundamentals", file: "04B-Defender-and-Firewall-Fundamentals.md" },
  { id: "04C", stage: 4, title: "Permissions, Encryption, and Sharing", file: "04C-Permissions-Encryption-and-Sharing.md" },
  { id: "04D", stage: 4, title: "Privacy and Data Minimization", file: "04D-Privacy-and-Data-Minimization.md" },
  { id: "05A", stage: 5, title: "Scheduled Tasks and Maintenance", file: "05A-Scheduled-Tasks-and-Maintenance.md" },
  { id: "05B", stage: 5, title: "Pop!_OS Host-Side Preparation", file: "05B-PopOS-Host-Side-Preparation.md" },
  { id: "05C", stage: 5, title: "Documentation and Safe Remote Support", file: "05C-Documentation-and-Safe-Remote-Support.md" }
];

const quizzes = [
  { id: "01A", file: "01A-Windows-Desktop-Orientation-Quiz.md" },
  { id: "01B", file: "01B-Files-Folders-and-Storage-Quiz.md" },
  { id: "01C", file: "01C-Settings-Accounts-and-Updates-Quiz.md" },
  { id: "01D", file: "01D-Task-Manager-and-Startup-Quiz.md" },
  { id: "01E", file: "01E-Network-and-Connectivity-Quiz.md" },
  { id: "02A", file: "02A-PowerShell-Navigation-and-Discovery-Quiz.md" },
  { id: "02B", file: "02B-Files-and-Content-Quiz.md" },
  { id: "02C", file: "02C-Processes-Services-and-System-Information-Quiz.md" },
  { id: "02D", file: "02D-Pipelines-and-Output-Quiz.md" },
  { id: "02E", file: "02E-Safe-Scripts-and-Functions-Quiz.md" },
  { id: "03A", file: "03A-Backups-and-Restore-Planning-Quiz.md" },
  { id: "03B", file: "03B-Windows-Update-and-Driver-Hygiene-Quiz.md" },
  { id: "03C", file: "03C-Recovery-Options-and-Rescue-Media-Quiz.md" },
  { id: "03D", file: "03D-Structured-Troubleshooting-Quiz.md" },
  { id: "04A", file: "04A-Accounts-Authentication-and-Least-Privilege-Quiz.md" },
  { id: "04B", file: "04B-Defender-and-Firewall-Fundamentals-Quiz.md" },
  { id: "04C", file: "04C-Permissions-Encryption-and-Sharing-Quiz.md" },
  { id: "04D", file: "04D-Privacy-and-Data-Minimization-Quiz.md" },
  { id: "05A", file: "05A-Scheduled-Tasks-and-Maintenance-Quiz.md" },
  { id: "05B", file: "05B-PopOS-Host-Side-Preparation-Quiz.md" },
  { id: "05C", file: "05C-Documentation-and-Safe-Remote-Support-Quiz.md" }
];

const stages = {
  1: "Stage 1 · Windows foundations",
  2: "Stage 2 · PowerShell fundamentals",
  3: "Stage 3 · Maintenance and recovery",
  4: "Stage 4 · Security and privacy",
  5: "Stage 5 · Automation and host integration"
};

const repoUrl = "https://github.com/nicolashanusic280326/CyberSecurityAcademy";
const repoBase = new URL("../", window.location.href);
const contentEl = document.querySelector("#content");
const navEl = document.querySelector("#nav");
const breadcrumbEl = document.querySelector("#breadcrumb");
const githubLink = document.querySelector("#githubLink");
const progressLabel = document.querySelector("#progressLabel");
const progressFill = document.querySelector("#progressFill");
const menuButton = document.querySelector("#menuButton");
const overlay = document.querySelector("#overlay");
const progressKey = "wpa-progress-v1";

function loadCompleted() {
  try { return new Set(JSON.parse(localStorage.getItem(progressKey) || "[]")); }
  catch { return new Set(); }
}

const completed = loadCompleted();

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character]));
}

function inlineFormat(text) {
  const codeSpans = [];
  let value = escapeHtml(text).replace(/`([^`]+)`/g, (_, code) => {
    const token = `@@CODE${codeSpans.length}@@`;
    codeSpans.push(`<code>${code}</code>`);
    return token;
  });
  value = value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = /^(javascript|data):/i.test(href) ? "#" : href;
    const external = /^https?:/i.test(safeHref) ? ' target="_blank" rel="noreferrer"' : "";
    return `<a href="${safeHref}"${external}>${label}</a>`;
  });
  value = value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  value = value.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  return value.replace(/@@CODE(\d+)@@/g, (_, index) => codeSpans[Number(index)]);
}

function splitTableRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
}

function isTableSeparator(line) {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/.test(cell));
}

function isTableStart(lines, index) {
  return index + 1 < lines.length && lines[index].includes("|") && isTableSeparator(lines[index + 1]);
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const output = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }
    if (line.startsWith("```")) {
      const language = line.slice(3).trim().replace(/[^a-z0-9-]/gi, "");
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) { code.push(lines[index]); index += 1; }
      if (index < lines.length) index += 1;
      const className = language ? ` class="language-${language}"` : "";
      output.push(`<pre><code${className}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      output.push(`<h${level}>${inlineFormat(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }
    if (isTableStart(lines, index)) {
      const headers = splitTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) { rows.push(splitTableRow(lines[index])); index += 1; }
      const head = headers.map(cell => `<th>${inlineFormat(cell)}</th>`).join("");
      const body = rows.map(row => `<tr>${headers.map((_, cellIndex) => `<td>${inlineFormat(row[cellIndex] || "")}</td>`).join("")}</tr>`).join("");
      output.push(`<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`);
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) { quote.push(lines[index].replace(/^>\s?/, "")); index += 1; }
      output.push(`<blockquote>${renderMarkdown(quote.join("\n"))}</blockquote>`);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) { items.push(lines[index].replace(/^[-*]\s+/, "")); index += 1; }
      output.push(`<ul>${items.map(item => `<li>${inlineFormat(item)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) { items.push(lines[index].replace(/^\d+\.\s+/, "")); index += 1; }
      output.push(`<ol>${items.map(item => `<li>${inlineFormat(item)}</li>`).join("")}</ol>`);
      continue;
    }
    if (/^-{3,}$/.test(line.trim())) { output.push("<hr>"); index += 1; continue; }
    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim()) { paragraph.push(lines[index]); index += 1; }
    output.push(`<p>${inlineFormat(paragraph.join(" "))}</p>`);
  }
  return output.join("\n");
}

function splitQuiz(markdown) {
  const marker = /^## Answer Key\s*$/m;
  const match = marker.exec(markdown);
  if (!match) return { questions: markdown, answers: markdown };
  return { questions: markdown.slice(0, match.index).trim(), answers: markdown.slice(match.index).trim() };
}

function saveProgress() {
  localStorage.setItem(progressKey, JSON.stringify([...completed]));
  progressLabel.textContent = `${completed.size} / ${lessons.length}`;
  progressFill.style.width = `${Math.round(completed.size / lessons.length * 100)}%`;
}

function closeNav() { document.body.classList.remove("nav-open"); }

function renderNav(activeRoute = "home") {
  const learnActive = activeRoute === "learn" || activeRoute.startsWith("lesson/");
  const quizActive = activeRoute === "quizzes" || activeRoute.startsWith("quiz/");
  const answerActive = activeRoute === "answers" || activeRoute.startsWith("answer/");
  navEl.innerHTML = `
    <div class="nav-group">
      <div class="nav-label">Study</div>
      <button class="nav-item ${activeRoute === "home" ? "active" : ""}" data-route="home"><span class="icon">⌂</span><span>Home</span></button>
      <button class="nav-item ${learnActive ? "active" : ""}" data-route="learn"><span class="icon">1</span><span>Learn</span></button>
      <button class="nav-item ${quizActive ? "active" : ""}" data-route="quizzes"><span class="icon">2</span><span>Quizzes</span></button>
      <button class="nav-item ${answerActive ? "active" : ""}" data-route="answers"><span class="icon">3</span><span>Quiz Answers</span></button>
    </div>
    <div class="nav-group">
      <div class="nav-label">Resources</div>
      <button class="nav-item ${activeRoute === "roadmap" ? "active" : ""}" data-route="roadmap"><span class="icon">◇</span><span>Roadmap</span></button>
      <button class="nav-item ${activeRoute === "commands" ? "active" : ""}" data-route="commands"><span class="icon">⌘</span><span>Command index</span></button>
    </div>`;
}

function renderHome() {
  breadcrumbEl.textContent = "Home";
  githubLink.href = repoUrl;
  document.title = "Windows Power User Academy";
  contentEl.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Local learning dashboard</p>
      <h1>Choose how you want to study.</h1>
      <p>Work through the lessons, test yourself with the quizzes, then check your answers. Your progress is saved in this browser.</p>
    </section>
    <div class="category-grid">
      <a class="category-card" href="#learn">
        <span class="category-number">Category 1</span>
        <h2>Learn</h2>
        <p>Study all 21 lessons in order, from Windows foundations to safe automation.</p>
        <span>Open lessons →</span>
      </a>
      <a class="category-card" href="#quizzes">
        <span class="category-number">Category 2</span>
        <h2>Quizzes</h2>
        <p>Answer five review questions for each lesson without seeing the answer key.</p>
        <span>Open quizzes →</span>
      </a>
      <a class="category-card" href="#answers">
        <span class="category-number">Category 3</span>
        <h2>Quiz Answers</h2>
        <p>Check your responses against the answer key after finishing each quiz.</p>
        <span>Open answer keys →</span>
      </a>
    </div>`;
}

function renderLearn() {
  breadcrumbEl.textContent = "Learn";
  githubLink.href = `${repoUrl}/tree/main/Lessons`;
  document.title = "Learn · Windows Power User Academy";
  const groups = [1, 2, 3, 4, 5].map(stage => {
    const cards = lessons.filter(lesson => lesson.stage === stage).map(lesson => `
      <a class="card" href="#lesson/${lesson.id}">
        <small>${lesson.id}</small>
        <strong>${escapeHtml(lesson.title)}</strong>
        <span>${completed.has(lesson.id) ? "✓ Completed" : stages[stage]}</span>
      </a>`).join("");
    return `<h2 class="section-title">${stages[stage]}</h2><div class="card-grid">${cards}</div>`;
  }).join("");
  contentEl.innerHTML = `<h1>Learn</h1><p>Start with Lesson 01A and continue through the stages in order. Each lesson includes explanations, safe practice, and review.</p>${groups}`;
}

function renderQuizIndex() {
  breadcrumbEl.textContent = "Quizzes";
  githubLink.href = `${repoUrl}/tree/main/Quizzes`;
  document.title = "Quizzes · Windows Power User Academy";
  const cards = quizzes.map(quiz => {
    const lesson = lessons.find(item => item.id === quiz.id);
    return `<a class="card" href="#quiz/${quiz.id}"><small>${quiz.id}</small><strong>${escapeHtml(lesson.title)}</strong><span>Questions only · 5 questions</span></a>`;
  }).join("");
  contentEl.innerHTML = `<h1>Quizzes</h1><p>Choose a lesson quiz and answer the five questions before opening its answer key.</p><div class="card-grid">${cards}</div>`;
}

function renderAnswerIndex() {
  breadcrumbEl.textContent = "Quiz Answers";
  githubLink.href = `${repoUrl}/tree/main/Quizzes`;
  document.title = "Quiz Answers · Windows Power User Academy";
  const cards = quizzes.map(quiz => {
    const lesson = lessons.find(item => item.id === quiz.id);
    return `<a class="card" href="#answer/${quiz.id}"><small>${quiz.id}</small><strong>${escapeHtml(lesson.title)}</strong><span>Open answer key</span></a>`;
  }).join("");
  contentEl.innerHTML = `<h1>Quiz Answers</h1><p>Use these answer keys after completing the matching quiz. Review any missed concepts in the lesson.</p><div class="card-grid">${cards}</div>`;
}

async function fetchText(path) {
  const response = await fetch(new URL(path, repoBase));
  if (!response.ok) throw new Error(`Could not load ${path} (${response.status}).`);
  return response.text();
}

function setToolbar(title, path) {
  document.title = `${title} · Windows Power User Academy`;
  githubLink.href = `${repoUrl}/blob/main/${path}`;
}

async function renderLesson(id) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return renderNotFound();
  breadcrumbEl.textContent = `Learn / ${lesson.id}`;
  setToolbar(lesson.title, `Lessons/${lesson.file}`);
  contentEl.innerHTML = '<div class="loading">Loading lesson…</div>';
  try {
    const markdown = await fetchText(`Lessons/${lesson.file}`);
    const position = lessons.findIndex(item => item.id === id);
    const previous = lessons[position - 1];
    const next = lessons[position + 1];
    const isDone = completed.has(id);
    contentEl.innerHTML = `
      <div class="doc-toolbar">
        ${previous ? `<a class="button secondary" href="#lesson/${previous.id}">← ${previous.id}</a>` : ""}
        ${next ? `<a class="button secondary" href="#lesson/${next.id}">${next.id} →</a>` : ""}
        <span class="spacer"></span>
        <a class="button" href="#quiz/${lesson.id}">Take quiz</a>
        <a class="button secondary" href="#answer/${lesson.id}">Answer key</a>
        <button class="button ${isDone ? "success" : "secondary"}" id="completeButton">${isDone ? "✓ Completed" : "Mark complete"}</button>
      </div>
      <div class="markdown-body">${renderMarkdown(markdown)}</div>`;
    document.querySelector("#completeButton").addEventListener("click", () => {
      if (completed.has(id)) completed.delete(id); else completed.add(id);
      saveProgress();
      renderNav(`lesson/${id}`);
      renderLesson(id);
    });
  } catch (error) {
    contentEl.innerHTML = `<div class="error">${escapeHtml(error.message)}</div>`;
  }
}

async function renderQuiz(id) {
  const lesson = lessons.find(item => item.id === id);
  const quiz = quizzes.find(item => item.id === id);
  if (!lesson || !quiz) return renderNotFound();
  breadcrumbEl.textContent = `Quizzes / ${id}`;
  setToolbar(`${lesson.title} Quiz`, `Quizzes/${quiz.file}`);
  contentEl.innerHTML = '<div class="loading">Loading quiz…</div>';
  try {
    const { questions } = splitQuiz(await fetchText(`Quizzes/${quiz.file}`));
    contentEl.innerHTML = `
      <div class="doc-toolbar">
        <a class="button secondary" href="#lesson/${id}">← Back to lesson</a>
        <a class="button secondary" href="#quizzes">All quizzes</a>
        <span class="spacer"></span>
        <a class="button" href="#answer/${id}">Check answer key</a>
      </div>
      <div class="markdown-body">${renderMarkdown(questions)}</div>`;
  } catch (error) {
    contentEl.innerHTML = `<div class="error">${escapeHtml(error.message)}</div>`;
  }
}

async function renderAnswer(id) {
  const lesson = lessons.find(item => item.id === id);
  const quiz = quizzes.find(item => item.id === id);
  if (!lesson || !quiz) return renderNotFound();
  breadcrumbEl.textContent = `Quiz Answers / ${id}`;
  setToolbar(`${lesson.title} Answer Key`, `Quizzes/${quiz.file}`);
  contentEl.innerHTML = '<div class="loading">Loading answer key…</div>';
  try {
    const { answers } = splitQuiz(await fetchText(`Quizzes/${quiz.file}`));
    contentEl.innerHTML = `
      <div class="doc-toolbar">
        <a class="button secondary" href="#quiz/${id}">← Back to quiz</a>
        <a class="button secondary" href="#answers">All answer keys</a>
        <a class="button secondary" href="#lesson/${id}">Review lesson</a>
      </div>
      <div class="markdown-body"><h1>Answer Key: ${lesson.id}</h1>${renderMarkdown(answers)}</div>`;
  } catch (error) {
    contentEl.innerHTML = `<div class="error">${escapeHtml(error.message)}</div>`;
  }
}

async function renderDocument(title, path) {
  breadcrumbEl.textContent = title;
  setToolbar(title, path);
  contentEl.innerHTML = '<div class="loading">Loading document…</div>';
  try {
    const markdown = await fetchText(path);
    contentEl.innerHTML = `<div class="markdown-body">${renderMarkdown(markdown)}</div>`;
  } catch (error) {
    contentEl.innerHTML = `<div class="error">${escapeHtml(error.message)}</div>`;
  }
}

function renderNotFound() {
  breadcrumbEl.textContent = "Not found";
  contentEl.innerHTML = '<div class="error">That page was not found. Return to the <a href="#home">course overview</a>.</div>';
}

async function route() {
  const routeName = location.hash.replace(/^#/, "") || "home";
  const [type, id] = routeName.split("/");
  if (type === "home") renderHome();
  else if (type === "learn") renderLearn();
  else if (type === "quizzes") renderQuizIndex();
  else if (type === "answers") renderAnswerIndex();
  else if (type === "lesson") await renderLesson(id);
  else if (type === "quiz") await renderQuiz(id);
  else if (type === "answer") await renderAnswer(id);
  else if (type === "roadmap") await renderDocument("Roadmap", "ROADMAP.md");
  else if (type === "commands") await renderDocument("Command index", "Command-Index/CUMULATIVE-COMMANDS.md");
  else renderNotFound();
  renderNav(routeName);
  closeNav();
  window.scrollTo({ top: 0, behavior: "auto" });
}

navEl.addEventListener("click", event => {
  const item = event.target.closest("[data-route]");
  if (!item) return;
  location.hash = item.dataset.route;
});
menuButton.addEventListener("click", () => document.body.classList.toggle("nav-open"));
overlay.addEventListener("click", closeNav);
window.addEventListener("hashchange", route);

saveProgress();
route();
