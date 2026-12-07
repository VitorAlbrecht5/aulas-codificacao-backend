import { MongoClient } from "mongodb";

const cliente = new MongoClient(process.env.MONGODB_URI);
await cliente.connect();
console.log(" Conectado ao MongoDB");

const produtos = cliente.db('loja').collection("produtos");
await produtos.insertOne({ nome: "Capacete", preco: 45 });
console.log(await produtos.find().toArray());
await cliente.close();
