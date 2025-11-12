const sum =(a,b)=>{
    return a + b
}

const fromEurotoDollar = (euro)=>{
    return euro * 1.07
}

const fromDollarToYen = (dollar)=>{
    return dollar * 156.5
}

const fromYenToPound = (yen)=>{
    return yen * 0.87 
}

// Exporta la función para usarla en otros archivos 
// (similar a la palabra clave "export" cuando se usa webpack)
module.exports = { sum, fromEurotoDollar, fromDollarToYen, fromYenToPound };

