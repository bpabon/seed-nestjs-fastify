import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Preuba')
export class ConfigEntity {
  @PrimaryGeneratedColumn({
    type: 'integer',
    comment: 'Llave primaria y auto incrementable',
  })
  id: number;

  @Column({
    name: 'first_name_one',
    type: 'varchar',
    comment: 'Primer nombre del usuario',
    length: 100,
  })
  firstNameOne: string;
}
