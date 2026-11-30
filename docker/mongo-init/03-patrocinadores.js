db = db.getSiblingDB("test");

function animal(nome) {
  return db.animals.findOne({ name: nome })._id.str;
}

db.sponsors.insertMany([
  {
    name: "Jardim Zoológico de Lisboa",
    type: "Empresa",
    logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Paw-print.svg?width=200",
    email: "patrocinios@zoo-exemplo.pt",
    animals: [animal("cão"), animal("gato"), animal("cavalo")],
    active: true
  },
  {
    name: "Maria Santos",
    type: "Particular",
    logo: "",
    email: "maria.santos@exemplo.pt",
    animals: [animal("gato")],
    active: true
  },
  {
    name: "Natura Seguros, S.A.",
    type: "Empresa",
    logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Green_leaf.svg?width=200",
    email: "contacto@natura-exemplo.pt",
    animals: [animal("pardal"), animal("cavalo")],
    active: true
  }
]);
