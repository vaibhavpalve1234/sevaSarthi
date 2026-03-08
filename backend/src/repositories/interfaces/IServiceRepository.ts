export interface IServiceRepository {
    findAll(): Promise<any[]>;
    findById(id: number): Promise<any>;
}
