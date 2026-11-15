let modelos = ['Honda CB125F', 'Yamaha FZ-S FI', 'Yamaha XTZ150', 'Honda XR190'];
console.log('Elemento 0: ' + modelos[0]);
console.log('Elemento 2: ' + modelos[2]);
console.log('Elemento 3: ' + modelos[3]);
console.log('Tamaño del arreglo:', modelos.length);

console.log('Modelos:', modelos);
console.log('Incluir elementos con push y unshift');
modelos.push('Suzuki Gixxer');
modelos.unshift('Bajaj Pulsar');
console.log('Modelos:', modelos);

console.log('Modificar un elemento del arreglo');
modelos[0] = 'Yamaha Crypton';
console.log('Modelos:', modelos);

console.log('Eliminar elementos del arreglo');
modelos.pop();
console.log('Después de pop:', modelos);
modelos.splice(3, 1);
console.log('Después de splice:', modelos);
modelos.shift();
console.log('Después de shift:', modelos);
modelos.splice(1, 1);
console.log('Después de eliminar por índice:', modelos);