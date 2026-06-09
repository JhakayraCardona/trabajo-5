/**
 * Controlador de Ciudades
 * Gestiona la lista de ciudades y la selección activa.
 */
class CiudadControlador {

    constructor($scope, ciudadServicio) {
        this.$scope         = $scope;
        this.ciudadServicio = ciudadServicio;
    }

    cargarCiudades() {
        this.ciudadServicio.listarTodas()
            .then(respuesta => {
                this.$scope.ciudades = respuesta.data.map(c => Ciudad.desdeJson(c));
            })
            .catch(() => {
                this.$scope.mostrarMensaje('Error al cargar ciudades.', 'error');
            });
    }
}
