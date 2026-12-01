// borrow.js: aturan 1 eksemplar per buku dan ulasan (Modul 9-10: array, loop, if, innerHTML)
// Catatan: data hanya hidup selama halaman terbuka (penyimpanan permanen tidak ada di modul)

// cari posisi buku halaman ini di array data
var posisi = -1;
for (var i = 0; i < slug.length; i++) { if (slug[i] == slugHalaman) { posisi = i; } }

// tampilkanStatus(): memperbarui kotak status setelah pinjam atau kembali
function tampilkanStatus() {
  var kotak = document.getElementById("areaStatus");
  if (status[posisi] == 1) {
    kotak.innerHTML = '<div class="status"><b class="late">● Borrowed</b><br>The only copy is borrowed by ' + peminjam[posisi] + '. Due in 7 days.</div>';
  } else {
    kotak.innerHTML = '<div class="status avail"><b class="ok">● Available</b><br>The only copy (1 of 1) is on the shelf right now.</div>';
  }
}

// pinjamBuku(): pinjam buku kalau belum dipinjam siapa pun
function pinjamBuku() {
  var pengguna = document.getElementById("pilihPengguna").value;
  // aturan 1 eksemplar: kalau sudah dipinjam, orang lain ditolak
  if (status[posisi] == 1) {
    alert("Sorry, this book is already borrowed by " + peminjam[posisi] + ". There is only 1 copy.");
    return;
  }
  status[posisi] = 1;
  peminjam[posisi] = pengguna;
  tampilkanStatus();
  alert("Success! " + pengguna + " borrowed this book. Pick it up Monday to Friday, 09:00 - 20:00.");
}

// kembalikanBuku(): hanya peminjam yang boleh mengembalikan
function kembalikanBuku() {
  var pengguna = document.getElementById("pilihPengguna").value;
  if (status[posisi] == 0) { alert("This book is already on the shelf."); return; }
  if (peminjam[posisi] != pengguna) { alert("Only " + peminjam[posisi] + " can return this book."); return; }
  status[posisi] = 0;
  peminjam[posisi] = "";
  tampilkanStatus();
  alert("Thank you! The book is back on the shelf.");
}

// ulasan disimpan di dua array
var ulasanNama = [];
var ulasanIsi = [];

// tambahUlasan(): validasi isian, simpan ke array, lalu tampilkan semua ulasan baru
function tambahUlasan() {
  var nama = document.getElementById("rn").value;
  var isi = document.getElementById("rt").value;
  if (nama == "" || isi == "") { alert("Please fill in your name and your review."); return; }
  ulasanNama.push(nama);
  ulasanIsi.push(isi);
  var hasil = "";
  for (var j = 0; j < ulasanNama.length; j++) {
    // huruf pertama nama dijadikan inisial
    hasil += '<div class="box"><span class="ini">' + ulasanNama[j].charAt(0).toUpperCase() + '</span><b>' + ulasanNama[j] + '</b><p class="mb-0 mt-2">' + ulasanIsi[j] + '</p></div>';
  }
  document.getElementById("ulasanBaru").innerHTML = "<p>Your reviews (" + ulasanNama.length + ")</p>" + hasil;
  document.getElementById("rn").value = "";
  document.getElementById("rt").value = "";
}
