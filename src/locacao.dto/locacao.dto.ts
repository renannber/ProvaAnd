export class LocacaoDto {
    id?: number;
    filmeId: string | undefined;
    clienteId: number | undefined;
    emissao: Date  | undefined;
    devolucao: Date | undefined;
    valor: number | undefined;
}
