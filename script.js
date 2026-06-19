const images = [
    "imgazul.png",
    "rojo.png",
    "verde.png",
    "negro.png"
];

function changeColor(index) {

    document.getElementById("mainImage").src = images[index];
    document.getElementById("modalImage").src = images[index];

    document.querySelectorAll(".color-option").forEach((element, i) => {
        element.classList.toggle("active", i === index);
    });
}

function showModal() {

    const modal = new bootstrap.Modal(
        document.getElementById("carModal")
    );

    modal.show();
}

function buyCar() {

    const version =
        document.getElementById("versionSelect").value;

    if (version === "Selecciona Versión") {

        alert("Por favor selecciona una versión.");
        return;
    }

    alert(
`🚗 ¡Compra simulada exitosa!

Modelo: IA SECCIÓN 710
Versión: ${version}
Precio: $89,999 USD

(Proyecto Académico)`
    );
}

window.onload = () => {

    document
        .querySelector(".color-option")
        .classList.add("active");
};