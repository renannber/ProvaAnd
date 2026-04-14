import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ClienteDto } from '../cliente.dto/cliente.dto';
import { ClienteService } from './cliente.service';


@Controller('cliente')
export class ClienteController {

    constructor(
        private clienteService : ClienteService,
    ){}

    @Post('create_filme')
    create(@Body() clienteDto: ClienteDto)
    {
        return this.clienteService.create(clienteDto);
    }

    @Get('find_all')
    findAll()
    {
        return this.clienteService.findAll();
    }

    @Get('find_by_name')
    findByName(@Query('name') name: string)
    {
        return this.clienteService.findByName(name);
    }

    @Put('update_user')
    update(@Body() clienteDto: ClienteDto)
    {
        return this.clienteService.update(clienteDto);
    }

    @Delete('delete_user')
    delete(@Query('id') id: number)
    {
        return this.clienteService.delete(id);
    }

}

