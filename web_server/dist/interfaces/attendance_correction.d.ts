export interface IAttendance_correction {
    correction_id: number;
    record_id?: number;
    employee_id?: number;
    request_date: Date;
    current_clock_in?: Date;
    current_clock_out?: Date;
    requested_clock_in?: Date;
    requested_clock_out?: Date;
    reason: string;
    status?: 'Pending' | 'Approved' | 'Rejected';
    approved_by?: number;
    approved_at?: Date;
    rejection_reason?: string;
    created_at?: Date;
    updated_at?: Date;
    is_deleted?: number;
}
//# sourceMappingURL=attendance_correction.d.ts.map