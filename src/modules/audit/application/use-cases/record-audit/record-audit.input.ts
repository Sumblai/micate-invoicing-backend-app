/** Input do use case RecordAudit. */
export interface RecordAuditInput {
  readonly companyId?: string | null;
  readonly userId: string | null;
  readonly action: string;
  readonly resource: string;
  readonly details?: Record<string, unknown>;
}
