const userData = {

    nama: "Farhan",

    user_type: "free",

}

const promiseFunc = data => {
    return new Promise((resolve, rejected) => {
        if (data.user_type > "free") {
            resolve('Silahkan Masuk dan Buat Produk yang Kamu Inginkan');
        } else if (data.user_type == "free") {
            resolve('Maaf kamu tidak punya hak untuk mengakses ini');
        } else
            rejected('User Type tidak diketahui');
    })
}

promiseFunc(userData)
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log(error);
    })