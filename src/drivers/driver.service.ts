import { Injectable } from '@nestjs/common';

@Injectable()
export class DriverService {
    getDrivers(): Array<Record<string, any>> {
        return [{ id: 1 }]
    }
}
