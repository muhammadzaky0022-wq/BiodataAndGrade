document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('profile-form');

    function updateProfile(event) {
        event.preventDefault();
        const nama = document.getElementById('input-nama').value;
        const nim = document.getElementById('input-nim').value;
        const prodi = document.getElementById('input-prodi').value;
        const jenisKelamin = document.getElementById('input-jk').value;

        document.getElementById('display-nama').textContent = nama;
        document.getElementById('display-nim').textContent = `NIM: ${nim}`;
        document.getElementById('display-prodi').textContent = `Program Studi: ${prodi}`;
        document.getElementById('display-jenis-kelamin').textContent = `Jenis Kelamin: ${jenisKelamin}`;
        
        alert('Profil berhasil diperbarui!');
    }

    form.addEventListener('submit', updateProfile);
});
