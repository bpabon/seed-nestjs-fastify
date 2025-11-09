import {
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

export abstract class AuditableEntity {
  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    comment: 'Fecha en que se creo el registro',
    default: () => 'now()',
  })
  createdAt: Date;

  @Column({
    name: 'created_by',
    type: 'integer',
    comment: 'Id del usuario que creo el registro',
    nullable: true,
  })
  createdBy?: number;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    comment: 'IUltima fecha en que fue modificado el registro',
    nullable: true,
  })
  updatedAt?: Date;

  @Column({
    name: 'updated_by',
    type: 'integer',
    comment: 'IUltimo id de usuario que fue modificado el registro',
    nullable: true,
  })
  updatedBy?: number;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamptz',
    comment: 'Fecha en que fue eliminado el registro de manera lógica',
    nullable: true,
  })
  deletedAt?: Date;

  @Column({
    name: 'deleted_by',
    type: 'integer',
    comment: 'Id del usuario que elimino el registro',
    nullable: true,
  })
  deletedBy?: number;

  // Flag para determinar eliminado lógico
  @Column({
    name: 'is_active',
    type: 'boolean',
    comment:
      'Flag para determinar si el registro ya se elimino de manera lógica false = eliminado',
    default: true,
  })
  isActive: boolean;
}
