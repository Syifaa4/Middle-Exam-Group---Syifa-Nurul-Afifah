//Menyediakan input data + memanggil fungsi dari lahanKebun.js
const { prosesLahan, cekCuaca } = require("./lahanKebun");

//Data Lahan
let lahanKebun = [
    ["Subur", "Kering", "Subur", "Subur"],
    ["Tandus", "Kering", "Kering", "Subur"],
    ["Subur", "Subur", "Subur", "Kering"],
    ["Kering", "Kering", "Kering", "Kering"]        
];

//data cuaca 
const Cuaca = {
    suhu : 26, //dalam derajat celcius
    kelembapan: 60, //dalam persentase
    kecepatanAngin: 10 // dalam km/h
};

const hasilLahan = prosesLahan(lahanKebun);
const hasilCuaca = cekCuaca(Cuaca);

//Tentukan jumlah petak yang akan ditanami
const totalDitanami = hasilCuaca.kecocokan ? hasilLahan.totalSubur : 0;

//Hasil
console.log("===Hasil Analisis Lahan Perkebunan===");
console.log("Totak petak subur:", hasilLahan.totalSubur);
console.log("Total petak ditanami:", totalDitanami);
console.log(hasilCuaca.pesan);




