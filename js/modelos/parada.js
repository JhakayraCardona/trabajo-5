/**
 * Modelo Parada
 * Representa una parada dentro de una ruta turística.
 */
class Parada {
    constructor(id, nombre, orden, idRuta, longitud, latitud, tiempo, descripcion = '') {
        this.id          = id;
        this.nombre      = nombre;
        this.orden       = orden;
        this.idRuta      = idRuta;
        this.longitud    = longitud;
        this.latitud     = latitud;
        this.tiempo      = tiempo;
        this.descripcion = descripcion;
    }

    static desdeJson(json) {
        return new Parada(
            json.id,
            json.nombre,
            json.orden,
            json.idRuta,
            json.longitud,
            json.latitud,
            json.tiempo,
            json.descripcion || ''
        );
    }
}
