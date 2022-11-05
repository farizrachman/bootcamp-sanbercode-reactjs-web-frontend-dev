function bodyMassIndex(berat, tinggi) {
    return berat / kuadrat(tinggi);
}

function kuadrat(tinggi) {
    return tinggi * tinggi;
}

var result = bodyMassIndex(75, 1.74);
console.log(result);