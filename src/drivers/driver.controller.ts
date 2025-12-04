import { Controller, Get } from '@nestjs/common';
import { DriverService } from './driver.service';

@Controller("drivers")
export class DriverController {
    constructor(private readonly driverService: DriverService) { }

    @Get()
    getDrivers(): Record<string, any>[] {
        return this.driverService.getDrivers();
    }
}
