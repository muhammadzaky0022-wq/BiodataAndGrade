document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('nilai-form');
    const hasilSection = document.getElementById('hasil-section');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 
        const matkul = document.getElementById('mata-kuliah').value;
        const tugas = parseFloat(document.getElementById('nilai-tugas').value);
        const kuis = parseFloat(document.getElementById('nilai-kuis').value);
        const uts = parseFloat(document.getElementById('nilai-uts').value);
        const uas = parseFloat(document.getElementById('nilai-uas').value);
        const absensi = parseFloat(document.getElementById('nilai-absensi').value);

        if (!matkul) {
            alert("Harap pilih Mata Kuliah.");
            return;
        }
        if (isNaN(tugas) || isNaN(kuis) || isNaN(uts) || isNaN(uas) || isNaN(absensi)) {
            alert("Harap isi semua kolom nilai dengan angka yang valid.");
            return;
        }
        const nilaiAkhir = 
            (tugas * 0.20) + 
            (kuis * 0.15) + 
            (uts * 0.25) + 
            (uas * 0.35) + 
            (absensi * 0.05);

        const nilaiAkhirBulat = nilaiAkhir.toFixed(2);

        let gradeHuruf;
        let gradeColor;

        if (nilaiAkhir > 81) {
            gradeHuruf = 'A';
            gradeColor = '#28a745'; 
        } else if (nilaiAkhir > 70) {
            gradeHuruf = 'B';
            gradeColor = '#007bff'; 
        } else if (nilaiAkhir > 60) {
            gradeHuruf = 'C';
            gradeColor = '#ffc107';
        } else {
            gradeHuruf = 'D';
            gradeColor = '#dc3545';
        }

        document.getElementById('hasil-matkul').textContent = matkul;
        document.getElementById('hasil-angka').textContent = nilaiAkhirBulat;
        document.getElementById('hasil-grade').textContent = gradeHuruf;

        document.getElementById('hasil-grade').style.color = gradeColor;
        hasilSection.classList.remove('hidden');
    });
});
