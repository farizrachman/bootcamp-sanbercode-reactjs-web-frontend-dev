let ujian = {

    nilai: 80,

    status: "lulus"

}

let siswa = {

    nama: "farhan",

    tanggal_lahir: "10-10-2022",

    domisili: "jakarta"

}

let kelas = {

    sekolah: "SMAN 999",

    kelas: "XII Mipa"

}

const rapot = { ...ujian, ...siswa, ...kelas };
console.log(rapot);