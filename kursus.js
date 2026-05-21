function daftarKursus(namaKursus, biaya, durasi){

let user = JSON.parse(localStorage.getItem("userLogin"))


let data = JSON.parse(localStorage.getItem("kursus")) || []

let sudahDaftar = data.find(
    item => item.email === user.email && item.namaKursus === namaKursus
)

if(sudahDaftar){
    alert("Anda Sudah Mendaftar Kursus Ini")
    return
}

data.push({
    email: user.email,
    namaKursus: namaKursus,
    biaya: biaya,
    durasi: durasi
})

localStorage.setItem("kursus", JSON.stringify(data))

alert("Berhasil Mendaftar Kursus")

window.location.href="riwayat.html"

}