const cases = {
  gravity: {
    game: "Hollow Knight",
    title: "One ascent, three gravity settings",
    task: "GPT-6 Astra attempts the same climb at original, increased, and reduced gravity.",
    note: "Excerpts begin at different points in their source runs.",
    clips: [
      ["gravity-normal", "Original gravity · 1.0g", "An upper corridor comes into view."],
      ["gravity-heavy", "Increased gravity · 1.5g", "The agent reaches the upper-right platform."],
      ["gravity-light", "Reduced gravity · 0.2g", "The agent reaches a high platform. Later in the run it returns to ground level."]
    ]
  },
  isaac: {
    game: "The Binding of Isaac: Rebirth",
    title: "Three constraints in one task",
    task: "Use a bomb, collect every item in the left room, and lose no health.",
    note: "Each clip shows one part of the full task trajectory.",
    clips: [
      ["isaac-gpt", "GPT-6 Astra", "The left-side obstacle area is cleared."],
      ["isaac-claude", "Claude Opus 5.5", "Claude places a bomb and later reaches the death screen."]
    ]
  },
  tekken: {
    game: "TEKKEN 8",
    title: "Half a health bar before time runs out",
    task: "Remove half of the opponent’s health at 0.5× game speed.",
    note: "Each excerpt uses its own source clock.",
    clips: [
      ["tekken-gpt", "GPT-6 Astra", "The opponent drops below half health."],
      ["tekken-claude", "Claude Opus 5.5", "Time expires before the damage target is reached."],
      ["tekken-deepseek", "DeepSeek V4.1 Flash", "The opponent wins the round without taking damage."]
    ]
  }
};

const tabs = [...document.querySelectorAll("[role=tab]")];
const panel = document.querySelector("#case-panel");
const clips = document.querySelector("#clips");
const compare = document.querySelector("#compare");
const heroVideo = document.querySelector(".hero video");

function updateCompare() {
  const playing = [...clips.querySelectorAll("video")].some(video => !video.paused && !video.ended);
  compare.textContent = playing ? "Pause all" : "Play all";
}

function selectTab(tab) {
  const active = cases[tab.id.slice(4)];
  for (const item of tabs) {
    item.setAttribute("aria-selected", String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", tab.id);
  panel.querySelector(".game").textContent = active.game;
  panel.querySelector("h3").textContent = active.title;
  document.querySelector("#case-task").textContent = active.task;
  document.querySelector("#clip-note").textContent = active.note;
  for (const video of clips.querySelectorAll("video")) video.pause();
  clips.replaceChildren(...active.clips.map(([name, label, description]) => {
    const figure = document.createElement("figure");
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.poster = `assets/${name}.jpg`;
    video.src = `assets/${name}.mp4`;
    video.setAttribute("aria-label", `${active.game} gameplay, ${label}`);
    video.addEventListener("play", () => {
      heroVideo.pause();
      updateCompare();
    });
    for (const event of ["pause", "ended"]) video.addEventListener(event, updateCompare);
    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = label;
    const note = document.createElement("span");
    note.textContent = description;
    caption.append(title, note);
    figure.append(video, caption);
    return figure;
  }));
  updateCompare();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    const directions = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(event.key in directions)) return;
    event.preventDefault();
    const next = tabs[directions[event.key]];
    next.focus();
    selectTab(next);
  });
});

compare.addEventListener("click", async () => {
  const videos = [...clips.querySelectorAll("video")];
  if (videos.some(video => !video.paused && !video.ended)) {
    videos.forEach(video => video.pause());
  } else {
    await Promise.allSettled(videos.map(video => video.play()));
  }
  updateCompare();
});

heroVideo.addEventListener("play", () => clips.querySelectorAll("video").forEach(video => video.pause()));
selectTab(tabs[0]);

const libraryVideo = document.querySelector("#library-video");
const gameList = document.querySelector("#game-list");
const taskList = document.querySelector("#task-list");
const runPicker = document.querySelector("#run-picker");
const libraryMedia = document.querySelector("#library-media");

function selectRun(run) {
  libraryVideo.pause();
  libraryVideo.src = run.clip;
  libraryVideo.poster = run.poster;
  libraryVideo.setAttribute("aria-label", `Gameplay excerpt, ${run.model}`);
  document.querySelector("#library-clip-note").textContent = `Excerpt begins at ${run.start} s in the original recording.`;
  for (const button of runPicker.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.textContent === run.model));
  }
}

function taskHash(game, task) {
  return `#demo-${game.id}-${task.number}`;
}

function selectTask(game, task) {
  gameList.replaceChildren(...taskLibrary.map(item => {
    const link = document.createElement("a");
    link.href = taskHash(item, item.tasks[0]);
    link.setAttribute("aria-current", String(item === game));
    const gameName = document.createElement("span");
    gameName.textContent = item.name;
    const count = document.createElement("span");
    count.setAttribute("aria-hidden", "true");
    count.textContent = item.tasks.length;
    link.append(gameName, count);
    return link;
  }));

  taskList.replaceChildren(...game.tasks.map(item => {
    const link = document.createElement("a");
    link.href = taskHash(game, item);
    link.textContent = `Task ${item.number}`;
    link.setAttribute("aria-current", String(item === task));
    return link;
  }));
  document.querySelector("#library-title").textContent = task.title;
  document.querySelector("#library-goal").textContent = task.goal;

  const available = task.runs.filter(run => run.clip);
  libraryVideo.pause();
  libraryMedia.hidden = available.length === 0;
  runPicker.replaceChildren(...available.map(run => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = run.model;
    button.addEventListener("click", () => selectRun(run));
    return button;
  }));
  if (available.length) {
    selectRun(available[0]);
  } else {
    libraryVideo.removeAttribute("src");
    libraryVideo.removeAttribute("poster");
    libraryVideo.load();
  }

  const coverage = document.querySelector("#library-coverage");
  if (!available.length) {
    coverage.textContent = "Gameplay recordings for this task are pending.";
  } else if (available.length < task.runs.length) {
    coverage.textContent = `${available.length} of ${task.runs.length} recorded model runs have excerpts available here.`;
  } else {
    coverage.textContent = "";
  }
}

function openTaskFromHash() {
  const match = /^#demo-(.+)-(\d+)$/.exec(location.hash);
  if (!match) return false;
  const game = taskLibrary.find(item => item.id === match[1]);
  const task = game?.tasks.find(item => item.number === Number(match[2]));
  if (!task) return false;
  selectTask(game, task);
  return true;
}

for (const nav of [gameList, taskList]) {
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, "", link.hash);
    openTaskFromHash();
    [...nav.querySelectorAll("a")].find(item => item.getAttribute("aria-current") === "true")?.focus({preventScroll:true});
  });
}
window.addEventListener("hashchange", openTaskFromHash);
if (openTaskFromHash()) {
  document.querySelector("#task-library").scrollIntoView();
} else {
  selectTask(taskLibrary[0], taskLibrary[0].tasks[0]);
}
libraryVideo.addEventListener("play", () => {
  heroVideo.pause();
  clips.querySelectorAll("video").forEach(video => video.pause());
});
heroVideo.addEventListener("play", () => libraryVideo.pause());
clips.addEventListener("play", () => libraryVideo.pause(), true);
