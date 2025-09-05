document.getElementById("sendBtn")?.addEventListener("click", () => {
  const target = document.getElementById("target").value.trim();
  const bugType = document.getElementById("bug-type").value;

  if (!target) {
    alert("Masukkan nomor target!");
    return;
  }

  fetch("/api/crash", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target, bugType })
  })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => alert("❌ Gagal mengirim bug!"));
});