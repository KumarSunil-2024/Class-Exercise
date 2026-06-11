import { EventEmitter } from "events";
import AppDispatcher from "./AppDispatcher";

let books = [];

class BookStore extends EventEmitter {
  getBooks() {
    return books;
  }

  addBook(book) {
    books.push(book);
    this.emit("change");
  }
}

const store = new BookStore();

AppDispatcher.register((action) => {
  if (action.type === "ADD_BOOK") {
    store.addBook(action.payload);
  }
});

export default store;