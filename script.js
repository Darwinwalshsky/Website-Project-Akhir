console.log("PROJECT AKHIR");
if(!sessionStorage.getItem("welcomeShown")){
    alert("Selamat datang di Website Profil Siswa!");
    sessionStorage.setItem("welcomeShown","true");
}
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow =
        "0 10px 25px rgba(180,0,0,0.2)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.boxShadow =
        "0 10px 20px rgba(0,0,0,0.06)";
    });
});