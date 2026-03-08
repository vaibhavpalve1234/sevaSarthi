import { Request, Response } from 'express';
import { MarketService } from '../services/MarketService';

export class ServiceController {
    constructor(private marketService: MarketService) {}

    getAllServices = async (req: Request, res: Response): Promise<void> => {
        try {
            const services = await this.marketService.getAllServices();
            res.json(services);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
