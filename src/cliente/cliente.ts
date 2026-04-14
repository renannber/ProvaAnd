import { Column, HasMany, Model, Table } from "sequelize-typescript";
import { Filmes } from "../filmes/filmes";

@Table
export class Cliente extends Model<Cliente>{

  @Column
  nome!: string;

  @Column
  endereco!: string;

  @Column
  fone!: string;

    // @HasMany(() => Filmes)
    // locacao: Filmes[] = [];
}



