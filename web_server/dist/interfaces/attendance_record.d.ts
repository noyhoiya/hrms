export interface IAttendanceRecord {
    record_id?: number;
    employee_id?: number | undefined;
    date?: string;
    clock_in?: Date;
    clock_out?: Date;
    status?: 'Present' | 'Absent' | 'Late' | 'Half Day' | 'On Leave';
    total_worked_hours?: number;
    late_minutes?: number;
    early_departure_minutes?: number;
    overtime_hours?: number;
    notes?: string;
    approved_by?: number;
    approved_at?: Date;
    created_at?: Date;
    updated_at?: Date;
    is_deleted?: number;
}
//# sourceMappingURL=attendance_record.d.ts.map