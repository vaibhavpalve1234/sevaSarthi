import { IServiceRepository } from '../repositories/interfaces/IServiceRepository';

export class MarketService {
    constructor(private serviceRepository: IServiceRepository) {}

    async getAllServices(): Promise<any[]> {
        return await this.serviceRepository.findAll();
    }

    async getServiceById(id: number): Promise<any> {
        return await this.serviceRepository.findById(id);
    }
}
