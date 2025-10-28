// Запаковує дані у рядок

const age = 18;
const films = ['Harry Potter', 'Wednesday', 'Hiht potential'];
const arhiveAge = JSON.stringify(age)
console.log(arhiveAge, typeof arhiveAge)
const arhiveFilms = JSON.stringify(films)
console.log(arhiveFilms, typeof arhiveFilms)

// Метод parsed() розпаковує дані з рядка

const parsedAge = JSON.parse(arhiveAge)
console.log(parsedAge, typeof parsedAge)
const parsedFilms = JSON.parse(arhiveFilms)
console.log(parsedFilms, typeof parsedFilms)