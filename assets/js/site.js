"use strict";
// Every project and article remains an ordinary HTML link. Enhancements stay local.
document.documentElement.classList.add("js");
const content = window.PORTFOLIO_CONTENT || { projects: [] };
const base = document.body.dataset.base || "";
const localHref = path => /^https:\/\//.test(path) ? path : base + path;

const openDialog = dialog => {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  document.body.classList.add("dialog-open");
};
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector("[data-close-dialog]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) document.body.classList.remove("dialog-open");
  });
}

// A quick project overview, with a direct path to the source or full case study.
const peekDialog = document.querySelector("#project-peek");
if (peekDialog) {
  for (const button of document.querySelectorAll("[data-project]")) {
    button.addEventListener("click", () => {
      const project = content.projects.find(project => project.id === button.dataset.project);
      if (!project) return;
      peekDialog.querySelector("#peek-category").textContent = project.category;
      peekDialog.querySelector("#peek-title").textContent = project.title;
      peekDialog.querySelector("#peek-description").textContent = project.description;
      const highlights = peekDialog.querySelector("#peek-highlights");
      highlights.replaceChildren();
      for (const text of project.highlights) {
        const li = document.createElement("li");
        li.textContent = text;
        highlights.append(li);
      }
      peekDialog.querySelector("#peek-scope").textContent = project.scope;
      const link = peekDialog.querySelector("#peek-link");
      link.href = localHref(project.url);
      link.textContent = project.link;
      openDialog(peekDialog);
    });
  }
}

// The portrait's reverse carries a few profile notes. The flip is optional.
const flipButton = document.querySelector("[data-flip-profile]");
const portrait = document.querySelector("#portrait-card");
if (flipButton && portrait) {
  const buttonText = document.createTextNode(" Turn the card");
  flipButton.replaceChildren(flipButton.querySelector("svg"), buttonText);
  flipButton.addEventListener("click", () => {
    const flipped = portrait.classList.toggle("is-flipped");
    flipButton.setAttribute("aria-pressed", String(flipped));
    portrait.querySelector(".portrait-front").setAttribute("aria-hidden", String(flipped));
    portrait.querySelector(".portrait-back").setAttribute("aria-hidden", String(!flipped));
    buttonText.textContent = flipped ? " Back to the photo" : " Turn the card";
  });
}

// The authorization playground is a deterministic model using fictional data.
// It performs no HTTP request and does not inspect any visitor or external system.
const lab = document.querySelector("[data-lab]");
if (lab) {
  const ownerCheck = document.querySelector("#owner-check");
  const choices = [...document.querySelectorAll("[data-lab-note]")];
  const response = document.querySelector("#lab-response");
  const status = response.querySelector("[data-response-status]");
  const title = response.querySelector("[data-response-title]");
  const detail = response.querySelector("[data-response-detail]");
  const policy = document.querySelector("[data-policy-line]");
  const lesson = document.querySelector("[data-lab-lesson]");
  let note = "leo";
  response.setAttribute("aria-atomic", "true");
  const ready = () => {
    response.dataset.outcome = "ready";
    status.textContent = "Ready when you are";
    title.textContent = "What will the API return?";
    detail.textContent = "Send a request to follow the trust decision.";
    policy.textContent = ownerCheck.checked ? "require_owner(user, note)" : "owner check is missing";
    lab.classList.toggle("guard-enabled", ownerCheck.checked);
    choices.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.labNote === note)));
  };
  choices.forEach(button => button.addEventListener("click", () => { note = button.dataset.labNote; ready(); }));
  ownerCheck.addEventListener("change", () => {
    ready();
    lesson.textContent = ownerCheck.checked ? "The owner check is enabled. Retest both your own note and someone else’s." : "The owner check is missing. Try requesting Leo’s note as Maya.";
  });
  document.querySelector("[data-send-request]").addEventListener("click", () => {
    lab.classList.remove("is-running");
    requestAnimationFrame(() => lab.classList.add("is-running"));
    if (note === "leo" && ownerCheck.checked) {
      response.dataset.outcome = "denied";
      status.textContent = "403 Forbidden";
      title.textContent = "The owner boundary holds.";
      detail.textContent = "Maya is signed in, but Leo owns this note. The server rejects the request.";
      lesson.textContent = "A valid session is the beginning. The server must also enforce the object-level access policy.";
    } else if (note === "leo") {
      response.dataset.outcome = "exposed";
      status.textContent = "200 OK · missing authorization";
      title.textContent = "Someone else’s note got through.";
      detail.textContent = "Leo’s fictional private note is returned to Maya. Authentication alone did not protect it.";
      lesson.textContent = "Found the missing check? Enable Owner check, then send the same request again.";
    } else {
      response.dataset.outcome = "allowed";
      status.textContent = "200 OK · own resource";
      title.textContent = "Maya can read her own note.";
      detail.textContent = "The requested note belongs to the signed-in user. This is the expected access path.";
      lesson.textContent = "A useful retest checks both sides: allowed users still succeed, and other users are denied.";
    }
  });
  document.querySelector("[data-reset-lab]").addEventListener("click", () => {
    note = "leo";
    ownerCheck.checked = false;
    ready();
    lesson.textContent = "Try it: can Maya read Leo’s private note with just a valid login?";
  });
  ready();
}

// Topic buttons filter the writing archive; all cards exist in HTML.
if (document.querySelector("[data-note-filter]")) {
  const items = [...document.querySelectorAll("[data-note-item]")];
  const filters = [...document.querySelectorAll("[data-note-filter]")];
  let topic = "All";
  const filterNotes = () => {
    let matches = 0;
    for (const item of items) {
      item.hidden = topic !== "All" && item.dataset.category !== topic;
      if (!item.hidden) matches++;
    }
    filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.noteFilter === topic)));
    document.querySelector("[data-notes-count]").textContent = `${matches} ${matches === 1 ? "note" : "notes"}${topic !== "All" ? " in this topic" : " in the notebook"}`;
    document.querySelector("[data-notes-empty]").hidden = matches !== 0;
  };
  filters.forEach(button => button.addEventListener("click", () => { topic = button.dataset.noteFilter; filterNotes(); }));
  filterNotes();
}

for (const button of document.querySelectorAll("[data-copy-email]")) {
  button.addEventListener("click", async () => {
    const status = button.parentElement.querySelector("[data-copy-status]");
    if (!status) return;
    status.textContent = "Copying…";
    try {
      await navigator.clipboard.writeText("raghava.gtd@gmail.com");
      status.textContent = "Email address copied.";
    } catch {
      status.textContent = "Select and copy the address shown above.";
    }
  });
}
const menu = document.querySelector(".mobile-menu");
if (menu) {
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("click", event => { if (menu.open && !menu.contains(event.target)) menu.open = false; });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
}
