/**
 * app.js — Módulo principal de la aplicación Rutas Turísticas
 *
 * Registra servicios, controladores y el controlador raíz (AppControlador)
 * que orquesta ciudades, rutas y paradas en una sola vista.
 */
angular.module('RutasTuristicas', [])

    /* ---- Servicios ---- */
    .service('ciudadServicio', ['$http', function ($http) { return new CiudadServicio($http); }])
    .service('rutaServicio',   ['$http', function ($http) { return new RutaServicio($http);   }])
    .service('paradaServicio', ['$http', function ($http) { return new ParadaServicio($http); }])

    /* ---- Controlador principal ---- */
    .controller('AppControlador', [
        '$scope', '$timeout', 'ciudadServicio', 'rutaServicio', 'paradaServicio',
        function ($scope, $timeout, ciudadServicio, rutaServicio, paradaServicio) {

            // Instanciar sub-controladores pasándoles el $scope compartido
            const ctrlCiudad  = new CiudadControlador($scope, ciudadServicio);
            const ctrlRuta    = new RutaControlador($scope, rutaServicio);
            const ctrlParada  = new ParadaControlador($scope, paradaServicio);

            /* =====================================================
               ESTADO INICIAL
               ===================================================== */
            $scope.ciudades           = [];
            $scope.rutas              = [];
            $scope.paradas            = [];
            $scope.ciudadSeleccionada = null;
            $scope.rutaSeleccionada   = null;

            $scope.formRutaVisible    = false;
            $scope.formParadaVisible  = false;
            $scope.formRuta           = {};
            $scope.formParada         = {};
            $scope.modoEdicionRuta    = false;   // false = crear, true = editar
            $scope.modoEdicionParada  = false;

            $scope.mensaje     = '';
            $scope.tipoMensaje = '';

            let mapaLeaflet     = null;   // instancia de Leaflet
            let marcadoresMapa  = [];     // marcadores actuales del mapa

            /* =====================================================
               UTILIDAD: NOTIFICACIONES
               ===================================================== */
            $scope.mostrarMensaje = (texto, tipo) => {
                $scope.mensaje     = texto;
                $scope.tipoMensaje = tipo;  // 'exito' | 'error'
                $timeout(() => { $scope.mensaje = ''; }, 3000);
            };

            /* =====================================================
               CIUDADES
               ===================================================== */
            $scope.seleccionarCiudad = (ciudad) => {
                $scope.ciudadSeleccionada = ciudad;
                $scope.rutaSeleccionada   = null;
                $scope.rutas              = [];
                $scope.paradas            = [];
                $scope.formRutaVisible    = false;
                $scope.formParadaVisible  = false;
                limpiarMapa();
                ctrlRuta.cargarRutasPorCiudad(ciudad.id);
            };

            /* =====================================================
               RUTAS — Formulario
               ===================================================== */
            $scope.mostrarFormRuta = () => {
                $scope.modoEdicionRuta = false;
                $scope.formRuta        = {};
                $scope.formRutaVisible = true;
            };

            $scope.editarRuta = (ruta) => {
                $scope.modoEdicionRuta = true;
                $scope.formRuta        = {
                    id:          ruta.id,
                    nombre:      ruta.nombre,
                    idTipo:      ruta.idTipo,
                    idCiudad:    ruta.idCiudad,
                    descripcion: ruta.descripcion
                };
                $scope.formRutaVisible = true;
            };

            $scope.cancelarFormRuta = () => {
                $scope.formRutaVisible = false;
                $scope.formRuta        = {};
            };

            $scope.guardarRuta = () => {
                const datos = {
                    nombre:      $scope.formRuta.nombre,
                    idTipo:      $scope.formRuta.idTipo,
                    idCiudad:    $scope.ciudadSeleccionada.id,
                    descripcion: $scope.formRuta.descripcion || ''
                };

                if (!datos.nombre || !datos.idTipo) {
                    $scope.mostrarMensaje('Complete los campos obligatorios (nombre y tipo).', 'error');
                    return;
                }

                const promesa = $scope.modoEdicionRuta
                    ? ctrlRuta.actualizarRuta({ ...datos, id: $scope.formRuta.id })
                    : ctrlRuta.crearRuta(datos);

                promesa
                    .then(() => {
                        $scope.mostrarMensaje(
                            $scope.modoEdicionRuta ? 'Ruta actualizada.' : 'Ruta creada.',
                            'exito'
                        );
                        $scope.cancelarFormRuta();
                        ctrlRuta.cargarRutasPorCiudad($scope.ciudadSeleccionada.id);
                    })
                    .catch(() => {
                        $scope.mostrarMensaje('Error al guardar la ruta.', 'error');
                    });
            };

            $scope.eliminarRuta = (id) => {
                if (!confirm('¿Eliminar esta ruta?')) return;
                ctrlRuta.eliminarRuta(id)
                    .then(() => {
                        $scope.mostrarMensaje('Ruta eliminada.', 'exito');
                        if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === id) {
                            $scope.rutaSeleccionada = null;
                            $scope.paradas          = [];
                            limpiarMapa();
                        }
                        ctrlRuta.cargarRutasPorCiudad($scope.ciudadSeleccionada.id);
                    })
                    .catch(() => {
                        $scope.mostrarMensaje('Error al eliminar la ruta.', 'error');
                    });
            };

            /* =====================================================
               RUTAS — Selección
               ===================================================== */
            $scope.seleccionarRuta = (ruta) => {
                $scope.rutaSeleccionada  = ruta;
                $scope.paradas           = [];
                $scope.formParadaVisible = false;
                limpiarMapa();
                ctrlParada.cargarParadasPorRuta(ruta.id);
            };

            /* =====================================================
               PARADAS — Formulario
               ===================================================== */
            $scope.mostrarFormParada = () => {
                $scope.modoEdicionParada = false;
                $scope.formParada        = {};
                $scope.formParadaVisible = true;
            };

            $scope.editarParada = (parada) => {
                $scope.modoEdicionParada = true;
                $scope.formParada        = {
                    id:          parada.id,
                    nombre:      parada.nombre,
                    orden:       parada.orden,
                    idRuta:      parada.idRuta,
                    latitud:     parada.latitud,
                    longitud:    parada.longitud,
                    tiempo:      parada.tiempo,
                    descripcion: parada.descripcion
                };
                $scope.formParadaVisible = true;
            };

            $scope.cancelarFormParada = () => {
                $scope.formParadaVisible = false;
                $scope.formParada        = {};
            };

            $scope.guardarParada = () => {
                const datos = {
                    nombre:      $scope.formParada.nombre,
                    orden:       $scope.formParada.orden,
                    idRuta:      $scope.rutaSeleccionada.id,
                    latitud:     $scope.formParada.latitud,
                    longitud:    $scope.formParada.longitud,
                    tiempo:      $scope.formParada.tiempo,
                    descripcion: $scope.formParada.descripcion || ''
                };

                if (!datos.nombre || datos.orden === undefined || datos.orden === null) {
                    $scope.mostrarMensaje('Complete los campos obligatorios (nombre y orden).', 'error');
                    return;
                }

                const promesa = $scope.modoEdicionParada
                    ? ctrlParada.actualizarParada({ ...datos, id: $scope.formParada.id })
                    : ctrlParada.crearParada(datos);

                promesa
                    .then(() => {
                        $scope.mostrarMensaje(
                            $scope.modoEdicionParada ? 'Parada actualizada.' : 'Parada creada.',
                            'exito'
                        );
                        $scope.cancelarFormParada();
                        ctrlParada.cargarParadasPorRuta($scope.rutaSeleccionada.id);
                    })
                    .catch(() => {
                        $scope.mostrarMensaje('Error al guardar la parada.', 'error');
                    });
            };

            $scope.eliminarParada = (id) => {
                if (!confirm('¿Eliminar esta parada?')) return;
                ctrlParada.eliminarParada(id)
                    .then(() => {
                        $scope.mostrarMensaje('Parada eliminada.', 'exito');
                        ctrlParada.cargarParadasPorRuta($scope.rutaSeleccionada.id);
                    })
                    .catch(() => {
                        $scope.mostrarMensaje('Error al eliminar la parada.', 'error');
                    });
            };

            /* =====================================================
               MAPA LEAFLET
               ===================================================== */
            $scope.actualizarMapa = () => {
                const paradas = $scope.paradas
                    .slice()
                    .sort((a, b) => a.orden - b.orden)
                    .filter(p => p.latitud && p.longitud);

                if (paradas.length === 0) {
                    limpiarMapa();
                    return;
                }

                // Esperar a que AngularJS actualice el DOM antes de inicializar Leaflet
                $timeout(() => {
                    const contenedor = document.getElementById('mapa');
                    if (!contenedor) return;

                    // Destruir instancia anterior para evitar conflictos
                    if (mapaLeaflet) {
                        mapaLeaflet.remove();
                        mapaLeaflet = null;
                    }

                    // Centrar en la primera parada
                    const centro = [paradas[0].latitud, paradas[0].longitud];

                    mapaLeaflet = L.map('mapa').setView(centro, 14);

                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    }).addTo(mapaLeaflet);

                    marcadoresMapa = [];

                    // Agregar marcadores numerados por orden
                    paradas.forEach(parada => {
                        const icono = L.divIcon({
                            className: '',
                            html: `<div style="
                                background:#e53935;color:white;border-radius:50%;
                                width:28px;height:28px;display:flex;
                                align-items:center;justify-content:center;
                                font-weight:700;font-size:13px;
                                box-shadow:0 2px 6px rgba(0,0,0,0.4);">
                                ${parada.orden}
                            </div>`,
                            iconSize: [28, 28],
                            iconAnchor: [14, 14]
                        });

                        const marcador = L.marker([parada.latitud, parada.longitud], { icon: icono })
                            .addTo(mapaLeaflet)
                            .bindPopup(`
                                <strong>${parada.nombre}</strong><br>
                                Orden: ${parada.orden}<br>
                                Tiempo: ${parada.tiempo} min<br>
                                ${parada.descripcion}
                            `);

                        marcadoresMapa.push(marcador);
                    });

                    // Dibujar línea que conecta las paradas en orden
                    if (paradas.length > 1) {
                        const puntos = paradas.map(p => [p.latitud, p.longitud]);
                        L.polyline(puntos, { color: '#1565c0', weight: 3, dashArray: '6,4' })
                            .addTo(mapaLeaflet);
                    }

                    // Ajustar zoom para mostrar todos los marcadores
                    const bounds = L.latLngBounds(paradas.map(p => [p.latitud, p.longitud]));
                    mapaLeaflet.fitBounds(bounds, { padding: [40, 40] });

                }, 100);
            };

            function limpiarMapa() {
                if (mapaLeaflet) {
                    mapaLeaflet.remove();
                    mapaLeaflet    = null;
                    marcadoresMapa = [];
                }
            }

            /* =====================================================
               INICIALIZACIÓN
               ===================================================== */
            ctrlCiudad.cargarCiudades();
        }
    ]);
