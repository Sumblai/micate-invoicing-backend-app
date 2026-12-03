/**
 * Entidade AuditEntry — entrada do trilho de auditoria
 * (histórico de actividades, art. 22.º do DP 71/25).
 *
 * Registos imutáveis: nunca são alterados após a criação.
 */
export interface AuditEntryProps {
  companyId: string | null;
  userId: string | null;
  action: string;
  resource: string;
  details: Record<string, unknown>;
  createdAt: Date;
}

export class AuditEntry {
  private constructor(
    private readonly props: AuditEntryProps,
    private readonly _id: string,
  ) {}

  static create(input: {
    id: string;
    companyId?: string | null;
    userId: string | null;
    action: string;
    resource: string;
    details?: Record<string, unknown>;
    createdAt?: Date;
  }): AuditEntry {
    return new AuditEntry(
      {
        companyId: input.companyId ?? null,
        userId: input.userId,
        action: input.action,
        resource: input.resource,
        details: input.details ?? {},
        createdAt: input.createdAt ?? new Date(),
      },
      input.id,
    );
  }

  static rehydrate(props: AuditEntryProps, id: string): AuditEntry {
    return new AuditEntry(props, id);
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<AuditEntryProps> {
    return this.props;
  }
}
