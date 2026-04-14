import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { SequelizeConfigService } from './sequelize.config.service';
import {describe,it, expect, beforeEach} from '@jest/globals';

describe('SequelizeConfigService', () => {
  let service: SequelizeConfigService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot()],
      providers: [SequelizeConfigService],
    }).compile();

    service = module.get<SequelizeConfigService>(SequelizeConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
