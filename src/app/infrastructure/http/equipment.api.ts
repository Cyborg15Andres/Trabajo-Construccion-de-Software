import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EquipmentDTO } from '../../shared/contracts/equipment.contract';

@Injectable({ providedIn: 'root' })
export class equipmentApi {
  private http = inject(HttpClient);
  public list() {
    return this.http.get<EquipmentDTO[]>('/equipment');
  }
  GetById(id: string) {
    return this.http.get<EquipmentDTO | undefined>(`/equipment/${id}`);
  }
}
