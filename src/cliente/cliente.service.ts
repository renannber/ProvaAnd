import { Injectable } from '@nestjs/common';
import {InjectModel} from '@nestjs/sequelize';
import { ClienteDto } from '../cliente.dto/cliente.dto';
import { Cliente } from './cliente';


@Injectable()
export class ClienteService {
    constructor(
        @InjectModel(Cliente) private cliente: typeof Cliente,
    ){}

    create(clienteDto: ClienteDto) : Promise<Cliente>
    {
        return this.cliente.create({
            nome: clienteDto.nome,
            endereco: clienteDto.endereco,
            fone: clienteDto.fone,
           
        } as any);
    }

    findAll() : Promise< Cliente[] | undefined >
    {
        return this.cliente.findAll();
    }

    findByName(nome: string)
    {
        return this.cliente.findOne({
            where:
            {
                nome
            }
        });
    }

    update(clienteDto: ClienteDto)
    {
        return this.cliente.update({
            nome: clienteDto.nome,
            endereco: clienteDto.endereco,
            fone: clienteDto.fone,
        }, {
            where: {
                id: clienteDto.id,
            } as any
        });
    }

    delete(id:number)
    {
        return this.cliente.destroy({
            where:
            {
                id
            } as any
        });
    }
}