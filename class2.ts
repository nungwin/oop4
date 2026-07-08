class Car{
    brand: string;
    model: string;
    type: string;
    engine: string;
    doors: number;
    price: number;

    constructor(b: string, m: string, t: string, e: string, d: number, p: number){
        this.brand = b;
        this.model = m;
        this.type = t;
        this.engine = e;
        this.doors = d;
        this.price = p;
    }
    show(): void {
        console.log("Car brand:", this.brand , "Model:", this.model, "Type:", this.type, "Engine:", this.engine, "Doors:", this.doors,"ประตู", "Price:", this.price, "บาท");
    }
}
const car1 = new Car("Ford","Ranger","Pickup","V6",4,2500000);
const car2 = new Car("Toyota","ํYaris","Sedan","V4",4,450000);
car1.show();
car2.show();