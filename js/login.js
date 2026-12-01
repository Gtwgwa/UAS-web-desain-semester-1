// login.js: login demo (Modul 9: validasi form, array, loop, if)

// cekAkun(peran): cocokkan username dan password dengan daftar akun di data.js
function cekAkun(peran) {
  var u = document.getElementById("u").value;
  var p = document.getElementById("p").value;
  var hasil = document.getElementById("hasilLogin");
  // validasi: tidak boleh kosong
  if (u == "" || p == "") { alert("Please fill in username and password."); return; }
  // cari username di array akun
  var ketemu = false;
  for (var i = 0; i < daftarUsername.length; i++) { if (daftarUsername[i] == u) { ketemu = true; } }
  if (!ketemu || p != sandiSemua) {
    hasil.innerHTML = '<div class="alert alert-danger" role="alert">Wrong username or password.</div>';
  } else if (peran == "admin" && u != "admin") {
    hasil.innerHTML = '<div class="alert alert-warning" role="alert">This page is for admin accounts only.</div>';
  } else if (peran == "user" && u == "admin") {
    hasil.innerHTML = '<div class="alert alert-warning" role="alert">Admin accounts log in from the Admin Panel (footer link).</div>';
  } else {
    // berhasil: tampilkan alert dan tombol masuk (pindah halaman memakai link HTML)
    var tujuan = peran == "admin" ? "admin-dashboard.html" : "index.html";
    hasil.innerHTML = '<div class="alert alert-success" role="alert">Welcome, ' + u + '! <a href="' + tujuan + '" class="btn-w">Continue</a></div>';
  }
}
// fungsi pembungkus untuk tombol masing-masing halaman
function masukUser() { cekAkun("user"); }
function masukAdmin() { cekAkun("admin"); }
