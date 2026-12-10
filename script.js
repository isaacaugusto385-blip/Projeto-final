async function fetchPokemon(value) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${value}`);

    let html = ""

    if(!response.ok)
        html = "valor nn encontrado"
    else{
        const data = await response.json()

        const tipos = data.types.map(type => type.type.name)
        const jogos = data.game_indices.map(game => game.version.name)

        html = `
            <div class="img"> 
                <img id="img" src="${data.sprites.front_default}" alt="imagem do pokemon ${data.name}">
            </div>
            
                
            <h1 id="nome">${data.name}</h1>
            <div id="info"> 
                <div id="Altura"> Altura: ${data.height} </div>
                <div id="Peso"> Peso:  ${data.weight} </div>
                <div id="NPokedex"> Npokedex:  ${data.order} </div>
            </div>
                <div id="tipo"> 
                <h1> tipos </h1>
                    <ul> 
                    ${tipos.map(tipo => `<li>${tipo}</li>` ).join("")} </ul>
                </div>
        `
    }

    document.querySelector('.conteudo').innerHTML = html

}

document.querySelector('.pesquisa button').addEventListener('click', () => {
    const inputValue = document.querySelector('.pesquisa  input').value;
    fetchPokemon(inputValue);
});












