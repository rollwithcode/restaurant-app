import { Controller, Get, Res, VERSION_NEUTRAL } from '@nestjs/common';
import { AppService } from './app.service';

@Controller({
  path: '/',
  version: VERSION_NEUTRAL,
})
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getApi(@Res() res) {
    res.send(this.appService.getApp());
  }
}
