// Builder Pattern Implementation
class Pizza {
  constructor() {
    this.base = null;
    this.molho = null;
    this.queijo = null;
    this.toppings = [];
    this.tamanho = null;
  }

  show() {
    console.log("Pizza:", {
      base: this.base,
      molho: this.molho,
      queijo: this.queijo,
      toppings: this.toppings,
      tamanho: this.tamanho
    });
  }
}

class PizzaBuilder {
  constructor() {
    this.pizza = new Pizza();
  }

  setBase(tipo) {
    this.pizza.base = tipo;
    return this;
  }

  setMolho(tipo) {
    this.pizza.molho = tipo;
    return this;
  }

  setQueijo(tipo) {
    this.pizza.queijo = tipo;
    return this;
  }

  addTopping(topping) {
    this.pizza.toppings.push(topping);
    return this;
  }

  setTamanho(tamanho) {
    this.pizza.tamanho = tamanho;
    return this;
  }

  build() {
    return this.pizza;
  }
}

// Demonstração do Builder Pattern
console.log("=== Builder Pattern Demo ===");

// Pizza Margherita
const margherita = new PizzaBuilder()
  .setBase("fina")
  .setMolho("tomate")
  .setQueijo("mozzarella")
  .setTamanho("média")
  .build();

console.log("Pizza Margherita:");
margherita.show();

// Pizza Personalizada
const pizzaPersonalizada = new PizzaBuilder()
  .setBase("grossa")
  .setMolho("barbecue")
  .setQueijo("cheddar")
  .addTopping("bacon")
  .addTopping("cebola")
  .addTopping("pimentão")
  .setTamanho("grande")
  .build();

console.log("\nPizza Personalizada:");
pizzaPersonalizada.show();

// Pizza Vegetariana
const vegetariana = new PizzaBuilder()
  .setBase("integral")
  .setMolho("tomate")
  .setQueijo("vegano")
  .addTopping("tomate")
  .addTopping("rucula")
  .addTopping("azeitona")
  .setTamanho("pequena")
  .build();

console.log("\nPizza Vegetariana:");
vegetariana.show();