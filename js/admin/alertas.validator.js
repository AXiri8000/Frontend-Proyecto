export function validarAlerta(data) {
    if (!data.titulo || data.titulo.trim() === "") {
        return "El título es obligatorio";
    }
    if (!data.descripcion || data.descripcion.trim() === "") {
        return "La descripción es obligatoria";
    }
    return null; 
}