import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  MongooseModuleOptions,
  MongooseOptionsFactory,
} from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class MongooseConfigService implements MongooseOptionsFactory {
  private logger: Logger;

  constructor(private readonly configService: ConfigService) {
    this.logger = new Logger('Database');
  }

  createMongooseOptions(): MongooseModuleOptions {
    return {
      uri: this.configService.get<string>('db.uri'),
      dbName: this.configService.get<string>('db.name'),
      onConnectionCreate: (connection) =>
        this.mongoConnectionLogger(connection),
    };
  }

  mongoConnectionLogger(connection: Connection) {
    connection.on('connected', () => {
      this.logger.log(`MongoDB connected to host: ${connection.host}`);
      this.logger.log(`Connection name: ${connection.name}`);
      this.logger.log(`Connection port: ${connection.port}`);
      this.logger.log(`Connection readyState: ${connection.readyState}`);
    });
    connection.on('disconnected', () =>
      this.logger.log('MongoDB disconnected'),
    );
    connection.on('reconnected', () => this.logger.log('MongoDB reconnected'));
    connection.on('disconnecting', () =>
      this.logger.log('MongoDB disconnecting'),
    );
    return connection;
  }
}
