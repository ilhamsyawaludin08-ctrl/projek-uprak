let kontakList = [];  // Array untuk menyimpan daftar kontak

// Fungsi untuk menambah kontak
function tambahKontak() {
    const nama = document.getElementById("nama").value;
    const nomor = document.getElementById("nomor").value;

    if (nama === "" || nomor === "") {
        alert("Nama dan Nomor Telepon tidak boleh kosong!");
        return;
    }

    // Menambahkan kontak baru ke dalam array
    kontakList.push({ nama: nama, nomor: nomor });

    // Menampilkan kontak terbaru
    tampilkanKontak();

    // Mengosongkan input form
    document.getElementById("nama").value = "";
    document.getElementById("nomor").value = "";
}

// Fungsi untuk menampilkan semua kontak
function tampilkanKontak() {
    const ul = document.getElementById("kontakList");
    ul.innerHTML = "";  // Menghapus isi daftar sebelum menambahkan data baru

    kontakList.forEach((kontak, index) => {
        const li = document.createElement("li"); // Membuat elemen list baru
        li.textContent = `${kontak.nama} - ${kontak.nomor}`; // Menambahkan nama dan nomor ke list

        // Menambahkan tombol hapus
        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.onclick = function() {
            hapusKontak(index); // Hapus kontak berdasarkan index
        };
        li.appendChild(tombolHapus);  // Menambahkan tombol hapus ke dalam list item

        ul.appendChild(li);  // Menambahkan list item ke dalam ul
    });
}

// Fungsi untuk menghapus kontak berdasarkan index
function hapusKontak(index) {
    kontakList.splice(index, 1); // Menghapus kontak dari array
    tampilkanKontak(); // Memperbarui tampilan
}

