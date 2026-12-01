// search.js: pencarian buku dan filter genre (Modul 9-10: array, loop, string, innerHTML)

// kartu(i): membuat HTML kartu untuk buku ke-i
function kartu(i) {
  var tanda = status[i] == 0 ? '<span class="ok">● Available</span>' : '<span class="late">● Borrowed</span>';
  return '<div class="col-6 col-md-4 col-lg-2"><a class="bk" href="book-' + slug[i] + '.html"><img class="cover" src="images/' + gambar[i] + '" alt="Cover"><span class="t">' + judul[i] + '</span><span class="a">' + penulis[i] + '</span>' + tanda + '</a></div>';
}

// cariBuku(): dipanggil saat tombol Search ditekan atau saat mengetik
function cariBuku() {
  // ambil kata kunci dan ubah ke huruf kecil supaya pencarian tidak peka huruf besar
  var kata = document.getElementById("kataKunci").value.toLowerCase();
  // ambil genre yang dipilih (menu genre hanya ada di halaman Catalogue)
  var pilihan = "";
  var menu = document.getElementById("pilihGenre");
  if (menu) { pilihan = menu.value; }
  var hasil = "";
  var jumlah = 0;
  // ulangi untuk setiap buku
  for (var i = 0; i < judul.length; i++) {
    // gabungkan judul, penulis, dan genre menjadi satu teks untuk dicari
    var teks = (judul[i] + " " + penulis[i] + " " + genreNama[i]).toLowerCase();
    var cocokGenre = (pilihan == "" || genre[i] == pilihan);
    if (aktif[i] == 1 && cocokGenre && teks.includes(kata)) { hasil += kartu(i); jumlah++; }
  }
  var area = document.getElementById("hasilCari");
  // kalau belum mencari apa pun, kosongkan hasil
  if (kata == "" && pilihan == "") { area.innerHTML = ""; return; }
  if (jumlah == 0) { hasil = "<p>No books found.</p>"; }
  area.innerHTML = "<p class='mb-0'>" + jumlah + " book(s) found</p>" + hasil;
}

// pencarian langsung saat pengguna mengetik
document.getElementById("kataKunci").addEventListener("input", cariBuku);
