import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { DocumentType } from '../../../../domain/enums/document-type.enum.js';

/** Linha de documento fiscal. */
export class DocumentLineDto {
  @IsString()
  @MinLength(1)
  @MaxLength(30)
  productCode!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(200)
  description!: string;

  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.001)
  quantity!: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  unitPrice!: number;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  discountAmount?: number;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  taxPercentage?: number;

  @IsOptional()
  @MaxLength(30)
  taxExemptionCode?: string;

  /** Isenção: obrigatório motivo com norma legal (art. 10.º f) do DP 71/25). */
  @IsOptional()
  @MaxLength(255)
  taxExemptionReason?: string;
}

/** Adquirente do documento. */
export class DocumentCustomerDto {
  @IsOptional()
  @MaxLength(15)
  taxID?: string;

  @IsOptional()
  @MaxLength(2)
  country?: string;

  @IsOptional()
  @MaxLength(160)
  name?: string;
}

/** Request — emissão de documento fiscal. */
export class IssueDocumentDto {
  @IsEnum(DocumentType)
  documentType!: DocumentType;

  @IsOptional()
  @IsUUID()
  saleId?: string;

  @IsOptional()
  @MaxLength(20)
  establishmentNumber?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => DocumentCustomerDto)
  customer?: DocumentCustomerDto;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => DocumentLineDto)
  lines?: DocumentLineDto[];

  @IsOptional()
  @MaxLength(255)
  reason?: string;

  @IsOptional()
  @MaxLength(60)
  referenceDocumentNo?: string;
}

/** Request — nota de crédito (rectificação/anulação). */
export class IssueCreditNoteDto {
  @IsString()
  @MinLength(8)
  @MaxLength(60)
  baseDocumentNo!: string;

  @IsString()
  @MinLength(3)
  @MaxLength(255)
  reason!: string;
}

/** Request — solicitação de série fiscal. */
export class RequestFiscalSeriesDto {
  @IsEnum(DocumentType)
  documentType!: DocumentType;

  @IsOptional()
  @MaxLength(20)
  establishmentNumber?: string;

  @IsOptional()
  contingency?: boolean;
}
