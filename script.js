const myLibrary = [];
const alreadyAdded = [];

function Book(title, author, pages, read) {

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    let newBook = new Book(title, author, pages, read);
    if(!myLibrary.includes(newBook)) {
        myLibrary.push(newBook);
    }
    
}

Book.prototype.addRemoveButton = function() {
    const bookCard = document.getElementById(this.id);
    const removeButton = bookCard.querySelector(".remove-button");
    const bookGrid = document.querySelector(".books-grid");
    removeButton.addEventListener('click', () => {
        const bookID = this.id;
        bookGrid.removeChild(bookCard);
        const bookToRemove = myLibrary.findIndex(obj => obj.id === bookID);
        if(bookToRemove !== -1) {
            myLibrary.splice(bookToRemove, 1);
            alreadyAdded.splice(bookToRemove, 1);
        }
    })
}

Book.prototype.addReadButton = function() {
    const bookCard = document.getElementById(this.id);
    const readButton = bookCard.querySelector(".read-button");
    readButton.addEventListener ('click', () => {
        if(readButton.textContent == "Read") {
            readButton.style.backgroundColor = "rgb(251, 167, 167)";
            readButton.textContent = "Unread";
            this.read = null;
        }
        else {
            readButton.style.backgroundColor = "rgb(178, 255, 178)";
            readButton.textContent = "Read";
            this.read = "on";
        }
    })
}

function scanArray() {

    const bookGrid = document.querySelector(".books-grid");

    for(const book of myLibrary) {
        if(alreadyAdded.includes(book)) {
            continue;
        }
        const card = document.createElement("div");
        card.className = "book-card"
        card.id = book.id;

        const title = document.createElement("p");
        title.className = "book-title";
        title.textContent = book.title;
        card.appendChild(title);

        const author = document.createElement("p");
        author.className = "book-author";
        author.textContent = book.author;
        card.appendChild(author);

        const pages = document.createElement("p");
        pages.className = "book-pages";
        pages.textContent = book.pages + " Pages";
        card.appendChild(pages);

        const read = document.createElement("div");
        read.className = "read-button";
        read.style.color = "rgb(40, 40, 40)";
        if (book.read == "on") {
            read.style.backgroundColor = 'rgb(178, 255, 178)';
            read.textContent = "Read";
        }
        else {
            read.style.backgroundColor = "rgb(251, 167, 167)";
            read.textContent = "Unread";
        }
        card.appendChild(read);

        const remove = document.createElement("div");
        remove.className = "remove-button";
        remove.textContent = "Remove";
        card.appendChild(remove);

        bookGrid.appendChild(card);
        book.addReadButton();
        book.addRemoveButton();
        alreadyAdded.push(book);

    }
}

const addForm = document.getElementById("add-book");

const dialogBox = document.querySelector(".pop-up");
const addButton = document.querySelector(".add");
addButton.addEventListener("click", () => {
    addForm.reset();
    dialogBox.showModal();
})


addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const title = formData.get('name');
    const author = formData.get('author');
    const pages = formData.get('pages');
    const read = formData.get('read');

    dialogBox.close();
    addForm.reset();

    addBookToLibrary(title, author, pages, read);

    scanArray();
})


