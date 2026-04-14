import { Column, Model, Table } from "sequelize-typescript";

@Table
export class Estilo extends Model<Estilo> {

  @Column
  nome!: string;


}
