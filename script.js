function kirimData() {
  var nama = document.getElementById("nama").value;
  var nim = document.getElementById("nim").value;
  var peminatanEl = document.querySelector("input[name=peminatan]:checked");
  var alamat = document.getElementById("alamat").value;
  var angkatan = document.getElementById("angkatan").value;
  var tanggal = document.getElementById("tanggal").value;

  if (!nama || !nim || !peminatanEl || !alamat || !angkatan || !tanggal) {
    alert("Mohon lengkapi semua field sebelum mengirim!");
    return;
  }

  var peminatan = peminatanEl.value;
  var tanggalFormatted = formatTanggal(tanggal);

  var modalBody = document.getElementById("modal-body");
  modalBody.innerHTML =
    '<div class="modal-row"><span class="modal-key">Nama</span><span class="modal-val">' + nama + '</span></div>' +
    '<div class="modal-row"><span class="modal-key">NIM</span><span class="modal-val">' + nim + '</span></div>' +
    '<div class="modal-row"><span class="modal-key">Peminatan</span><span class="modal-val">' + peminatan + '</span></div>' +
    '<div class="modal-row"><span class="modal-key">Alamat</span><span class="modal-val">' + alamat + '</span></div>' +
    '<div class="modal-row"><span class="modal-key">Angkatan</span><span class="modal-val">' + angkatan + '</span></div>' +
    '<div class="modal-row"><span class="modal-key">Tanggal</span><span class="modal-val">' + tanggalFormatted + '</span></div>';

  var overlay = document.getElementById("modal-overlay");
  overlay.removeAttribute("style");
  overlay.classList.add("show");
}

function closeModal() {
  var overlay = document.getElementById("modal-overlay");
  overlay.classList.remove("show");
  
  // Menggunakan timeout 350ms agar transisi opasitas memudar selesai dengan elegan
  setTimeout(function() {
    overlay.style.setProperty("display", "none", "important");
  }, 350);
}

function formatTanggal(dateString) {
  if (!dateString) return "-";
  var parts = dateString.split("-");
  var bulan = ["","Januari","Februari","Maret","April","Mei","Juni",
               "Juli","Agustus","September","Oktober","November","Desember"];
  return parts[2] + " " + bulan[parseInt(parts[1])] + " " + parts[0];
}

document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("modal-overlay").addEventListener("click", function(e) {
    if (e.target === this) closeModal();
  });
});