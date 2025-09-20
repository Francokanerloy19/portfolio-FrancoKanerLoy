function notificar() {
    var Nombre = document.getElementById("txtNombre").value;
    var celular = parseInt(document.getElementById("txtTelefono").value);
    var correo = document.getElementById("txtMail").value;
        // Validación de número (solo dígitos)
        if (!/^\d+$/.test(celular)) {
            alert("El teléfono debe contener solo números.");
            return;
        }
    
        // Validación de correo básica
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            alert("El correo electrónico no es válido.");
            return;
        }
    alert("Muchas gracias por leer mi profolio "+ Nombre + ". Pronto me contactare con el mail: "+ correo + " o con el telefono: "+ celular)
    console.log("Datos del usuario: ");
    console.log("Nombre: "+Nombre);
    console.log("Telefono: "+celular);
    console.log("Correo: "+ correo);
}