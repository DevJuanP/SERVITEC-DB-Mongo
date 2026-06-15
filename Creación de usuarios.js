// 1. Crear y usar la nueva base de datos del proyecto
use servitec;

// 2. Limpiar la colección si ya existía (para evitar duplicados al probar)
db.usuarios.drop();

// 3. Insertar los usuarios de prueba con sus contraseñas encriptadas
/* este es el admin:
"correo": "admin@a.com",
"password": "123"
*/
db.usuarios.insertMany([
  {
    nombre : "Juan Admin",
    correo : "admin@a.com",
    password : "$2b$10$wT0pbPEPh5FpGLKTu0bC8.3YkZw8uKfYJz9RMP4alYDk1O/44oZcG",
    rol : "admin",
    activo : true,
    fechaRegistro : ISODate("2026-06-14T07:59:44.501+0000")
  },
  {
    nombre: "Carlos Mendoza",
    correo: "carlos.tecnico@servitec.com",
    password: "$2b$10$9K2zFfM3C7fUe8mXW3r1O.7Z2Qn7x5dK89b6.CxVzWv9Z3r4wM7", // Equivale a: tecnico2026
    rol: "cliente",
    activo: true,
    fechaRegistro: new Date()
  }
]);

// 4. Verificar que se hayan guardado correctamente
db.usuarios.find().pretty();