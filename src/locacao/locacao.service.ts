import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Locacao } from './locacao';
import { LocacaoDto } from '../locacao.dto/locacao.dto';

@Injectable()
export class LocacaoService {
  constructor(
    @InjectModel(Locacao)
    private locacaoModel: typeof Locacao,
  ) {}

  create(dto: LocacaoDto) {
    return this.locacaoModel.create({
        filmeId: dto.filmeId,
        clienteId: dto.clienteId,
        emissao: dto.emissao,
        devolucao: dto.devolucao,
        valor: dto.valor,
    } as any);
  }

  findAll() {
    return this.locacaoModel.findAll({
      include: { all: true },
    });
  }

  findById(id: number) {
    return this.locacaoModel.findOne({
      where: { id },
      include: { all: true },
    });
  }

  update(dto: LocacaoDto) {
    return this.locacaoModel.update(
      {
        filmeId: dto.filmeId,
        clienteId: dto.clienteId,
        emissao: dto.emissao,
        devolucao: dto.devolucao,
        valor: dto.valor,
      } as any,
      {
        where: { id: dto.id },
      },
    );
  }

  delete(id: number) {
    return this.locacaoModel.destroy({
      where: { id},
    });
  }
}