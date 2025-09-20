import { Maintenance } from '../../domain/models/maintenance.model';
import { MaintenanceDTO } from '../../shared/contracts/maintenance.contract';

export const MaintenanceMappers = {
  toModel(dto: MaintenanceDTO): Maintenance {
    return Maintenance.create({
      id: dto.id,
      equipmentId: dto.equipmentId,
      type: dto.type,
      scheduledAt: dto.scheduledAt,
      performedAt: dto.performedAt,
      technician: dto.technician,
      notes: dto.notes,
      cost: dto.cost,
      status: dto.status,
    });
  },
  toDTO(model: Maintenance): MaintenanceDTO {
    return {
      id: model.id,
      equipmentId: model.equipmentId,
      type: model.type,
      scheduledAt: model.scheduledAt,
      performedAt: model.performedAt,
      technician: model.technician,
      notes: model.notes,
      cost: model.cost,
      status: model.status,
    };
  },
};
