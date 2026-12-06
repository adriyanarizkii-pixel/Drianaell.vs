const btnSapa = document.getElementById("btn-sapa");
const statusPesan = document.getElementById("status-pesan");

btnSapa.addEventListener("click", () => {
  statusPesan.textContent = "Website statis berjalan normal di peramban.";
});
