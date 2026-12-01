// admin.js: fungsi halaman admin (Modul 9-10: array, loop, prompt, innerHTML)
// Perubahan hanya berlaku selama halaman terbuka

// namaDari(kode): mengubah kode genre menjadi nama genre
function namaDari(kode) {
  for (var i = 0; i < kodeGenre.length; i++) { if (kodeGenre[i] == kode) { return namaGenre[i]; } }
  return kode;
}

// isiDashboard(): menghitung statistik dari array lalu menampilkannya
function isiDashboard() {
  var total = 0;
  var dipinjam = 0;
  for (var i = 0; i < judul.length; i++) {
    if (aktif[i] == 1) { total++; if (status[i] == 1) { dipinjam++; } }
  }
  var persen = total > 0 ? Math.round(dipinjam * 100 / total) : 0;
  var kartuStat = function (angka, label) { return '<div class="col-6 col-md-3"><div class="box mb-0"><div class="fs-2 serif">' + angka + '</div>' + label + '</div></div>'; };
  document.getElementById("statistik").innerHTML = kartuStat(total, "Book titles") + kartuStat(dipinjam, "Borrowed now") + kartuStat(total - dipinjam, "On the shelf") + kartuStat(10, "Demo members");
  // progress bar Bootstrap: lebar mengikuti persentase buku dipinjam
  document.getElementById("batang").innerHTML = '<p class="mb-1">Books borrowed: ' + persen + '%</p><div class="progress"><div class="progress-bar bg-warning progress-bar-striped" role="progressbar" style="width: ' + persen + '%">' + persen + '%</div></div>';
}

// tampilBuku(): menampilkan tabel semua buku aktif
function tampilBuku() {
  var baris = "";
  for (var i = 0; i < judul.length; i++) {
    if (aktif[i] == 1) {
      var tanda = status[i] == 0 ? '<span class="ok">Available</span>' : '<span class="late">Borrowed by ' + peminjam[i] + '</span>';
      // dropdown aksi: edit judul atau hapus
      var aksi = '<div class="dropdown"><button class="btn btn-sm btn-light dropdown-toggle" type="button" data-bs-toggle="dropdown">Action</button><ul class="dropdown-menu"><li><a class="dropdown-item" href="#" onclick="editBuku(' + i + '); return false;">Edit title</a></li><li><a class="dropdown-item" href="#" onclick="hapusBuku(' + i + '); return false;">Delete</a></li></ul></div>';
      baris += "<tr><td>" + judul[i] + "</td><td>" + penulis[i] + "</td><td>" + genreNama[i] + "</td><td>" + tanda + "</td><td>" + aksi + "</td></tr>";
    }
  }
  document.getElementById("tabelBuku").innerHTML = '<div class="tbl"><table class="table table-dark table-striped"><thead><tr><th>Title</th><th>Author</th><th>Genre</th><th>Status</th><th>Action</th></tr></thead><tbody>' + baris + "</tbody></table></div>";
}

// tambahBuku(): validasi form lalu menambah data ke semua array
function tambahBuku() {
  var j = document.getElementById("bJudul").value;
  var p = document.getElementById("bPenulis").value;
  var g = document.getElementById("bGenre").value;
  if (j == "" || p == "") { alert("Please fill in the title and the author."); return; }
  slug.push("baru-" + judul.length); judul.push(j); penulis.push(p); genre.push(g); genreNama.push(namaDari(g));
  gambar.push("Gemini_Generated_Image_h2kmlfh2kmlfh2km.jpg"); callNo.push("NEW"); status.push(0); peminjam.push(""); jatuhTempo.push(""); aktif.push(1);
  document.getElementById("bJudul").value = ""; document.getElementById("bPenulis").value = "";
  tampilBuku();
  alert("Book added. Remember: each book has only one copy.");
}

// editBuku(i): ganti judul memakai prompt
function editBuku(i) {
  var baru = prompt("Enter the new title:");
  if (baru) { judul[i] = baru; tampilBuku(); }
}

// hapusBuku(i): menandai buku tidak aktif (tidak ditampilkan lagi)
function hapusBuku(i) { aktif[i] = 0; tampilBuku(); }

// tampilPinjam(): daftar buku yang sedang dipinjam
function tampilPinjam() {
  var baris = "";
  var jumlah = 0;
  for (var i = 0; i < judul.length; i++) {
    if (aktif[i] == 1 && status[i] == 1) {
      jumlah++;
      baris += "<tr><td>" + peminjam[i] + "</td><td>" + judul[i] + "</td><td>" + callNo[i] + '</td><td><button type="button" class="btn btn-sm btn-success" onclick="kembalikan(' + i + ')">Mark Returned</button></td></tr>';
    }
  }
  var isi = jumlah == 0 ? '<div class="alert alert-success" role="alert">All books are on the shelf.</div>' : '<div class="tbl"><table class="table table-dark table-hover"><thead><tr><th>Member</th><th>Book</th><th>Call no.</th><th>Action</th></tr></thead><tbody>' + baris + "</tbody></table></div>";
  document.getElementById("tabelPinjam").innerHTML = isi;
}

// kembalikan(i): buku kembali ke rak, bisa dipinjam orang lain
function kembalikan(i) { status[i] = 0; peminjam[i] = ""; tampilPinjam(); }

// jalankan fungsi yang sesuai dengan halaman yang terbuka
if (document.getElementById("statistik")) { isiDashboard(); }
if (document.getElementById("tabelBuku")) { tampilBuku(); }
if (document.getElementById("tabelPinjam")) { tampilPinjam(); }
