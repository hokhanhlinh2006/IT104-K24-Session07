class Employee {
    constructor(
        public name: string,
        protected company: string,
        private phone: string
    ) {}

    printInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}

class Manager extends Employee {
    constructor(
        name: string,
        company: string,
        phone: string,
        public teamSize: number
    ) {
        super(name, company, phone);
    }

    printInfo(): void {
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
}

const emp = new Employee("Ngoc", "ABC Corp", "0123456789");
emp.printInfo();

console.log("--------------");

const mgr = new Manager("Linh", "XYZ Ltd", "0987654321", 5);
mgr.printInfo(); 
