class Movie {
  constructor(id, name, director_name, production_house, release_date, rating) {
    this.id = id;
    this.name = name;
    this.director_name = director_name;
    this.production_house = production_house;
    this.release_date = release_date;
    this.rating = rating;
  }
}

const movies = [
  new Movie("1","Avatar","James Cameron","20th Century Studios","2009",7.8),
  new Movie("2","Titanic","James Cameron","Paramount Pictures","1997",7.9),
  new Movie("3","Inception","Christopher Nolan","Warner Bros","2010",8.8)
];

module.exports = { movies };