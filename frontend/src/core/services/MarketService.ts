import { ApiClient } from '../api/ApiClient';

export class MarketService {
    private static instance: MarketService;
    private apiClient: ApiClient;

    private constructor() {
        this.apiClient = ApiClient.getInstance();
    }

    public static getInstance(): MarketService {
        if (!MarketService.instance) {
            MarketService.instance = new MarketService();
        }
        return MarketService.instance;
    }

    async getAllServices(): Promise<any[]> {
        return await this.apiClient.get<any[]>('/services');
    }
}
