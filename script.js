
        //  amanda mutiara= biar kode berjalan tidak terlalu cepat 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  amanda mutiara= akses buat mengendalikan tiap apa yang kita lakukan seperti menunjuk/mencet
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  amanda mutiara= menyimpan alamat gambar/foto
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              amanda mutiara= mengubah tampilan gambar status 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  amanda mutiara= kondisi default yang dimana bukan sukses atau error
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              amanda mutiara= mengembalikan status kayak awal
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              amanda mutiara= menghapus satu karakter diakhir
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              amanda mutiara= menambahkan karakter
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              amanda mutiara= mengeluarkan hasil
             */
            function calculateResult() {
                //  amanda mutiara= mencegah kalkulator ngitung hal yang kosong 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  amanda mutiara= buat kasih jeda waktu
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  amanda mutiara= buat menghitung
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  ngubah format %
                    ); 
                    
                    //  amanda mutiara= buat mastiin perhitungannya valid
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  buat ngasih tulisan sukses
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  buat ngasih tulisan eror
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  amanda mutiara= biar tombol bisa dipencet
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  amanda mutiara= buat ngontrol tindakan yang beda
                    switch(value) {
                        case 'C':
                            //  untuk membuat display yang kosong
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  untuk menghapus karakter terakhir
                            deleteLastChar();
                            break;
                        case '=':
                            //  untuk tombol hasil
                            calculateResult();
                            break;
                        default:
                            //  untuk memastikan layar bersih kalau kita mulai ngetik setelah tulisan error/sukses
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  amanda mutiara= fungsionalitas buat input di keyboard
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
  