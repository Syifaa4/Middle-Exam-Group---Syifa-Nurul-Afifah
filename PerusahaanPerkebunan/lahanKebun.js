//Fungsi untuk memproses lahan
function prosesLahan(lahan){

    let totalSubur = 0;

    //Cek setiap baris
    for(let i = 0; i < lahan.length; i++){
        const baris = lahan[i];
        const jumlahSubur = baris.filter(petak => petak === "Subur").length;
        const persenSubur = jumlahSubur / baris.length;

        //Jika Lahan subur < 50%, ubah semua jadi kering
        if (persenSubur < 0.5){
            lahan[i] = baris.map(() => "Kering");
        } else{
            totalSubur += jumlahSubur;
        }
    }   
    return{ lahan, totalSubur};
}

//Fungsi untuk cek kondisi cuaca
function cekCuaca(cuaca){
    const suhuIdeal = cuaca.suhu >= 20 && cuaca.suhu <= 30;
    const kelembapanIdeal = cuaca.kelembapan > 50;
    const anginIdeal = cuaca.kecepatanAngin < 15;

    const kecocokan = suhuIdeal && kelembapanIdeal && anginIdeal;

    return{
        kecocokan,
        pesan: kecocokan
            ? "Cuaca cocok untuk bercocok tanam, sehingga tidak ada peringatan."
            :"Cuaca tidak cocok untuk bercocok tanam!"
    };
}
//ekspor kedua fungsi
module.exports = {prosesLahan, cekCuaca};