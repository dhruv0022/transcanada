
import { AppService } from './app.service';
import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from './database/database.service';

@Controller()
export class AppController{
  constructor(
    private readonly appService: AppService,
    private readonly databaseService: DatabaseService,
  ) {}

  @Get()
  getHello(): string{
    return this.appService.getHello();
  }

  @Get('db-check')
  async checkDatabase(){
    return this.databaseService.checkConnection();
  }
}

