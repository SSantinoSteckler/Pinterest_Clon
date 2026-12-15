# Arquitectura del frontend

El flujo actual de datos es `página/componente → store → adapter → service → API`.

- **Páginas y componentes** muestran datos y manejan interacciones. No conocen las rutas HTTP ni la forma de las respuestas del servidor.
- **Stores de Zustand** conservan el estado compartido y coordinan las acciones de la interfaz, como paginación, carga y actualización de listas. Para evitar renders innecesarios, los componentes deben seleccionar solo los campos que usan.
- **Adapters** convierten los datos entre la interfaz y el contrato de la API. También ofrecen funciones con nombres estables al resto del frontend.
- **Services** hacen las peticiones HTTP y traducen los errores de transporte. Los schemas validan las respuestas en los endpoints donde ya están definidos.
- **Tipos y schemas** describen los contratos usados en cada frontera. Si el formato de la API cambia, la conversión debe resolverse en el adapter o service.

No se crea un archivo de caso de uso para delegar una única llamada al adapter. Si una operación futura necesita reglas propias o coordinar varias fuentes de datos, puede tener una función específica con una responsabilidad clara. Los efectos de navegación y recarga pertenecen a la capa de interfaz o al store que inicia la acción.

Esta estructura conserva el frontend y permite cambiar el backend sin agregar una capa por cada endpoint.
