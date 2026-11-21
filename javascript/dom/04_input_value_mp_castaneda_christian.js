const litros = document.getElementById('litros');
const precioLitro = document.getElementById('precioLitro');
const resultado = document.getElementById('resultado');
const calcular = document.getElementById('calcular');

calcular.addEventListener('click', function () {
    if (litros.value.trim() === '' || precioLitro.value.trim() === '') {
        resultado.textContent = 'Completa ambos campos';
        return;
    }

    const cantidadLitros = Number(litros.value);
    const precio = Number(precioLitro.value);
    if (!Number.isFinite(cantidadLitros) || !Number.isFinite(precio) || cantidadLitros <= 0 || precio <= 0) {
        resultado.textContent = 'Ingresa valores numéricos mayores que cero';
        return;
    }

    const total = cantidadLitros * precio;
    resultado.textContent = 'Costo total: $' + total.toFixed(2);
});