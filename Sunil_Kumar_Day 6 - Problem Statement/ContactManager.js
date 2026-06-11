"use strict";
class ContactManager {
    contacts = [];
    addContact(id, name, phone) {
        for (let i = 0; i < this.contacts.length; i++) {
            if (this.contacts[i].id === id) {
                console.log("Error: ID already taken!");
                return;
            }
        }
        let newPerson = { id, name, phone };
        this.contacts.push(newPerson);
        console.log("Added: " + name);
    }
    showAll() {
        if (this.contacts.length === 0) {
            console.log("The list is empty.");
        }
        else {
            console.log(this.contacts);
        }
    }
    updateContact(id, newName) {
        for (let i = 0; i < this.contacts.length; i++) {
            if (this.contacts[i].id === id) {
                this.contacts[i].name = newName;
                console.log("Updated!");
                return;
            }
        }
        console.log("Contact not found.");
    }
    removeContact(id) {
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
