let kategori = new URLSearchParams(location.search).get("kategori");
let bolumler = ["emlak" , "otomativ" , "ikinciel"];

if (bolumler.includes(kategori)) {
    for(let i=0;i<bolumler.length;i++){
        let id = bolumler[i]
        let bolum = document.getElementById(id);

        if (id === kategori){
            bolum.style.display = "block";
        }
        else{
            bolum.style.display = "none";
        }
    }
}