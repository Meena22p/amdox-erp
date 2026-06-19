import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesModule } from './employees/employees.module';
import { InventoryModule } from './inventory/inventory.module';

@Module({
  imports: [EmployeesModule, InventoryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
