/**
 * Servicio CiudadServicio
 * Encapsula todas las llamadas HTTP a la API de ciudades.
 * URL base: http://localhost:8080/api/ciudades/
 */
class CiudadServicio {

    constructor($http) {
        this.$http = $http;
        this.urlBase = 'http://localhost:8080/api/ciudades/';
    }

    listarTodas() {
        return this.$http.get(this.urlBase);
    }

    obtenerPorId(id) {
        return this.$http.get(this.urlBase + id);
    }

    crear(ciudad) {
        return this.$http.post(this.urlBase, ciudad);
    }

    actualizar(ciudad) {
        return this.$http.put(this.urlBase, ciudad);
    }

    eliminar(id) {
        return this.$http.delete(this.urlBase + id);
    }
}
