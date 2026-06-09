/**
 * Servicio ParadaServicio
 * Encapsula todas las llamadas HTTP a la API de paradas.
 * URL base: http://localhost:8080/api/paradas/
 */
class ParadaServicio {

    constructor($http) {
        this.$http = $http;
        this.urlBase = 'http://localhost:8080/api/paradas/';
    }

    listarTodas() {
        return this.$http.get(this.urlBase);
    }

    listarPorRuta(idRuta) {
        return this.$http.get(this.urlBase + 'ruta/' + idRuta);
    }

    obtenerPorId(id) {
        return this.$http.get(this.urlBase + id);
    }

    crear(parada) {
        return this.$http.post(this.urlBase, parada);
    }

    actualizar(parada) {
        return this.$http.put(this.urlBase, parada);
    }

    eliminar(id) {
        return this.$http.delete(this.urlBase + id);
    }
}
