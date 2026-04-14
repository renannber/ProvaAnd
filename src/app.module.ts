import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { SequelizeConfigService } from './sequelize.config/sequelize.config.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { FilmesController } from './filmes/filmes.controller';
import { ClienteController } from './cliente/cliente.controller';
import { FilmesService } from './filmes/filmes.service';
import { Filmes } from './filmes/filmes';
import { LocacaoController } from './locacao/locacao.controller';
import { LocacaoService } from './locacao/locacao.service';
import { Locacao } from './locacao/locacao';
import { EstiloController } from './estilo/estilo.controller';
import { EstiloService } from './estilo/estilo.sequelize';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true,}),
    SequelizeModule.forRootAsync({
      imports:[ConfigModule],
      useClass: SequelizeConfigService,
    }),

    SequelizeModule.forFeature([Filmes])
  ],
    
  
  controllers: [AppController, FilmesController, ClienteController, LocacaoController, EstiloController],
  providers: [AppService, SequelizeConfigService,FilmesService, LocacaoService, EstiloService],
})
export class AppModule {}
export class FilmesModule {}
export class LocacaoModule {}
export class EstiloModule {}
