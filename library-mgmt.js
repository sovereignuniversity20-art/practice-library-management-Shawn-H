/*
 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).

2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.

3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.


4. Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class.
*/

class LibraryItem {
    constructor(title, id, isAvailable, year) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
        this.year = year;
    } 

    checkOut() {
        if (this.isAvailable) {
            this.isAvailable = false; 
            return `The ${this.id} ${this.title} has been checked out!`;
        } 
    }

    returnItem() {
        if (!this.isAvailable) {
            this.isAvailable = true; 
            return `Thank you for returning the ${this.id} ${this.title}!`;
        }
    }

}   

class Book extends LibraryItem {
    constructor(title, id, isAvailable, year, author, genere){
        super(title, id, isAvailable, year);
        this.author = author;
        this.genere = genere;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, year, director, duration) {
        super(title, id, isAvailable, year);
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, year, issue, publisher) {
        super(title, id, isAvailable, year);
        this.issue = issue;
        this.publisher = publisher;
    }
}

const bookBorrow = new Book("New Jim Crow", "book", true,"2010", "Michelle Alexander", "History");
const dvdBorrow = new DVD("Children of Blood and Bones","DVD", false, "2018", "Ryan Coogler", "2:45 hrs");
const magBorrow = new Magazine("Vibe", "magazine", false, "2001", "300", "Vibe Inc.");


console.log(bookBorrow.checkOut());

console.log(dvdBorrow.year);
console.log(bookBorrow);
console.log(magBorrow.title, magBorrow.isAvailable, magBorrow.publisher);