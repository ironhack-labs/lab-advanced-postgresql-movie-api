¿Cuándo es contraproducente crear un índice?

Crear un índice puede ser contraproducente cuando la tabla recibe muchas escrituras, es decir, muchos INSERT, UPDATE o DELETE.

Esto pasa porque cada vez que se modifica una fila, PostgreSQL también tiene que actualizar los índices relacionados con esa tabla. Por tanto, aunque los índices ayudan mucho a buscar datos más rápido, también pueden hacer que las operaciones de escritura sean más lentas.

También puede ser innecesario crear índices en tablas muy pequeñas, porque PostgreSQL puede leer toda la tabla muy rápido sin necesidad de usar un índice. 


¿Qué diferencia hay entre RANK() y DENSE_RANK()?

La diferencia principal es como tratan los empates.

RANK() deja huecos en la numeración cuando hay empates.

Por ejemplo, si varias películas tienen la misma nota, podrían quedar así:

1
2
2
4

por lo que comparten la posición 2, pero la siguiente pasa directamente a la posición 4.

En cambio, DENSE_RANK() no deja huecos.

Con DENSE_RANK(), el resultado sería:

1
2
2
3

Es decir, dos películas pueden compartir la posición 2, pero la siguiente continúa como posición 3.

En este lab, RANK() se usa para crear rankings por género. Si varias películas tienen la misma nota dentro del mismo género, comparten posición. Con RANK() puede haber saltos en el ranking, mientras que con DENSE_RANK() el ranking queda más compacto.

Por ejemplo, si dentro de Ciencia Ficción dos películas tienen nota 8.0, con RANK() podrían compartir la misma posición y la siguiente saltaría un número. Con DENSE_RANK(), la siguiente posición continuaría sin saltos.

¿Por qué el trigger usa AFTER INSERT OR UPDATE OR DELETE en lugar de BEFORE?

El trigger usa AFTER porque queremos registrar el cambio después de que la operación haya ocurrido correctamente.

Esto tiene sentido para una tabla de auditoría, porque la idea es guardar cambios reales. Si usamos BEFORE, el trigger se ejecutaría antes de que PostgreSQL termine la operación. Si luego la operación falla, podríamos estar registrando algo que realmente no llegó a pasar.

Con AFTER INSERT, registramos una película cuando ya se ha insertado.

Con AFTER UPDATE, registramos el estado anterior y el nuevo estado cuando la actualización ya se ha aplicado.

Con AFTER DELETE, registramos los datos de la película eliminada cuando ya se ha borrado.

En este caso, como no queremos modificar los datos antes de guardarlos, sino simplemente dejar constancia de lo que ha pasado, AFTER es más adecuado que BEFORE.

BEFORE tendría más sentido si quisiéramos validar o modificar datos antes de insertarlos o actualizarlos. Por ejemplo, cambiar automáticamente un texto a mayúsculas antes de guardarlo. Pero para auditoría, lo lógico es registrar el resultado final de la operación.