$(document).ready(function() {
    $('#productTable').DataTable({
        responsive: true,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Awal",
                last: "Akhir",
                next: "Lanjut",
                previous: "Kembali"
            }
        }
    });

    $('#btnSave').click(function() {
        let name = $('#name').val();
        let price = $('#price').val();
        let stock = $('#stock').val();

        if(name && price && stock) {
            alert('Simulasi: Produk "' + name + '" berhasil disimpan!');
            $('#addProductModal').modal('hide');
            $('#productForm')[0].reset();
        } else {
            alert('Harap isi semua kolom!');
        }
    });
});