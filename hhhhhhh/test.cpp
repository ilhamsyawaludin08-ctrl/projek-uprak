#include <iostream>  // Library untuk input dan output

using namespace std;  // Menggunakan namespace standard

int main() {  // Fungsi utama yang akan dijalankan pertama kali
    // Menampilkan pesan ke layar
    cout << "Hello, World!" << endl;
    
    // Mengambil input dari pengguna
    int number;
    cout << "Enter a number: ";
    cin >> number;
    
    // Menampilkan input yang dimasukkan
    cout << "You entered: " << number << endl;

    // Menghentikan program
    return 0;
}
