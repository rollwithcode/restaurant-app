import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApp(): String {
    return 'Api Service is running!';
  }
}
