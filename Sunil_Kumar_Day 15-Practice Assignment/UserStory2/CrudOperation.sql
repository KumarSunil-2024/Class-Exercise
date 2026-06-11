BookVerseDB> db.Users.insertOne({
|     _id: 4,
|     name: "Sneha Verma",
|     email: "sneha@gmail.com",
|     joinDate: new Date()
| })
{ acknowledged: true, insertedId: 4 }
BookVerseDB> db.Books.insertOne({
|     _id: 106,
|     title: "The Caves of Steel",
|     genre: "Science Fiction",
|     publicationYear: 1953,
|     authorId: 2,
|     ratings: []
| })
{ acknowledged: true, insertedId: 106 }
BookVerseDB> db.Books.find({
|     genre: "Science Fiction"
| }).pretty()
[
  {
    _id: 102,
    title: 'Foundation',
    genre: 'Science Fiction',
    publicationYear: 1951,
    authorId: 2,
    ratings: [ { user: 'Amit Kumar', score: 5, comment: 'Classic Sci-Fi' } ]
  },
  {
    _id: 106,
    title: 'The Caves of Steel',
    genre: 'Science Fiction',
    publicationYear: 1953,
    authorId: 2,
    ratings: []
  }
]
BookVerseDB> db.Books.updateOne(
| {
|     title: "Foundation"
| },
| {
|     $set: {
|         publicationYear: 1952
|     }
| }
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
BookVerseDB> db.Books.find({
|     title: "Foundation"
| }).pretty()
[
  {
    _id: 102,
    title: 'Foundation',
    genre: 'Science Fiction',
    publicationYear: 1952,
    authorId: 2,
    ratings: [ { user: 'Amit Kumar', score: 5, comment: 'Classic Sci-Fi' } ]
  }
]
BookVerseDB> db.Users.deleteOne({
|     _id: 4
| })
{ acknowledged: true, deletedCount: 1 }
BookVerseDB> db.Users.find().pretty()
[
  {
    _id: 1,
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    joinDate: ISODate('2026-01-15T00:00:00.000Z')
  },
  {
    _id: 2,
    name: 'Priya Singh',
    email: 'priya@gmail.com',
    joinDate: ISODate('2026-03-20T00:00:00.000Z')
  }
]
BookVerseDB> db.Books.updateOne(
| {
|     _id: 103
| },
| {
|     $push: {
|         ratings: {
|             user: "Priya Singh",
|             score: 5,
|             comment: "Excellent science fiction novel"
|         }
|     }
| }
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
BookVerseDB> db.Books.find({
|     _id: 103
| }).pretty()

BookVerseDB>