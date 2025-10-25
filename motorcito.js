let licuadoraEncendida = false;
let sonidoBoton = document.getElementById("blender-button-sonido");
let sonidoLicuadora = document.getElementById("blender-sonido");
let licuadora = document.getElementById("blender");

function controlarLicuadora() {
    sonidoBoton.play();

    if (!licuadoraEncendida) {
        licuadoraEncendida = true;
        licuadora.classList.add("active");
        sonidoLicuadora.play();
    } else {
        licuadoraEncendida = false;
        licuadora.classList.remove("active");
        sonidoLicuadora.pause();
        sonidoLicuadora.currentTime = 0;
    }
}