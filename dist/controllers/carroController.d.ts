import { Request, Response } from 'express';
declare class CarroController {
    criarCarro(req: Request, res: Response): Promise<Response>;
    listarCarros(req: Request, res: Response): Promise<Response>;
    buscarCarroPorId(req: Request, res: Response): Promise<Response>;
    atualizarCarro(req: Request, res: Response): Promise<Response>;
    excluirCarro(req: Request, res: Response): Promise<Response>;
}
declare const _default: CarroController;
export default _default;
//# sourceMappingURL=carroController.d.ts.map