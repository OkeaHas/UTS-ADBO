// =============================
//  Parent Class: Cuti
// =============================
class Cuti {
    constructor(NamaPekerja, HariDiajukan) {
        this.NamaPekerja = NamaPekerja;
        this.HariDiajukan = HariDiajukan;

        this.maxQuota = 0;       
        this.CutiType = "";     
    }

    isAllowed() {
        return this.HariDiajukan <= this.maxQuota;
    }

    // Proses submit cuti
    submit() {
        if (!this.isAllowed()) {
            return `Pengajuan ditolak: Kuota anda tidak cukup untuk mengajukan ${this.CutiType}.`;
        }

        return `Pengajuan ${this.CutiType} oleh ${this.NamaPekerja} untuk ${this.HariDiajukan} hari berhasil.`;
    }
}



// =============================
//  Child Class: Cuti Tahunan
// =============================
class CutiTahunan extends Cuti {
    constructor(NamaPekerja, HariDiajukan) {
        super(NamaPekerja, HariDiajukan);

        this.maxQuota = 12;
        this.CutiType = "Cuti Tahunan";
    }
}



// =============================
//  Child Class: Cuti Sakit
// =============================
class CutiSakit extends Cuti {
    constructor(NamaPekerja, HariDiajukan) {
        super(NamaPekerja, HariDiajukan);

        this.maxQuota = 2;
        this.CutiType = "Cuti Sakit";
    }
}



// =============================
//  Child Class: Cuti Melahirkan
// =============================
class CutiMelahirkan extends Cuti {
    constructor(NamaPekerja, HariDiajukan) {
        super(NamaPekerja, HariDiajukan);

        this.maxQuota = 90;
        this.CutiType = "Cuti Melahirkan";
    }
}



// =============================
//  Contoh Penggunaan
// =============================
const rinaCuti = new CutiTahunan("Rina", 5);
console.log(rinaCuti.submit());

const budiCuti = new CutiSakit("Budi", 4);
console.log(budiCuti.submit());

const sariCuti = new CutiMelahirkan("Sari", 90);
console.log(sariCuti.submit());