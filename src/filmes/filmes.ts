import { BelongsTo, Column, ForeignKey, Model, Table } from "sequelize-typescript";
import { Estilo } from "../estilo/estilo";

@Table
export class Filmes extends Model<Filmes>{

  @Column
  nome!: string;

  @Column
  ano!: string;

  @Column
  duracao!: string;

  @Column
  foto!: string;

  @Column
  sinopse!: string;

  @Column
  video!: string;


   @ForeignKey(() => Estilo)
    @Column
    estiloId!: number;
  
    @BelongsTo(() => Estilo)
    estilo!: Estilo;

}


