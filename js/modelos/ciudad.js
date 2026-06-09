/**
 * Modelo Ciudad
 * Representa una ciudad con su país asociado.
 */
class Ciudad {
    constructor(id, nombre, idPais, longitud, latitud, nombrePais = '') {
        this.id        = id;
        this.nombre    = nombre;
        this.idPais    = idPais;
        this.longitud  = longitud;
        this.latitud   = latitud;
        this.nombrePais = nombrePais;
    }

    static desdeJson(json) {
        return new Ciudad(
            json.id,
            json.nombre,
            json.idPais,
            json.longitud,
            json.latitud,
            json.pais ? json.pais.nombre : (json.nombrePais || '')
        );
    }
}
