abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    printName(): void {
        console.log(this.name);
    }
}

class Cat extends Animal {
    makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log("gâu gâu");
    }
}

const cat = new Cat("Mèo Mun");
cat.printName();
cat.makeNoise();

const dog = new Dog("Cún Vàng");
dog.printName();
dog.makeNoise();
