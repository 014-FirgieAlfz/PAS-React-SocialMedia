1. Fetch API

    Data user diambil dari API https://jsonplaceholder.typicode.com/users menggunakan fetch() di dalam useEffect(). Data yang berhasil diambil disimpan ke dalam state users.

2. Struktur Component

    A. App.jsx
        Component utama yang bertugas:

        Mengambil data dari API.
        Menyimpan data user.
        Mengelola fitur pencarian.
        Menampilkan Navbar, UserCard, dan Footer.

    B. Navbar.jsx
        Component navigasi yang berisi:

        Tombol pencarian.
        Input search user.
        Beberapa ikon menu.

    C. UserCard.jsx
        Component untuk menampilkan informasi user dan isi konten

    D. Footer.jsx
        Component bagian bawah halaman yang menampilkan informasi website.

    E. ThemeContext.jsx
        Digunakan untuk membuat Context React yang dapat dibagikan ke component lain.

3. Implementasi React Hook

    useState
        Digunakan untuk menyimpan data dan status aplikasi.
        ![ss1](./src/components/assets/Screenshot%20(55).png)

    useEffect
        Digunakan untuk mengambil data dari API saat aplikasi pertama kali dijalankan.
        ![ss1](./src/components/assets/Screenshot%20(55).png)

    useContext
        Digunakan untuk mengambil nilai tema dari ThemeContext.
        ![ss2](./src/components/assets/Screenshot%20(54).png)

    useRef
        Digunakan untuk memberikan fokus otomatis pada input pencarian saat ditampilkan.
        ![ss3](./src/components/assets/Screenshot%20(56).png)
    

