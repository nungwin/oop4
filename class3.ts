class House{
    constructor(public name: string, public room: number, public bath: number, public area: number, public price:number) {
    }
    showDetails(): void {
        console.log(`แบบบ้าน ${this.name} ${this.room} ห้องนอน ${this.bath} ห้องน้ำ ${this.area} ตารางเมตร ราคา ${this.price} บาท`);
    }
    adjustPrice(newPrice: number){
        this.price = newPrice;
    }
}
let house1: House = new House("ขวัญทิพย์" , 4,3,150,15000000);
house1.showDetails();
house1.adjustPrice(18000000);
house1.showDetails();
