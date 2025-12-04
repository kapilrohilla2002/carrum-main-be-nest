import { Injectable } from '@nestjs/common';

@Injectable()
export class VehicleService {
    getVehicles(): Array<Record<string, any>> {
        return [{
            id: 1
        }]
    }
}
