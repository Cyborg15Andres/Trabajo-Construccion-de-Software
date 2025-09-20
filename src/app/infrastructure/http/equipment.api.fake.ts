import { Injectable } from '@angular/core';
import { EquipmentDTO } from '../../shared/contracts/equipment.contract';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';
import { Equipment } from '../../domain/models/equipment.model';
import e from 'express';

const LATENCY = 250; // milliseconds

const MOCK: EquipmentDTO[] = [
  {
    id: '1',
    assetTag: 'PC-001',
    serialNumber: 'SN-ABC',
    model: 'Dell 5400',
    type: 'Desktop',
    status: 'Available',
    locationId: 'Sala de sistemas 1',
    purchaseDate: '2022-01-10T00:00:00.00Z',
    warrantyEnd: '2024-01-10T00:00:00.00Z',
    metadata: new Map<string, any>(),
  },
  {
    id: '2',
    assetTag: 'PC-002',
    serialNumber: 'SN-DEF',
    model: 'HP 240 G8',
    type: 'Desktop',
    status: 'InUse',
    locationId: 'Sala de sistemas 2',
    purchaseDate: '2021-06-15T00:00:00.00Z',
    warrantyEnd: '2023-06-15T00:00:00.00Z',
    metadata: new Map<string, any>(),
  },
  {
    id: '3',
    assetTag: 'PC-003',
    serialNumber: 'SN-GHI',
    model: 'Lenovo ThinkPad X1',
    type: 'Printer',
    status: 'InRepair',
    locationId: 'Sala de sistemas 3',
    purchaseDate: '2020-03-20T00:00:00.00Z',
    warrantyEnd: '2022-03-20T00:00:00.00Z',
    metadata: new Map<string, any>(),
  },
];
@Injectable({
  providedIn: 'root',
})
export class EquipmentApiFake {
  private store$ = new BehaviorSubject<EquipmentDTO[]>(MOCK);

  public getById(id: string): Observable<EquipmentDTO | undefined> {
    const found = this.store$.value.find((element) => element.id === id);

    return of(found).pipe(delay(LATENCY));
  }
}
