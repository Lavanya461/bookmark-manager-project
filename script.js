// STEP 4: DEFAULT SETTINGS

const DEFAULT_SETTINGS = Object.freeze({
    storageKey: "bookmarksData",
    categories: ["Work", "Study", "Entertainment"],
    defaultCategory: "Work"
});


 //GLOBAL VARIABLES

const form = document.getElementById("bookmarkForm");
const bookmarksList = document.getElementById("bookmarksList");
const filterButtons = document.querySelectorAll(".filter-btn");

let bookmarks = [];
let currentFilter = "All";

// STEP 5: LOCAL STORAGE - SAVE

function saveBookmarks() {
    localStorage.setItem(
        DEFAULT_SETTINGS.storageKey,
        JSON.stringify(bookmarks)
    );
}

// STEP 5: LOCAL STORAGE - LOAD

function loadBookmarks() {
    const stored = localStorage.getItem(DEFAULT_SETTINGS.storageKey);

    if (stored) {
        bookmarks = JSON.parse(stored);
    } else {
        bookmarks = [];
    }
}

// STEP 2: FILTER FUNCTION

function filterBookmarks(categoryFilter) {
    if (categoryFilter === "All") {
        return bookmarks;
    }

    const filtered = [];

    for (let i = 0; i < bookmarks.length; i++) {
        if (bookmarks[i].category === categoryFilter) {
            filtered.push(bookmarks[i]);
        }
    }

    return filtered;
}

 //STEP 3: DELETE FUNCTION

function deleteBookmark(id) {
    bookmarks = bookmarks.filter(bookmark => bookmark.id !== id);

    saveBookmarks();
    renderBookmarks();
}

// STEP 1 & 2: RENDER FUNCTION

function renderBookmarks() {
    bookmarksList.innerHTML = "";

    const filteredBookmarks = filterBookmarks(currentFilter);

    if (filteredBookmarks.length === 0) {
        bookmarksList.innerHTML = "<p>No bookmarks found.</p>";
        return;
    }

    filteredBookmarks.forEach((bookmark) => {

        const bookmarkElement = document.createElement("div");
        bookmarkElement.classList.add("bookmark-item");

        const infoDiv = document.createElement("div");
        infoDiv.classList.add("bookmark-info");

        const title = document.createElement("h3");
        title.textContent = bookmark.title;

        const link = document.createElement("a");
        link.href = bookmark.url;
        link.textContent = bookmark.url;
        link.target = "_blank";

        const category = document.createElement("div");
        category.classList.add("bookmark-category");
        category.textContent = bookmark.category;

        infoDiv.appendChild(title);
        infoDiv.appendChild(link);
        infoDiv.appendChild(category);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.dataset.id = bookmark.id;

        // arrow function prevents immediate execution
        deleteBtn.addEventListener("click", () => {
            deleteBookmark(bookmark.id);
        });

        bookmarkElement.appendChild(infoDiv);
        bookmarkElement.appendChild(deleteBtn);

        bookmarksList.appendChild(bookmarkElement);
    });
}


// STEP 1: ADD BOOKMARK

function addBookMark(e) {
    e.preventDefault();

    const websiteTitle = document.getElementById("websiteTitle").value;
    const websiteUrl = document.getElementById("websiteUrl").value;
    const category = document.getElementById("category").value;

    const newBookmark = {
        id: Date.now(),
        title: websiteTitle,
        url: websiteUrl,
        category: category
    };

    bookmarks.push(newBookmark);

    saveBookmarks();
    renderBookmarks();

    form.reset();
}

 //STEP 2: INIT FUNCTION

function init() {

    loadBookmarks();

    form.addEventListener("submit", addBookMark);

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            filterButtons.forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            currentFilter = this.dataset.category;

            renderBookmarks();
        });
    });

    renderBookmarks();
}

 //RUN AFTER PAGE LOAD

document.addEventListener("DOMContentLoaded", init);