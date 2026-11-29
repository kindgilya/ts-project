export type TScooter = {
  id: number;
  type: 1 | 2;
  battery: number; // процент заряда
  isBlock: boolean;
  isActive: boolean;
  userId: string;
  coordinates: [number, number]; // [x, y]
  technicalSpecs: {
    maxSpeed: number; // км/ч
    range: number; // запас хода, км
    motorPower: number; // Вт
    weight: number; // кг
    wheelSize: number; // дюймы
    loadLimit: number; // кг
    batteryCapacity: number; // мА·ч
    chargingTime: number; // часы
  };
};

export type TScooters = TScooter[];

export type ScootersResponse = {
  data: TScooters;
  first: number;
  last: number;
  next: number | null;
  prev: number | null;
  pages: number;
  items: number;
};
