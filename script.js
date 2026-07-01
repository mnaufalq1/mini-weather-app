const apiKey = import.meta.env.VITE_API_KEY;
const tombolCari = document.getElementById("tombol");
const inputKota = document.getElementById("nama");
let suhuCelcius = 0;
let suhuTerasaCelcius = 0;
let satuanSekarang = "C";
let minimum = 0;
let maximum = 0;
let peta = L.map("map").setView([0, 0], 2);
let daftarFavorit = JSON.parse(localStorage.getItem("cuaca_favorit")) || [];

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(peta);

let penanda;

function tampilkanDataCuaca(data) {
  const hasil = document.getElementById("hasil");
  const wadah = document.getElementById("hasil");

  wadah.classList.remove("cerah", "hujan");

  const statusCuaca = data.weather[0].main;
  if (statusCuaca === "Clear") {
    wadah.classList.add("cerah");
  } else if (
    statusCuaca === "Rain" ||
    statusCuaca === "Drizzle" ||
    statusCuaca === "Clouds" ||
    statusCuaca === "Mist"
  ) {
    wadah.classList.add("hujan");
  }

  // PERBAIKAN 1: Hapus kata 'let' di depan variabel ini agar memperbarui variabel global
  suhuCelcius = data.main.temp;
  suhuTerasaCelcius = data.main.feels_like;
  satuanSekarang = "C";
  minimum = data.main.temp_min;
  maximum = data.main.temp_max;

  const jamTerbit = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const jamTerbenam = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  
  const pandang = data.visibility / 1000;
  const namaKotaSekarang = data.name;

  // PERBAIKAN 2: Taruh innerHTML di atas sebelum kita menembak elemen tombol favorit!
  hasil.innerHTML = `
  <button id="tombol-favorit" class="tombol-bintang">⭐</button>
  <h2>${data.name || "Lokasi Tanpa Nama"} - ${data.sys.country || ""}</h2>
  <img src="http://openweathermap.org/img/w/${data.weather[0].icon}.png" alt="Cuaca">
  <p>Suhu: <span id="angka-suhu">${suhuCelcius}°C</span></p>
  <p>Terasa Seperti : <span id="angka-terasa">${suhuTerasaCelcius}°C</span></p>
  <p>Suhu Minimum: <span id="minimum">${minimum}°C</span></p>
  <p>Suhu Maksimum: <span id="maksimum">${maximum}°C</span></p>
  <p>Cuaca: ${data.weather[0].main}</p>
  <p>Kelembaban: ${data.main.humidity}%</p>
  <p>Kecepatan Angin: ${data.wind.speed} m/s</p>
  <p>Tekanan Udara: ${data.main.pressure} hPa</p>
  <p>Jarak Pandang: ${pandang} km</p>
  <p>🌅 Matahari Terbit: ${jamTerbit}</p>
  <p>🌇 Matahari Terbenam: ${jamTerbenam}</p>
  `;

  // AMAN: Sekarang tombol-satuan dan tombol-favorit sudah ada di dalam dokumen HTML
  document.getElementById("tombol-satuan").innerText = "°F";
  
  const tombolFav = document.getElementById("tombol-favorit");
  if (daftarFavorit.includes(namaKotaSekarang)) {
    tombolFav.innerText = "⭐";
  } else {
    tombolFav.innerText = "☆";
  }
  
  tombolFav.addEventListener("click", function () {
    const indeks = daftarFavorit.indexOf(namaKotaSekarang);
  
    if (indeks === -1) {
      daftarFavorit.push(namaKotaSekarang);
      alert(`${namaKotaSekarang} berhasil ditambahkan ke favorit!`);
    } else {
      daftarFavorit.splice(indeks, 1);
      alert(`${namaKotaSekarang} dihapus dari favorit.`);
    }
    localStorage.setItem("cuaca_favorit", JSON.stringify(daftarFavorit));
    tampilkanDaftarFavorit();
    tombolFav.innerText = daftarFavorit.includes(namaKotaSekarang) ? "⭐" : "☆";
  });
  
  const latKota = data.coord.lat;
  const lonKota = data.coord.lon;
  
  peta.flyTo([latKota, lonKota], 13);
  
  if (penanda) {
    peta.removeLayer(penanda);
  }
  
  penanda = L.marker([latKota, lonKota])
    .addTo(peta)
    .bindPopup(`<b>${data.name || "Koordinat Terpilih"}</b><br>Suhu: ${data.main.temp}°C`);
    openPopup();
}
tombolCari.addEventListener("click", function () {
  const kota = inputKota.value;
  if (kota === "") return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      tampilkanDataCuaca(data);
    });
});
inputKota.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const kota = inputKota.value;
    if (kota === "") return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        tampilkanDataCuaca(data);
      });
  }
});

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const urlKoordinat = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

      fetch(urlKoordinat)
        .then((response) => response.json())
        .then((data) => {
          tampilkanDataCuaca(data);
        });
    },
    (error) => {
      console.log("Akses lokasi ditolak atau tidak tersedia.");
    },
  );
}

