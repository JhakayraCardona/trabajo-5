/**
 * Modelo Ruta
 * Representa una ruta turística perteneciente a una ciudad.
 */
class Ruta {
    constructor(id, nombre, idTipo, idCiudad, descripcion = '', nombreTipo = '') {
        this.id          = id;
        this.nombre      = nombre;
        this.idTipo      = idTipo;
        this.idCiudad    = idCiudad;
        this.descripcion = descripcion;
        this.nombreTipo  = nombreTipo;
    }

    static desdeJson(json) {
        return new Ruta(
            json.id,
            json.nombre,
            json.idTipo,
            json.idCiudad,
            json.descripcion || '',
            json.tipo ? json.tipo.nombre : (json.nombreTipo || '')
        );
    }
}
