onst vesti = [
  {
    naslov: "Prva vest iz Formule 1",
    kategorija: "FORMULA 1",
    tekst: "Ovde upiši tekst svoje prve vesti.",
    slika: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=700"
  },
  {
    naslov: "Druga vest iz Formule 1",
    kategorija: "FORMULA 1",
    tekst: "Ovde upiši tekst svoje druge vesti.",
    slika: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=700"
  },
  {
    naslov: "Treća vest iz Formule 1",
    kategorija: "FORMULA 1",
    tekst: "Ovde upiši tekst svoje treće vesti.",
    slika: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=700"
  }
];

const lista = document.getElementById("lista-vesti");

lista.innerHTML = vesti.map(vest => `
  <article class="card">
    <img src="${vest.slika}" alt="${vest.naslov}">
    <div>
      <small>${vest.kategorija}</small>
      <h3>${vest.naslov}</h3>
      <p>${vest.tekst}</p>
    </div>
  </article>
`).join("");
