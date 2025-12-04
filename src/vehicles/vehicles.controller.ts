import { Controller, Get } from '@nestjs/common';
import { VehicleService } from './vehicle.service';

@Controller("vehicles")
export class VehiclesController {
    constructor(private readonly vehicleService: VehicleService) { }

    @Get()
    getVehicles(): Record<string, any>[] {
        return this.vehicleService.getVehicles();
    }
}
