import { Controller, Get, Param, Post, Body, Patch, Delete, Query } from '@nestjs/common';
import { CoffeesService } from './coffees.service';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto';
import { PaginationGueryDto } from 'src/common/dto/pagination-guery.dto';

@Controller('coffees')
export class CoffeesController {
    constructor(private readonly coffeeServise: CoffeesService) { }

    @Get()
    findAll(@Query() paginationQuery: PaginationGueryDto) {
        return this.coffeeServise.findAll(paginationQuery)
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.coffeeServise.findOne(id);
    }

    @Post()
    create(@Body() createCoffeeDto: CreateCoffeeDto) {
        this.coffeeServise.create(createCoffeeDto);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateCoffeeDto: UpdateCoffeeDto) {
        return this.coffeeServise.update(id, updateCoffeeDto)
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.coffeeServise.remove(id)
    }
}
