import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { CoreModule } from './core/core.module';
import { AuditModule } from './modules/audit/audit.module';
import { AuthModule } from './modules/auth/auth.module';
import { BillingModule } from './modules/billing/billing.module';
import { CashModule } from './modules/cash/cash.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { CompanyModule } from './modules/company/company.module';
import { EstablishmentsModule } from './modules/establishments/establishments.module';
import { ProfilesModule } from './modules/profiles/profiles.module';
import { ReportingModule } from './modules/reporting/reporting.module';
import { SalesModule } from './modules/sales/sales.module';
import { StockModule } from './modules/stock/stock.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    // Autenticação e autorização — A ORDEM IMPORTA:
    // AuthenticationModule primeiro (o guard global define o utilizador),
    // AuthorizationModule depois (lê o utilizador definido). A aplicação
    // recusa arrancar pela ordem errada.
    AuthenticationModule.forRoot({
      // HS256: a chave tem de ter pelo menos 32 bytes (JWT_SECRET no .env)
      accessToken: { key: process.env['JWT_SECRET'] ?? '', ttl: '8h' },
      refreshToken: false, // API bearer-only: clientes voltam a autenticar-se
    }),
    AuthorizationModule.forRoot(),

    // Núcleo partilhado: persistência, unit of work, outbox, event bus
    CoreModule,

    // Módulos de feature (estrutura granular — ver cada index.ts)
    UsersModule,
    ProfilesModule,
    AuthModule,
    AuditModule,
    CompanyModule,
    EstablishmentsModule,
    CatalogModule,
    StockModule,
    SalesModule,
    BillingModule,
    CashModule,
    ReportingModule,
  ],
})
export class AppModule {}
