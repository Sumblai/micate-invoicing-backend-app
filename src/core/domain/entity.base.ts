/**
 * Entidade de domínio — objecto com identidade persistente ao longo do tempo.
 * Duas entidades são iguais se tiverem o mesmo identificador.
 */
export abstract class Entity<TId> {
  protected constructor(private readonly _id: TId) {}

  get id(): TId {
    return this._id;
  }

  equals(other?: Entity<TId>): boolean {
    if (other === null || other === undefined) return false;
    if (this === other) return true;
    return this._id === other._id;
  }
}
