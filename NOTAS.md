### ¿Cuándo es contraproducente crear un índice? (pista: piensa en tablas con muchas escrituras).

- Los indices ocupan espacio, y si hay tablas con muchos INSERT, se realentiza la base de datos.

### ¿Qué diferencia hay entre RANK() y DENSE_RANK()? Pon un ejemplo con los datos de la base de datos.

- AL hacer un RANK(), si hay dos valores iguales, el consiguiente daría un salto, por ejemplo, si hay dos peliculas con la misma nota, ambas se posicionarias con rankin 1, mientras que la consiguiente pasaría a ser la tercera en el ranking, hay un salto. Cuando se hace DENSE_RANK() no pasaría esto.

### ¿Por qué el trigger usa AFTER INSERT OR UPDATE OR DELETE en lugar de BEFORE?

- Porque, como es lógico, primero debe esperar a que se realicen los cambios para poder actuar en consecuencia.
