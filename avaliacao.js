const catalogo = [
    { id: 1, titulo: "Matrix", ano: 1999, nota: 8.7, genero: "Ficção Científica" },
    { id: 2, titulo: "O Poderoso Chefão", ano: 1972, nota: 9.2, genero: "Drama" },
    { id: 3, titulo: "A Origem", ano: 2010, nota: 8.8, genero: "Ficção Científica" },
    { id: 4, titulo: "Interestelar", ano: 2014, nota: 8.6, genero: "Ficção Científica" },
    { id: 5, titulo: "Pulp Fiction", ano: 1994, nota: 8.9, genero: "Crime" },
];

function listarFilmesDeGenero(genero) {
    return catalogo.filter((catalogo) => catalogo.genero === genero);
}

const listarFilmesDeGenero2 = (genero) => {
    return catalogo.filter((catalogo) => catalogo.genero === genero);
}

const listarFilmesDeGenero3 = genero => catalogo.filter((catalogo) => catalogo.genero === genero);


function gerarListaDeTitulos(listaFilmes){
    return listaFilmes.map(filme=> {
        return filme.titulo
    })
}

function gerarRelatorioDeFilmes(anoFilme){
    return catalogo.filter(filme=>filme.ano >= anoFilme).map(filme=>{
        return filme.titulo
    })
}

console.log(listarFilmesDeGenero3('Drama'))
console.log(gerarListaDeTitulos(catalogo))
console.log(gerarRelatorioDeFilmes(1999))