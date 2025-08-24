import { Request, Response } from 'express';
declare class AssociacaoController {
    criarAssociacao(req: Request, res: Response): Promise<Response>;
    listarAssociacoes(req: Request, res: Response): Promise<Response>;
    buscarAssociacaoPorId(req: Request, res: Response): Promise<Response>;
    excluirAssociacao(req: Request, res: Response): Promise<Response>;
    buscarCarrosDaPessoa(req: Request, res: Response): Promise<Response>;
    buscarPessoasDoCarro(req: Request, res: Response): Promise<Response>;
}
declare const _default: AssociacaoController;
export default _default;
//# sourceMappingURL=associacaoController.d.ts.map