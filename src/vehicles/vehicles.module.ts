import { Module } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { VehiclesController } from "./vehicles.controller"

@Module({
    controllers: [VehiclesController],
    providers: [VehicleService],
})
export class VehiclesModule { }
