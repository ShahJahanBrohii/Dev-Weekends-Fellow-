const STORAGE_KEY = "quicknotes_items_v1";

const form = document.getElementById("note-form");
const formTitle = document.getElementById("form-title");
const noteIdField = document.getElementById("note-id");
const titleField = document.getElementById("title");
const categoryField = document.getElementById("category");
const contentField = document.getElementById("content");
const favoriteField = document.getElementById("favorite");
const cancelEditBtn = document.getElementById("cancel-edit");

const notesList = document.getElementById("notes-list");
const emptyState = document.getElementById("empty-state");
const summary = document.getElementById("summary");
const searchField = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const sortBy = document.getElementById("sort-by");

let notes = loadNotes();

render();

form.addEventListener("submit", handleSubmit);
cancelEditBtn.addEventListener("click", resetForm);
searchField.addEventListener("input", render);
categoryFilter.addEventListener("change", render);
sortBy.addEventListener("change", render);

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse notes from storage", error);
    return [];
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function handleSubmit(event) {
  event.preventDefault();

  const id = noteIdField.value;
  const title = titleField.value.trim();
  const category = categoryField.value.trim();
  const content = contentField.value.trim();
  const favorite = favoriteField.checked;

  if (!title) {
    titleField.focus();
    return;
  }

  if (id) {
    notes = notes.map((note) =>
      note.id === id
        ? {
            ...note,
            title,
            category,
            content,
            favorite,
            updatedAt: new Date().toISOString()
          }
        : note
    );
  } else {
    notes.unshift({
      id: crypto.randomUUID(),
      title,
      category,
      content,
      favorite,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  saveNotes();
  resetForm();
  render();
}

function startEdit(id) {
  const note = notes.find((item) => item.id === id);
  if (!note) return;

  noteIdField.value = note.id;
  titleField.value = note.title;
  categoryField.value = note.category;
  contentField.value = note.content;
  favoriteField.checked = !!note.favorite;

  formTitle.textContent = "Edit Note";
  cancelEditBtn.hidden = false;
  titleField.focus();
}

function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
  saveNotes();
  if (noteIdField.value === id) resetForm();
  render();
}

function toggleFavorite(id) {
  notes = notes.map((note) =>
    note.id === id
      ? {
          ...note,
          favorite: !note.favorite,
          updatedAt: new Date().toISOString()
        }
      : note
  );
  saveNotes();
  render();
}

function resetForm() {
  form.reset();
  noteIdField.value = "";
  formTitle.textContent = "Add Note";
  cancelEditBtn.hidden = true;
}

function filteredNotes() {
  const query = searchField.value.trim().toLowerCase();
  const category = categoryFilter.value;

  let result = notes.filter((note) => {
    const matchesQuery = !query
      || note.title.toLowerCase().includes(query)
      || note.content.toLowerCase().includes(query)
      || note.category.toLowerCase().includes(query);

    const matchesCategory = category === "all" || note.category === category;
    return matchesQuery && matchesCategory;
  });

  switch (sortBy.value) {
    case "oldest":
      result.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      break;
    case "title-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "favorites":
      result.sort((a, b) => Number(b.favorite) - Number(a.favorite) || b.createdAt.localeCompare(a.createdAt));
      break;
    case "newest":
    default:
      result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  return result;
}

function renderCategoryFilter() {
  const categories = Array.from(new Set(notes.map((note) => note.category).filter(Boolean))).sort((a, b) => a.localeCompare(b));
  const previous = categoryFilter.value;

  categoryFilter.innerHTML = "";
  categoryFilter.append(new Option("All categories", "all"));
  categories.forEach((category) => categoryFilter.append(new Option(category, category)));

  categoryFilter.value = categories.includes(previous) || previous === "all" ? previous : "all";
}

function render() {
  renderCategoryFilter();

  const displayNotes = filteredNotes();
  const favoriteCount = notes.filter((note) => note.favorite).length;

  summary.textContent = `${notes.length} note(s) total, ${displayNotes.length} shown, ${favoriteCount} favorite(s)`;
  notesList.innerHTML = "";

  emptyState.hidden = displayNotes.length > 0;

  displayNotes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";

    const top = document.createElement("div");
    top.className = "note-top";

    const titleWrap = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "note-title";
    title.textContent = note.title;
    titleWrap.append(title);

    const meta = document.createElement("p");
    meta.className = "note-meta";
    meta.textContent = `Updated ${new Date(note.updatedAt).toLocaleString()}`;
    titleWrap.append(meta);

    const badge = document.createElement("span");
    badge.className = `badge${note.favorite ? " favorite" : ""}`;
    badge.textContent = note.favorite ? "Favorite" : "Note";

    top.append(titleWrap, badge);

    const content = document.createElement("p");
    content.className = "note-content";
    content.textContent = note.content || "(No content)";

    const category = document.createElement("p");
    category.className = "note-meta";
    category.textContent = note.category ? `Category: ${note.category}` : "Category: uncategorized";

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const favoriteBtn = document.createElement("button");
    favoriteBtn.className = "ghost";
    favoriteBtn.textContent = note.favorite ? "Unfavorite" : "Favorite";
    favoriteBtn.addEventListener("click", () => toggleFavorite(note.id));

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEdit(note.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteNote(note.id));

    actions.append(favoriteBtn, editBtn, deleteBtn);
    card.append(top, content, category, actions);
    notesList.append(card);
  });
}
