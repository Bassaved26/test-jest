//Importando la funcion SUM del archivo app.js
const {sum} = require('./app');
const {fromDollarToYen} = require('./app');
const {fromEurotoDollar} = require('./app');
const {fromYenToPound} = require('./app');

//Comienta el test
test('adds 14 + 9 to equal 23',()=>{
    // Dentro de la prueba llamamos a nuestra función sum con 2 números
    let total = sum(14,9);

     // Esperamos que la suma de esos 2 números sea 23
     expect(total).toBe(23)
}) 

test('convert 5 euro to dolar',()=>{
    let euroToDolar = fromEurotoDollar(5);
     
    expect(euroToDolar).toBe(5.3500000000000005)
})

test('Convert Dollar to yen', ()=>{
    let dollarToYen = fromDollarToYen(fromEurotoDollar(5))

    expect(dollarToYen).toBe(837.2750000000001)
})

test('convert yen to pound',()=>{
    let yenToPound = fromYenToPound(fromDollarToYen(fromEurotoDollar(5)))

    expect(yenToPound).toBe(728.42925)
})

