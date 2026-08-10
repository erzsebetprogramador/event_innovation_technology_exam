1. Ambigüedades detectadas
1.	Accesos: ¿Quiénes tendrán acceso al sistema? (solo estudiantes y jueces, o también público externo).
2.	Módulos indispensables: ¿Cuáles son obligatorios para la primera versión? (equipos, proyectos, evaluaciones, ventas, etc.).
3.	Manipulación de proyectos y evaluaciones: ¿Solo jueces y mentores pueden modificar, o también los estudiantes pueden actualizar entregas después de enviarlas?
4.	Agente de IA: ¿Qué funciones específicas tendrá? (asistencia técnica, soporte administrativo, evaluación automática, chat de ayuda).
5.	Repositorio: ¿Será un repositorio centralizado de la universidad o cada equipo tendrá su propio espacio?
2. Requisitos funcionales y no funcionales
Funcionales
1.	Registro y administración de equipos participantes.
2.	Asignación de mentores a cada equipo.
3.	Gestión de desafíos y entregas de proyectos.
4.	Evaluación de proyectos por jueces con criterios definidos.
5.	Módulo de ventas de entradas o merchandising del evento.
No funcionales
1.	Tiempo de respuesta menor a 3 segundos por transacción.
2.	Escalabilidad para soportar hasta 500 usuarios concurrentes.
3.	Seguridad en el manejo de datos (roles, permisos, cifrado).
4.	Interfaz intuitiva y adaptable a dispositivos móviles.
5.	Disponibilidad mínima del 99% durante el evento.
 3. Escenarios (GIVEN — WHEN — THEN)
Caso exitoso
•	GIVEN un equipo registrado con mentor asignado.
•	WHEN entrega su proyecto dentro del plazo.
•	THEN el sistema confirma la recepción y habilita la evaluación por jueces.
Caso de error
•	GIVEN un juez intenta evaluar un proyecto.
•	WHEN el sistema no encuentra la entrega porque fue subida en formato incorrecto.
•	THEN se muestra un mensaje de error y se solicita nueva entrega.
Caso límite
•	GIVEN dos equipos intentan registrar simultáneamente el mismo nombre de equipo.
•	WHEN ambos envían la solicitud.
•	THEN solo el primero es aceptado y el segundo recibe mensaje de “Nombre ya registrado”.
 4. Tareas que podrían automatizarse con IA
•	Registro automático de equipos según cantidad de participantes.
•	Asignación de mentores en función de disponibilidad y especialidad.
•	Generación de desafíos estandarizados y seguimiento del proceso.
•	Verificación de plagios en entregas según parámetros definidos.
Tareas que deben seguir siendo responsabilidad de los organizadores
•	Revisión cualitativa de las entregas (aspectos creativos y originales).
•	Asignación y modificación de punteo final.
•	Resolución de conflictos entre equipos, jueces y mentores.
