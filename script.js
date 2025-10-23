// Seleccionamos los botones de novedades y ofertas
const novedades = document.querySelector('.btn-novedades');
const ofertas = document.querySelector('.btn-ofertas');

// Cuando el mouse pasa por encima, cambiamos el color
novedades.addEventListener('mouseover', () => {
    novedades.style.backgroundColor = '#d87c7c';
    novedades.style.color = '#fff';
});

novedades.addEventListener('mouseout', () => {
    novedades.style.backgroundColor = '#fff';
    novedades.style.color = '#7b1d1d';
});

ofertas.addEventListener('mouseover', () => {
    ofertas.style.backgroundColor = '#d87c7c';
    ofertas.style.color = '#fff';
});

ofertas.addEventListener('mouseout', () => {
    ofertas.style.backgroundColor = '#fff';
    ofertas.style.color = '#7b1d1d';
});
