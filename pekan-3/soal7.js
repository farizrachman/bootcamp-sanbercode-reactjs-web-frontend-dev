let hargaMakanan = [

    {

        nama: "ayam goreng",

        harga: 20000

    },

    {

        nama: "nasi goreng",

        harga: 15000

    },

    {

        nama: "Rujak",

        harga: 25000

    },

    {

        nama: "mie ayam",

        harga: 12000

    },

]

const menu = hargaMakanan.filter(val => {
    return val.harga > 15000;
    // console.log(val.harga > 15000);
});
console.log(menu);