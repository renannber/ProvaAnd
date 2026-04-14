import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { FilmesDto } from '../filmes.dto/filmes.dto';
import { FilmesService } from './filmes.service';

@Controller('filmes')
export class FilmesController {

    constructor(
        private filmesService : FilmesService,
    ){}

    @Post('create_filme')
    create(@Body() filmesDto: FilmesDto)
    {
        return this.filmesService.create(filmesDto);
    }

    @Get('find_all')
    findAll()
    {
        return this.filmesService.findAll();
    }

    @Get('find_by_name')
    findByName(@Query('name') name: string)
    {
        return this.filmesService.findByName(name);
    }

    @Put('update_user/:id')
    update(@Param('id') id: number, @Body() filmesDto: FilmesDto)
    {
        return this.filmesService.update(id, filmesDto);
    }

    @Delete('delete_user')
    delete(@Query('id') id: number)
    {
        return this.filmesService.delete(id);
    }

}

