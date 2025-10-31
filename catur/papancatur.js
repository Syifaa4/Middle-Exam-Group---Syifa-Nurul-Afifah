function cekSkak(papan){
    //posisi raja(K) dan benteng(R)
    let barisK = -1, kolomK = -1;
    let barisR = -1, kolomR = -1;

    //cari posisi K & R 
    for (let i = 0; i < papan.length; i++){
        for (let j = 0; j < papan[i].length; j++){
            if (papan[i][j] === "K") {
                barisK = i;
                kolomK = j;
            } else if (papan[i][j] === "R"){
                barisR = i;
                kolomR = j;
            }
        }
    }

    //Kalau tidak ditemukan
    if (barisK === -1 || barisR === -1){
        return "Posisi Raja atau Benteng tidak ditemukan!";
    }

    //cek baris (horizontal)
    if (barisK === barisR){
        //Cek apakah ada penghalang di antara K&R
        let arah = kolomR < kolomK ? 1 : -1; //tentukan arah dari R ke K
        let adaHalangan = false;

        for (let j = kolomR + arah; j !== kolomK; j += arah){
            if (papan[barisK][j] !=="."){
                adaHalangan = true;
                break;
            }
        }

        if (!adaHalangan) return "SKAK!";
    }

    //SKAK= jika raja terkena ancaman, Aman= jika Raja tidak terkena ancaman

    //cek kolom (vertikal)    
    if (kolomK === kolomR){
        let arah = barisR < barisK ? 1 : -1;
        let adaHalangan = false;

        for (let i = barisR + arah; i !== barisK; i += arah){
            if (papan[i][kolomK] !== "."){
                adaHalangan = true;
                break;
            }
        }
        if (!adaHalangan) return "SKAK!";   
    }

    //Jika tidak satu baris/ada halangan
    return "Aman";
}

module.exports = { cekSkak };