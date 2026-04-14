import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { EstiloDto } from '../estilo.dto/estilo.dto';
import { EstiloService } from './estilo.sequelize';

@Controller('estilo')
export class EstiloController {
  constructor(private estiloService: EstiloService) {}

  @Post('create')
  create(@Body() dto: EstiloDto) {
    return this.estiloService.create(dto);
  }

  @Get('find_all')
  findAll() {
    return this.estiloService.findAll();
  }

  @Get('find_by_id/:id')
  findById(@Param('id') id: number) {
    return this.estiloService.findById(id);
  }

  @Put('update')
  update(@Body() dto: EstiloDto) {
    return this.estiloService.update(dto);
  }

  @Delete('delete/:id')
  delete(@Param('id') id: number) {
    return this.estiloService.delete(id);
  }
}