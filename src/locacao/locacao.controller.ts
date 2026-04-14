import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { LocacaoDto } from '../locacao.dto/locacao.dto';
import { LocacaoService } from './locacao.service';


@Controller('locacao')
export class LocacaoController {
  constructor(private locacaoService: LocacaoService) {}

  @Post('create')
  create(@Body() dto: LocacaoDto) {
    return this.locacaoService.create(dto);
  }

  @Get('find_all')
  findAll() {
    return this.locacaoService.findAll();
  }

  @Get('find_by_id/:id')
  findById(@Param('id') id: number) {
    return this.locacaoService.findById(id);
  }

  @Put('update')
  update(@Body() dto: LocacaoDto) {
    return this.locacaoService.update(dto);
  }

  @Delete('delete/:id')
  delete(@Param('id') id: number) {
    return this.locacaoService.delete(id);
  }
}