peta.on("click", function (e) {
  const latKlik = e.latlng.lat;
  const lonKlik = e.latlng.lng;

  const urlKlikPeta = `https://api.openweathermap.org/data/2.5/weather?lat=${latKlik}&lon=${lonKlik}&appid=${apiKey}&units=metric`;

  fetch(urlKlikPeta)
    .then((response) => response.json())
    .then((data) => {
      tampilkanDataCuaca(data);
    })
    .catch((error) => {
      console.log("Gagal mengambil data cuaca:", error);
    });
});

const tombolTema = document.getElementById("tombol-tema");

tombolTema.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    tombolTema.innerText = "☀️";
  } else {
    tombolTema.innerText = "🌙";
  }
});

const tombolSatuan = document.getElementById("tombol-satuan");

tombolSatuan.addEventListener("click", function () {
  const elemenSuhu = document.getElementById("angka-suhu");
  const elemenTerasa = document.getElementById("angka-terasa");
  const elemenMaks = document.getElementById("maksimum");
  const elemenMin = document.getElementById("minimum");

  if (!elemenSuhu) return;

  if (satuanSekarang === "C") {
    const suhuFahrenheit = (suhuCelcius * 9) / 5 + 32;
    const terasaFahrenheit = (suhuTerasaCelcius * 9) / 5 + 32;
    const minimumFahrenheit = (minimum * 9) / 5 + 32;
    const maximumFahrenheit = (maximum * 9) / 5 + 32;

    elemenSuhu.innerHTML = `${suhuFahrenheit.toFixed(2)}°F`;
    elemenTerasa.innerHTML = `${terasaFahrenheit.toFixed(2)}°F`;
    elemenMaks.innerHTML = `${maximumFahrenheit.toFixed(2)}°F`;
    elemenMin.innerHTML = `${minimumFahrenheit.toFixed(2)}°F`;

    satuanSekarang = "F";
    tombolSatuan.innerText = "°C";
  } else {
    elemenSuhu.innerHTML = `${suhuCelcius}°C`;
    elemenTerasa.innerHTML = `${suhuTerasaCelcius}°C`;
    elemenMaks.innerHTML = `${maximum.toFixed(2)}°C`;
    elemenMin.innerHTML = `${minimum.toFixed(2)}°C`;

    satuanSekarang = "C";
    tombolSatuan.innerText = "°F";
  }
});
// Fungsi untuk menggambar tombol-tombol kota favorit di layar
function tampilkanDaftarFavorit() {
  const wadah = document.getElementById("wadah-favorit");
  if (!wadah) return;

  // Bersihkan wadah terlebih dahulu agar tidak menumpuk saat ada pembaruan
  wadah.innerHTML = "";

  // Buat tombol untuk setiap kota yang ada di dalam array
  daftarFavorit.forEach(kota => {
    const tombolKota = document.createElement("button");
    tombolKota.className = "tombol-kota-favorit";
    tombolKota.innerText = `📍 ${kota}`;

    // AKSI: Jika tombol kota favorit diklik, langsung carikan cuacanya!
    tombolKota.addEventListener("click", function () {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric`;
      fetch(url)
        .then(response => response.json())
        .then(data => tampilkanDataCuaca(data));
    });

    wadah.appendChild(tombolKota);
  });
}

// Panggil fungsi ini sekali di paling bawah file agar saat web pertama dibuka, 
// kota favorit yang pernah disimpan langsung muncul di layar.
tampilkanDaftarFavorit();