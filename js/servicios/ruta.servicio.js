/**
 * Servicio RutaServicio
 * Encapsula todas las llamadas HTTP a la API de rutas.
 * URL base: http://localhost:8080/api/rutas/
 */
class RutaServicio {

    constructor($http) {
        this.$http = $http;
        this.urlBase = 'http://localhost:8080/api/rutas/';
    }

    listarTodas() {
        return this.$http.get(this.urlBase);
    }

    listarPorCiudad(idCiudad) {
        return this.$http.get(this.urlBase + 'ciudad/' + idCiudad);
    }

    obtenerPorId(id) {
        return this.$http.get(this.urlBase + id);
    }

    crear(ruta) {
        return this.$http.post(this.urlBase, ruta);
    }

    actualizar(ruta) {
        return this.$http.put(this.urlBase, ruta);
    }

    eliminar(id) {
        return this.$http.delete(this.urlBase + id);
    }
}
