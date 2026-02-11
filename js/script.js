document.getElementById("btnCalcular").addEventListener("click", calcular);

function calcular() {
    const monto = parseFloat(document.getElementById("monto").value);
    const tasa = parseFloat(document.getElementById("tasa").value);
    const meses = parseInt(document.getElementById("meses").value);
    const resultado = document.getElementById("resultado");

    // Validación
    if (isNaN(monto) || isNaN(tasa) || isNaN(meses) || monto <= 0 || tasa <= 0 || meses <= 0) {
        resultado.className = "alert alert-danger";
        resultado.textContent = "Por favor complete todos los campos correctamente.";
        resultado.classList.remove("d-none");
        return;
    }

    // Cálculos del préstamo
    const interes = monto * (tasa / 100) * (meses / 12);
    const total = monto + interes;
    const cuota = total / meses;

    // Mostrar resultado
    resultado.className = "alert alert-success";
    resultado.innerHTML = `
        <strong>Resultado del préstamo</strong><br>
        Interés total: <b>$${interes.toFixed(2)}</b><br>
        Total a pagar: <b>$${total.toFixed(2)}</b><br>
        Cuota mensual: <b>$${cuota.toFixed(2)}</b>
    `;
    resultado.classList.remove("d-none");
}

const btnColor = document.getElementById("btnColor");
const colorPicker = document.getElementById("colorPicker");
const colorBox = document.getElementById("colorBox");

btnColor.addEventListener("click", () => {
    colorPicker.click();
});

colorPicker.addEventListener("input", () => {
    colorBox.style.backgroundColor = colorPicker.value;
});

colorBox.addEventListener("click", () => {
    colorPicker.click();
});
7
