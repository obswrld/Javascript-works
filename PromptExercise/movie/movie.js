var movie = [
    {
        title: "Inception",
        hasWatched: true,
        rating: 8.8,
    }, 
    {
        title: "The Matrix",
        hasWatched: false,
        rating: 9.0,
    },
    {
        title: "Interstellar",
        hasWatched: true,
        rating: 8.6
    }
];

movie.forEach(function(movie){
    var result = "You have ";
    if(movie.hasWatched){
        result += "watched ";
    }else{
        result += "not seen ";
    }
    result += "\"" + movie.title + "\" - ";
    result += movie.rating + " stars " + movie.hasWatched;
    console.log(result);
});