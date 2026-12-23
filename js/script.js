
const btnDHCP = document.getElementById("btnDHCP");
const dhcpEstado = document.getElementById("dhcpEstado");
const dhcpDescripcion = document.getElementById("dhcpDescripcion");

const etapasDHCP = [
    {
        titulo: "1. DHCP Discover",
        descripcion:
            "El dispositivo busca un servidor DHCP disponible en la red."
    },
    {
        titulo: "2. DHCP Offer",
        descripcion:
            "El servidor DHCP ofrece una dirección IP al dispositivo."
    },
    {
        titulo: "3. DHCP Request",
        descripcion:
            "El dispositivo solicita utilizar la dirección IP ofrecida."
    },
    {
        titulo: "4. DHCP Acknowledgment",
        descripcion:
            "El servidor confirma la asignación de la dirección IP."
    }
];

let etapaActual = 0;

btnDHCP.addEventListener("click", function () {

    if (etapaActual < etapasDHCP.length) {

        dhcpEstado.textContent =
            etapasDHCP[etapaActual].titulo;

        dhcpDescripcion.textContent =
            etapasDHCP[etapaActual].descripcion;

        etapaActual++;

        if (etapaActual === etapasDHCP.length) {
            btnDHCP.textContent = "Reiniciar simulación";
        } else {
            btnDHCP.textContent = "Siguiente etapa";
        }

    } else {

        etapaActual = 0;

        dhcpEstado.textContent = "Sistema preparado";

        dhcpDescripcion.textContent =
            "Presiona el botón para comenzar nuevamente.";

        btnDHCP.textContent = "Iniciar simulación";
    }

});
