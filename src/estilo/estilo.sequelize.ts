import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Estilo } from './estilo';
import { EstiloDto } from '../estilo.dto/estilo.dto';

@Injectable()
export class EstiloService {
  constructor(
    @InjectModel(Estilo)
     private estiloModel: typeof Estilo,
  ) {}

  create(dto: EstiloDto) {
    return this.estiloModel.create({
        nome: dto.nome,
    } as any);
  }

  findAll() {
    return this.estiloModel.findAll({
      include: { all: true },
    });
  }

  findById(id: number) {
    return this.estiloModel.findOne({
      where: { id },
      include: { all: true },
    });
  }

  update(dto: EstiloDto) {
    return this.estiloModel.update(
      {
        nome: dto.nome,
      } as any,
      {
        where: { id: dto.id },
      },
    );
  }

  delete(id: number) {
    return this.estiloModel.destroy({
      where: { id},
    });
  }
}