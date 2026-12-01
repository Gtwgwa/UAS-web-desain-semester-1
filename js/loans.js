// loans.js: kalkulator denda di halaman My Loans (Modul 9-10: operator, parseInt, if)
function hitungDenda() {
  var hari = parseInt(document.getElementById("hariTelat").value);
  var hasil = document.getElementById("hasilDenda");
  // validasi angka
  if (!hari && hari != 0) { hasil.innerHTML = "Please enter the number of days."; return; }
  // denda = hari terlambat x Rp 1.000
  var denda = hari * 1000;
  hasil.innerHTML = "Late fee: <b>Rp " + denda + "</b> (" + hari + " day(s) x Rp 1.000)";
}
