import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
    getAllConfigs(): Array<Record<string, any>> {
        return [{ id: 1 }]
    }
    getConfigByKey(key: string): any {
        return {
            id: 1,
            value: key
        }
    }
}
