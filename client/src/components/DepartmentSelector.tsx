import { DepartmentId, DEPARTMENTS } from '../types/departments';
import './DepartmentSelector.css';

interface DepartmentSelectorProps {
  selectedDepartments: DepartmentId[];
  onSelectionChange: (departments: DepartmentId[]) => void;
}

export default function DepartmentSelector({
  selectedDepartments,
  onSelectionChange
}: DepartmentSelectorProps) {
  const handleToggle = (departmentId: DepartmentId) => {
    if (selectedDepartments.includes(departmentId)) {
      // Remove department from selection
      onSelectionChange(selectedDepartments.filter(id => id !== departmentId));
    } else {
      // Add department to selection
      onSelectionChange([...selectedDepartments, departmentId]);
    }
  };

  return (
    <div className="department-selector">
      <div className="department-selector-header">
        <h3>Select Departments (Optional)</h3>
        <p>Choose one or more departments to focus your questions, or skip to ask general questions</p>
      </div>
      <div className="department-cards">
        {DEPARTMENTS.map((department) => {
          const isSelected = selectedDepartments.includes(department.id);
          return (
            <div
              key={department.id}
              className={`department-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleToggle(department.id)}
            >
              <div className="department-card-checkbox">
                <input
                  type="checkbox"
                  id={department.id}
                  checked={isSelected}
                  onChange={() => handleToggle(department.id)}
                  onClick={(e) => e.stopPropagation()}
                />
                <label htmlFor={department.id}></label>
              </div>
              <div className="department-card-content">
                <h4>{department.name}</h4>
                {department.description && (
                  <p>{department.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

