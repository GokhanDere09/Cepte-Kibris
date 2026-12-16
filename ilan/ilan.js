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

let liste = document.getElementById("liste");

for(let i=0; i < window.veriler.length;i++){
    let ilan = veriler[i];

    liste.innerHTML += `
            <li class="ilankart">
                <img src="../logo.png">
                <div class="ilanbilgi">
                    <h4>${ilan.title}</h4>
                    <p>${ilan.city}</p>
                    <span>${ilan.price} ${ilan.currency}</span>
                </div>
            </li>
        `
}
