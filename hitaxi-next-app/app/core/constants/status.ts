export const STATUS_LABELS: Record<number, string> = {
    0: 'Active',
    1: 'Repair',
  };
  
  export const CAR_TYPES: Record<number, string> = {
    0: 'Sedan',
    1: 'SUV',
    2: 'Truck',
    3: 'Van',
  };
  
  export const getStatusLabel = (status: number): string => {
    return STATUS_LABELS[status] || 'Inactive';
  };
  
  export const getCarType = (status: number): string => {
    return CAR_TYPES[status] || 'Other';
  };
  