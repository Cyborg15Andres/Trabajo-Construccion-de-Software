import { Equipment } from '../../domain/models/equipment.model';
import { EquipmentDTO } from '../../shared/contracts/equipment.contract';

export const EquipmentMapper = {
  toModel(dto: EquipmentDTO): Equipment {
    return Equipment.create({
      id: dto.id,
      assetTag: dto.assetTag,
      serialNumber: dto.serialNumber,
      model: dto.model,
      type: dto.type,
      status: dto.status,
      locationId: dto.locationId,
      purchaseDate: dto.purchaseDate,
      warrantyEnd: dto.warrantyEnd,
      metadata: dto.metadata,
    });
  },
  toDTO(model: Equipment): EquipmentDTO {
    return {
      id: model.id,
      assetTag: model.assetTag,
      serialNumber: model.serialNumber,
      model: model.model,
      type: model.type,
      status: model.status,
      locationId: model.locationId,
      purchaseDate: model.purchaseDate,
      warrantyEnd: model.warrantyEnd,
      metadata: model.metadata,
    };
  },
};
