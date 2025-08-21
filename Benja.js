const pokemons = [
    { id: 1, name: 'Bulbasaur', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' },
    { id: 2, name: 'Ivysaur', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png' },
    { id: 3, name: 'Venusaur', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png' },
    { id: 4, name: 'Charmander', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png' },
    { id: 5, name: 'Charmeleon', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png' },
    { id: 6, name: 'Charizard', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png' },
    { id: 7, name: 'Squirtle', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png' },
    { id: 8, name: 'Wartortle', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png' },
    { id: 9, name: 'Blastoise', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png' },
  ];
  
  const grid = document.getElementById('pokedexGrid');
  const input = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  
  function renderPokemons(list) {
    grid.innerHTML = '';
    list.forEach(poke => {
      const el = document.createElement('div');
      el.className = 'card';
      el.innerHTML = `
        <img class="poke-img" src="${poke.img}" alt="${poke.name}">
        <div class="poke-name">${poke.name}</div>
      `;
      grid.appendChild(el);
    });
  }
  
  function doSearch() {
    const term = input.value.trim().toLowerCase();
    const filtered = pokemons.filter(
      p => p.name.toLowerCase().includes(term) || p.id.toString().includes(term)
    );
    renderPokemons(filtered);
  }
  
  input.addEventListener('input', doSearch);
  input.addEventListener('keypress', e => { if (e.key === 'Enter') doSearch(); });
  searchBtn.addEventListener('click', doSearch);
  
  // Initial render
  renderPokemons(pokemons);