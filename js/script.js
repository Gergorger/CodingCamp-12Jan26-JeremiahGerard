// js/script.js

// ===== Helpers =====
const $ = (sel) => document.querySelector(sel);

function formatDateTime(date) {
  // Format: Fri Jun 17 2022 11:27:28 GMT+0100 (sesuai mockup kira-kira)
  // native toString() sudah mirip; kita rapikan sedikit.
  return date.toString();
}

function setError(inputEl, errorEl, message) {
  inputEl.classList.add("input-error");
  errorEl.textContent = message;
  errorEl.style.display = "block";
}

function clearError(inputEl, errorEl) {
  inputEl.classList.remove("input-error");
  errorEl.textContent = "";
  errorEl.style.display = "none";
}

// ===== Navbar mobile toggle =====
document.addEventListener("DOMContentLoaded", () => {
  const btn = $("#menuBtn");
  const nav = $("#navLinks");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      nav.classList.toggle("show");
    });

    // Tutup menu setelah klik link (mobile)
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => nav.classList.remove("show"));
    });
  }

  // ===== Greeting: "Hi Name" via JavaScript =====
  // Ambil dari localStorage kalau sudah pernah diisi, kalau belum pakai prompt
  const greetingNameEl = $("#greetingName");
  if (greetingNameEl) {
    let name = localStorage.getItem("profile_name") || "";
    if (!name) {
      name = prompt("Masukkan nama kamu untuk ditampilkan di Home:", "Jeremiah Gerard") || "Teman";
      localStorage.setItem("profile_name", name.trim() || "Teman");
    }
    greetingNameEl.textContent = localStorage.getItem("profile_name");
  }

  // ===== Form validation + show result =====
  const form = $("#messageForm");
  if (!form) return;

  const nameEl = $("#nama");
  const dateEl = $("#tanggalLahir");
  const messageEl = $("#pesan");

  const errName = $("#errNama");
  const errDate = $("#errTanggal");
  const errMsg = $("#errPesan");

  const resultPre = $("#resultPre");
  const currentTimeEl = $("#currentTime");

  // Set current time on load
  if (currentTimeEl) currentTimeEl.textContent = formatDateTime(new Date());

  // Default date today (kalau kosong)
  if (dateEl && !dateEl.value) {
    const today = new Date();
    const yyyy = String(today.getFullYear());
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateEl.value = `${yyyy}-${mm}-${dd}`;
  }

  // Live clear error
  nameEl?.addEventListener("input", () => clearError(nameEl, errName));
  dateEl?.addEventListener("change", () => clearError(dateEl, errDate));
  messageEl?.addEventListener("input", () => clearError(messageEl, errMsg));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = (nameEl?.value || "").trim();
    const tanggal = (dateEl?.value || "").trim();
    const pesan = (messageEl?.value || "").trim();
    const genderChecked = document.querySelector('input[name="jenisKelamin"]:checked');

    // Reset errors
    clearError(nameEl, errName);
    clearError(dateEl, errDate);
    clearError(messageEl, errMsg);

    let valid = true;

    if (nama.length < 2) {
      setError(nameEl, errName, "Nama wajib diisi (minimal 2 karakter).");
      valid = false;
    }

    // Date validation: tidak boleh kosong & tidak boleh di masa depan
    if (!tanggal) {
      setError(dateEl, errDate, "Tanggal lahir wajib diisi.");
      valid = false;
    } else {
      const selected = new Date(tanggal + "T00:00:00");
      const now = new Date();
      now.setHours(0,0,0,0);
      if (selected > now) {
        setError(dateEl, errDate, "Tanggal lahir tidak boleh melebihi hari ini.");
        valid = false;
      }
    }

    if (pesan.length < 5) {
      setError(messageEl, errMsg, "Pesan wajib diisi (minimal 5 karakter).");
      valid = false;
    }

    if (!genderChecked) {
      // kalau mau, bisa bikin error khusus gender, tapi mockup tidak ada.
      alert("Pilih jenis kelamin terlebih dahulu.");
      valid = false;
    }

    if (!valid) return;

    const jenisKelamin = genderChecked.value;

    // Tampilkan hasil ke box kanan (mockup)
    const nowStr = formatDateTime(new Date());
    if (currentTimeEl) currentTimeEl.textContent = nowStr;

    const output =
`Current time: ${nowStr}

Nama: ${nama}
Tanggal Lahir: ${tanggal}
Jenis Kelamin: ${jenisKelamin}
Pesan: ${pesan}`;

    if (resultPre) resultPre.textContent = output;

    // Simpan nama ke localStorage untuk greeting Home
    localStorage.setItem("profile_name", nama);

    // Optional: reset pesan saja, biar enak demo
    // form.reset();  // kalau mau reset semua
    messageEl.value = "";
  });
});
