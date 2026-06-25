use servitec;

// Limpiar colecciones previas si existen
db.categorias.drop();
db.subcategorias.drop();
db.productos.drop();

// 1. Insertar Categorías
db.categorias.insertMany([
  {
    "_id": 1,
    "name": "laptops"
  },
  {
    "_id": 2,
    "name": "pc"
  },
  {
    "_id": 3,
    "name": "componentes"
  }
]);

db.subcategorias.insertMany([
  {
    "_id": 101,
    "name": "gaming",
    "categoriaId": 1
  },
  {
    "_id": 102,
    "name": "otras",
    "categoriaId": 1
  },
  {
    "_id": 103,
    "name": "combos",
    "categoriaId": 2
  },
  {
    "_id": 104,
    "name": "profesional",
    "categoriaId": 2
  },
  {
    "_id": 105,
    "name": "oficinas",
    "categoriaId": 2
  },
  {
    "_id": 106,
    "name": "monitores",
    "categoriaId": 3
  },
  {
    "_id": 107,
    "name": "cases",
    "categoriaId": 3
  },
  {
    "_id": 108,
    "name": "mb",
    "categoriaId": 3
  },
  {
    "_id": 109,
    "name": "ram",
    "categoriaId": 3
  },
  {
    "_id": 110,
    "name": "cpus",
    "categoriaId": 3
  },
  {
    "_id": 111,
    "name": "memorias",
    "categoriaId": 3
  },
  {
    "_id": 112,
    "name": "otros",
    "categoriaId": 3
  }
]);

db.subcategorias.find({})


