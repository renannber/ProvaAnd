import { Injectable } from '@nestjs/common';
import {InjectModel} from '@nestjs/sequelize';
import { Filmes } from './filmes';
import { FilmesDto } from '../filmes.dto/filmes.dto';


@Injectable()
export class FilmesService {
    constructor( @InjectModel(Filmes) private filmes: typeof Filmes,
    ){}

    create(filmesDto: FilmesDto) : Promise<Filmes>
    {
        return this.filmes.create(filmesDto as any);
    }

    findAll() : Promise< Filmes[] | undefined >
    {
        return this.filmes.findAll();
    }

    findByName(nome: string): Promise<Filmes | null>
    {
        return this.filmes.findOne({
            where:
            {
                nome
            }
        });
    }

    update(id: number, filmesDto: FilmesDto): Promise<[number]>
    {
        return this.filmes.update({
            nome: filmesDto.nome,
            estiloId: filmesDto.estiloId ? Number(filmesDto.estiloId) : undefined,
            ano: filmesDto.ano,
            duracao: filmesDto.duracao,
            foto: filmesDto.foto,
            sinopse: filmesDto.sinopse,
            video: filmesDto.video,
        }, {
            where:
            {
                id,
            }as any
        });
    }

    delete(id: number): Promise<number>
    {
        return this.filmes.destroy({
            where:
            {
                id
            }as any
        });
    }
}
