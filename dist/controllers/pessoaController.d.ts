import { Request, Response } from 'express';
declare class PessoaController {
    criarPessoa(req: Request, res: Response): Promise<Response>;
    listarPessoas(req: Request, res: Response): Promise<Response>;
    buscarPessoaPorId(req: Request, res: Response): Promise<Response>;
    atualizarPessoa(req: Request, res: Response): Promise<Response>;
    excluirPessoa(req: Request, res: Response): Promise<Response>;
}
declare const _default: PessoaController;
export default _default;
//# sourceMappingURL=pessoaController.d.ts.map