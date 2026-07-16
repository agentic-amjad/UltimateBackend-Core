import { Entity } from '@daniellopez882/repo-orm';
import { BaseEntity } from './base-entity';

@Entity({ name: 'projects' })
export class ProjectEntity extends BaseEntity<any> {
  name: string;

  description?: string;

  tenantId?: string;
}
