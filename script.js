function kirim() {
    let nama_depan = document.getElementById("nama_depan").value
    let nama_belakang = document.getElementById("nama_belakang").value
    let nilai_angka = parseFloat(document.getElementById("nilai_angka").value)
    let nilai_huruf = "";

    if (nilai_angka >= 85 && nilai_angka <= 100) {
        nilai_huruf = "A";
    } else if (nilai_angka >= 80 && nilai_angka <= 84,9) {
        nilai_huruf = "A-";
    } else if (nilai_angka >= 75 && nilai_angka <= 79,9) {
        nilai_huruf = "B+";
    } else if (nilai_angka >= 70 && nilai_angka <= 74,9) {
        nilai_huruf = "B";
    } else if (nilai_angka >= 65 && nilai_angka <= 69,9) {
        nilai_huruf = "B-";
    } else if (nilai_angka >= 60 && nilai_angka <= 64,9) {
        nilai_huruf = "C+";
    } else if (nilai_angka >= 55 && nilai_angka <= 59,9) {
        nilai_huruf = "C";
    } else if (nilai_angka >= 40 && nilai_angka <= 54,9) {
        nilai_huruf = "D";
    } else if (nilai_angka >= 0 && nilai_angka <= 39,9) {
        nilai_huruf = "E";
    }
    console.log("Nama Lengkap: " + nama_depan + " " + nama_belakang);
    console.log("Nilai Angka: " + nilai_angka);
    console.log("Nilai Huruf: " + nilai_huruf);
}