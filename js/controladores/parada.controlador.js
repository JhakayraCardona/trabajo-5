/**
 * Controlador de Paradas
 * Gestiona el CRUD de paradas para la ruta seleccionada.
 */
class ParadaControlador {

    constructor($scope, paradaServicio) {
        this.$scope         = $scope;
        this.paradaServicio = paradaServicio;
    }

    cargarParadasPorRuta(idRuta) {
        this.paradaServicio.listarPorRuta(idRuta)
            .then(respuesta => {
                this.$scope.paradas = respuesta.data.map(p => Parada.desdeJson(p));
                // Dibujar mapa después de cargar paradas
                this.$scope.actualizarMapa();
            })
            .catch(() => {
                this.$scope.mostrarMensaje('Error al cargar paradas.', 'error');
            });
    }

    crearParada(datosParada) {
        return this.paradaServicio.crear(datosParada);
    }

    actualizarParada(datosParada) {
        return this.paradaServicio.actualizar(datosParada);
    }

    eliminarParada(id) {
        return this.paradaServicio.eliminar(id);
    }
}
