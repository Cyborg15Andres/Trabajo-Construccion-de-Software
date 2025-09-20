# Proyecto Integrador

## Nombre del Proyecto

Modulo de gestión de inventario y registro de
mantenimientos de equipos informáticos.

## Descripción del Proyecto

Diseñar e implementar un módulo de gestión de inventario y registro de mantenimientos para equipos informáticos, que permita llevar un control eficiente del estado, ubicación y mantenimiento preventivo y correctivo de los dispositivos, mejorando la trazabilidad, disponibilidad y toma de decisiones en la administración de recursos tecnológicos.

## Pasos iniciales

- **Instalación de angular:**
  
  ```bash
  npm install -g @angular/cli
  ```

- **Creación de proyecto:**
  
  ```bash
  ng new frontend
  ```

- **Ubicación en directorio:**
  
  ```bash
  cd frontend
  ```

- **Levantamiento de proyecto:**

  ```bash
  ng serve -o
  ```
## Diagrama de Clases

    classDiagram
    class Maintenance {
    +id: string
    +equipmentId: string
    +type: MaintenanceType
    +scheduleAt: Date
    +performedAt: Date
    +technician: String
    +note: string | null
    +cost: number | null
    +status: MaintenanceStatus
    +isCompleted(): boolean
    }

    class Equipment {
    +id: string
    +assetTag: string
    +serialNumber: string
    +model: string
    +type: EquipmentType
    +status: EqipmentStatus
    +locationId: string
    +purchaseDate: Date
    +warrantyEnd: Date
    +metada: Map<string, any>
    +isActive(): boolean
    }

    class EquipmentStatus{
        <<enumeration>>
        Available
        InUse
        InRepair
        Retired
    }


    class EquipmentType{
        <<enumeration>>
        Diagnostic_Equipment
        Monitoring_Equipment
        Surgical_Equipment
        Therapy_And_Treatment_Equipment
        Emergency_Equipment
        Laboratory_Equipment
        Patient_Care_Equipment
    }

    class MaintenanceStatus{
        <<enumeration>>
        Active
        Inactive
        InProgress
        Finished
    }
    class MaintenanceType{
        <<enumeration>>
        Inspeccion
        Preventive
        Corrective
        Predictive
        Proactive
        Reactive
        Scheduled
        Automated
    }

    Equipment --> EquipmentStatus: "Define Status"
    Equipment --> EquipmentType: "Define Type"

    Maintenance --> MaintenanceStatus: "Define Status"
    Maintenance --> MaintenanceType: "Define Type"