import { BelongsTo, Column, ForeignKey, Model, Table } from "sequelize-typescript";
import { Cliente } from "../cliente/cliente";
import { Filmes } from "../filmes/filmes";

@Table
export class Locacao extends Model<Locacao>{

 
  @Column
  emissao!: Date;

  @Column
  devolucao!: Date;

  @Column
  valor!: number;

  @ForeignKey(() => Cliente)
  @Column
  clienteId!: number;

  @BelongsTo(() => Cliente)
  cliente!: Cliente;

  @ForeignKey(() => Filmes)
  @Column
  filmeId!: number;

  @BelongsTo(() => Filmes)
  filme!: Filmes;

}


