/**
 * Controlador de Rutas
 * Gestiona el CRUD de rutas para la ciudad seleccionada.
 */
class RutaControlador {

    constructor($scope, rutaServicio) {
        this.$scope       = $scope;
        this.rutaServicio = rutaServicio;
    }

    cargarRutasPorCiudad(idCiudad) {
        this.rutaServicio.listarPorCiudad(idCiudad)
            .then(respuesta => {
                this.$scope.rutas = respuesta.data.map(r => Ruta.desdeJson(r));
            })
            .catch(() => {
                this.$scope.mostrarMensaje('Error al cargar rutas.', 'error');
            });
    }

    crearRuta(datosRuta) {
        return this.rutaServicio.crear(datosRuta);
    }

    actualizarRuta(datosRuta) {
        return this.rutaServicio.actualizar(datosRuta);
    }

    eliminarRuta(id) {
        return this.rutaServicio.eliminar(id);
    }
}
