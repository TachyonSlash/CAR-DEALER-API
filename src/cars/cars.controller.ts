import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasepipePipe } from 'src/core/pipes/uppercasepipe/uppercasepipe.pipe';
import type { Car, createCar } from 'src/core/models/car.entity';

@Controller('cars')
export class CarsController {

    // Esto es inyeccion de dependencias porque
    // El controlador depende del servicio para obtener los datos de los carros 
    // y NestJS se encarga de inyectar la instancia del servicio en el controlador.
    constructor(private readonly carsService:CarsService) {

    }

    @Get()
    findAllCars() {
        return this.carsService.getAllCars();
    }

    @Get(":id")
    getCarById(@Param("id", ParseIntPipe) id : number){
        return this.carsService.getCarById(id);
    }

    @Post()
    createCar(@Body() body : createCar) {
        const result = this.carsService.createCar(body);
        return body;
    }

    @Patch(":id")
    updatedCar(@Param("id", ParseIntPipe) id : number, @Body() Body : createCar) {
        return this.carsService.uodateCar(id, Body);
    }

    @Delete(":id")
    deleteCar(@Param("id", ParseIntPipe) id : number) {
        return this.carsService.deleteCar(id);
    }

}

// Readonly hace que no se pueda modificar el valor de la variable fuera del constructor, solo leerlo.
