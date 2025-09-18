// Singleton Pattern Implementation
class DatabaseConnection {
  constructor() {
    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }
    this.connectionString = null;
    this.isConnected = false;
    DatabaseConnection.instance = this;
  }

  connect(connectionString) {
    this.connectionString = connectionString;
    this.isConnected = true;
    console.log(`Conectado ao banco: ${connectionString}`);
  }

  disconnect() {
    this.isConnected = false;
    console.log("Desconectado do banco");
  }

  getStatus() {
    return {
      connectionString: this.connectionString,
      isConnected: this.isConnected
    };
  }
}

// Demonstração do Singleton
console.log("=== Singleton Pattern Demo ===");

const db1 = new DatabaseConnection();
db1.connect("mongodb://localhost:27017/myapp");

const db2 = new DatabaseConnection(); // Mesma instância!
console.log("db1 === db2:", db1 === db2); // true

console.log("Status db1:", db1.getStatus());
console.log("Status db2:", db2.getStatus()); // Mesmo status!

db2.connect("postgresql://localhost:5432/myapp"); // Modifica a mesma instância
console.log("Status após mudança:", db1.getStatus());