interface Contact {
  id: number;
  name: string;
  phone: string;
}

class ContactManager {
  contacts: Contact[] = [];

  addContact(id: number, name: string, phone: string): void {
    for (let i = 0; i < this.contacts.length; i++) {
      if (this.contacts[i].id === id) {
        console.log("Error: ID already taken!");
        return;
      }
    }

    let newPerson: Contact = { id, name, phone };
    this.contacts.push(newPerson);
    console.log("Added: " + name);
  }

  showAll(): void {
    if (this.contacts.length === 0) {
      console.log("The list is empty.");
    } else {
      console.log(this.contacts);
    }
  }

  updateContact(id: number, newName: string): void {
    for (let i = 0; i < this.contacts.length; i++) {
      if (this.contacts[i].id === id) {
        this.contacts[i].name = newName;
        console.log("Updated!");
        return;
      }
    }
    console.log("Contact not found.");
  }

  removeContact(id: number): void {
    for (let i = 0; i < this.contacts.length; i++) {
      if (this.contacts[i].id === id) {
        this.contacts.splice(i, 1);
        console.log("Deleted contact.");
        return;
      }
    }
    console.log("Could not find that ID.");
  }
}
