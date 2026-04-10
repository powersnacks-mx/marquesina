document.addEventListener('DOMContentLoaded', () => {
    // Definimos los datos
    const info = {
        alumno: "SEBASTIAN SUAREZ GARRIDO",
        docente: "GASPARIANO REYES FELIX JONATHAN",
        materia: "TECNOLOGIA DE LA INFORMACION",
        campus: "CAMPUS TEXCOCO"
    };

    // Los asignamos a los elementos (por si necesitas cambiarlos luego)
    document.getElementById('alumno').textContent = info.alumno;
    document.getElementById('docente').textContent = info.docente;
    document.getElementById('materia').textContent = info.materia;
    document.getElementById('campus').textContent = info.campus;

    console.log("Portada de " + info.alumno + " cargada con éxito.");
});