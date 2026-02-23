// In-memory movie list
let movies = [
  {
    id: "1",
    name: "Avatar",
    director_name: "James Cameron",
    production_house: "20th Century Studios",
    release_date: "2009",
    rating: 7.8
  },
  {
    id: "2",
    name: "Titanic",
    director_name: "James Cameron",
    production_house: "Paramount Pictures",
    release_date: "1997",
    rating: 7.9
  },
  {
    id: "3",
    name: "Inception",
    director_name: "Christopher Nolan",
    production_house: "Warner Bros",
    release_date: "2010",
    rating: 8.8
  }
];

const resolvers = {
  Query: {

    // ✅ Get all movies
    getMovies: () => movies,

    // ✅ Get movie by ID
    getMovieById: (_, { id }) => {
      return movies.find(movie => movie.id === id);
    },

    // ✅ Get movies by director name
    getMoviesByDirector: (_, { director_name }) => {
      return movies.filter(movie =>
        movie.director_name.toLowerCase() === director_name.toLowerCase()
      );
    }
  },

  Mutation: {

    // ✅ Add new movie
    addMovie: (_, args) => {
      const newMovie = {
        id: Date.now().toString(),
        ...args
      };

      movies.push(newMovie);
      return newMovie;
    },

    // ✅ Update movie
    updateMovie: (_, { id, ...updates }) => {
      const movie = movies.find(m => m.id === id);

      if (!movie) {
        throw new Error("Movie not found");
      }

      Object.assign(movie, updates);
      return movie;
    },

    // ✅ Delete movie
    deleteMovie: (_, { id }) => {
      const index = movies.findIndex(m => m.id === id);

      if (index === -1) {
        throw new Error("Movie not found");
      }

      movies.splice(index, 1);
      return "Movie deleted successfully";
    }
  }
};

module.exports = resolvers;