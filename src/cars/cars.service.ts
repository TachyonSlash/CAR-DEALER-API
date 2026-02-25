import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, createCar } from 'src/core/models/car.entity';

@Injectable()
export class CarsService {

    private cars : Car[] = [
        {
            id: 1,
            name: "Toyota",
            model: 2025,
            description: "Camry"
        },
        {
            id: 2,
            name: "Honda",
            model: 2024,
            description: "Civic"
        },
        {
            id: 3,
            name: "Ford",
            model: 2023,
            description: "Mustang"
        }
    ];

    getAllCars() {
        return this.cars;
    }

    getCarById(id: number) : Car {
        const car = this.cars.find(c=> c.id === id);
        if(!car) throw new NotFoundException(`Car with id: ${id} doesn't exist`);
        return car;
    }

    createCar(car : createCar) : Car{
        // Obtener el id del ultimo elemento
        // Crear un arreglo de puros Ids
        const ids = this.cars.map(c => c.id);
        const nextId = Math.max(... ids) + 1;
        const newCar : Car = {
            id : nextId,
            name : car.name,
            model : car.model,
            description : car.description

        };
        this.cars.push(newCar);
        return newCar;
    }

    uodateCar(id: number, car : createCar) : Car {
        const carId = this.cars.find(c=> c.id === id);
        if(!carId) throw new NotFoundException(`Car with id: ${id} doesn't exix¿st`);
        const updatedcar : Car = {
            id : carId.id,
            name : car.name,
            model : car.model,
            description : car.description
        };
        this.cars = this.cars.map(c => c.id === id ? updatedcar : c);
        return updatedcar;
    }

    deleteCar(id: number) : void {
        const carId = this.cars.find(c=> c.id === id);
        if(!carId) throw new NotFoundException(`Car with id: ${id} doesn't exix¿st`);
        this.cars = this.cars.filter(c => c.id !== id);
    }
}
/*
Singleton
Inyección de dependencias??
const cars = new COmputer(ssd, ram, intel);
*/



