var obj = {
    nama: 'Farhan',
    age: 18,
    domisili: 'Jakarta',
};

function ekstrakNama(params) {
    return params.nama;
}

var nama = ekstrakNama(obj);
console.log(nama);