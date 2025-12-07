/**
 * Department types and constants for CDK Global Customer Support Chatbot (Backend)
 */

export type DepartmentId = 
  | 'executive-overview'
  | 'daily-operational-control'
  | 'variable-ops'
  | 'service'
  | 'custom-reports';

export interface Department {
  id: DepartmentId;
  name: string;
  description?: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'executive-overview',
    name: 'Executive Overview',
    description: 'High-level insights and executive reporting'
  },
  {
    id: 'daily-operational-control',
    name: 'Daily Operational Control',
    description: 'Day-to-day operational management and control'
  },
  {
    id: 'variable-ops',
    name: 'Variable Ops',
    description: 'Variable operations and related processes'
  },
  {
    id: 'service',
    name: 'Service',
    description: 'Service department operations and support'
  },
  {
    id: 'custom-reports',
    name: 'Custom reports',
    description: 'Custom reporting and analytics'
  }
];

export const DEPARTMENT_IDS: DepartmentId[] = DEPARTMENTS.map(dept => dept.id);

export function getDepartmentById(id: DepartmentId): Department | undefined {
  return DEPARTMENTS.find(dept => dept.id === id);
}

export function getDepartmentName(id: DepartmentId): string {
  return getDepartmentById(id)?.name || id;
}

export function isValidDepartmentId(id: string): id is DepartmentId {
  return DEPARTMENT_IDS.includes(id as DepartmentId);
}

export function validateDepartmentIds(ids: string[]): DepartmentId[] {
  return ids.filter(id => isValidDepartmentId(id)) as DepartmentId[];
}

