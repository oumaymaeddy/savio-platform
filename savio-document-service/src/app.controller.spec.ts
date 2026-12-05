import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  const health = { status: 'ok', databaseTime: '2026-12-05 20:00:00+00' };
  const appServiceMock = { getHealth: jest.fn().mockResolvedValue(health) };

  beforeEach(async () => {
    jest.clearAllMocks();

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: AppService, useValue: appServiceMock }],
    }).compile();

    appController = app.get(AppController);
  });

  describe('GET /', () => {
    it('returns the health status from AppService', async () => {
      await expect(appController.getHealth()).resolves.toEqual(health);
      expect(appServiceMock.getHealth).toHaveBeenCalledTimes(1);
    });
  });
});
