const express = require('express')
const router = express.Router()
const verificarToken = require('../middleware/verificarToken')
const verificarRol = require('../middleware/verificarRol')
const {
  obtenerPeliculas,
  obtenerPelicula,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula,
  obtenerResenas,
  crearResena,
  estadisticasDirectores,
  estadisticasGeneros
} = require('../controllers/peliculaController')

// Rutas públicas
router.get('/', obtenerPeliculas)
router.get('/:id', obtenerPelicula)
router.get('/:id/resenas', obtenerResenas)

// Rutas de estadísticas
router.get('/estadisticas/directores', estadisticasDirectores)
router.get('/estadisticas/generos', estadisticasGeneros)

// Rutas protegidas: cualquier usuario autenticado
router.post('/', verificarToken, crearPelicula)
router.post('/:id/resenas', verificarToken, crearResena)

// Rutas protegidas: solo admin
router.put('/:id', verificarToken, verificarRol('admin'), actualizarPelicula)
router.delete('/:id', verificarToken, verificarRol('admin'), eliminarPelicula)

module.exports = router