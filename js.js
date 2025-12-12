let a = document.getElementById("przycisk");
let b = document.getElementById("element_div");
let c = document.getElementById("element_span");
let d = document.getElementById("opis");

document.getElementById("element_div").addEventListener("click", function(){
d.innerHTML = this.id
});

document.getElementById("przycisk").addEventListener("click", function(){
d.innerHTML = this.id
});

document.getElementById("element_span").addEventListener("click", function(){
d.innerHTML = this.id
});