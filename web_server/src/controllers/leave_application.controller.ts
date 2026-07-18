import leaveApplicationApproverRepo from '../repositories/leave_application_approver.repo';
import { leave_approver } from './../models/leave_approver';
import { leave_application_approver } from './../models/leave_application_approver';
import { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync';
import leaveApplicationService from '../services/leave_application.service';
import { logger } from '../utils/logger';
import { ApiResponse } from '../utils/ApiResponse';
import { leave_applicationCreationAttributes } from '../models/leave_application';
import { employeeRepo } from '../repositories/employee.repo';
import leave_approverService from '../services/leave_approver.service';
// import sendMail from '../services/sendmail.service';
// import { createResponse } from '../utils/response';

class LeaveApplicationController {
  public createLeaveApplication = catchAsync(async (req: Request, res: Response) => {
    try {
      const data: leave_applicationCreationAttributes = req.body;
      const createData = {
        ...data,
        employee_id: typeof data.employee_id === 'object'
          ? data.employee_id || data.employee_id
          : data.employee_id
      };
      const newLeave_Application = await leaveApplicationService.create(createData);
      if (newLeave_Application) {
        await leaveApplicationApproverRepo.createFromLeaveApplication(newLeave_Application.application_id);
      }
      res.status(200).json(ApiResponse.success('create leave application successfully', newLeave_Application));
    } catch (error) {
      logger.error('Error in createLeaveApplication controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while creating leave application'));
    }
  });

  public getAllLeaveApplication = catchAsync(async (req: Request, res: Response) => {
    try {
      const {
        searchText,
        limit,
        page,
        year,
        employeeId,
        companyId,
        getAllData
      } = req.query;

      // Validate parameters 
      const validationErrors = this.validateQueryParams(req.query);
      if (validationErrors.length > 0) {
        res.status(400).json(ApiResponse.error('Invalid query parameters', validationErrors));
        return;
      }

      const options = {
        search: searchText as string,
        limit: Number(limit),
        page: Number(page),
        year: Number(year),
        employeeId: Number(employeeId),
        companyId: Number(companyId),
        getAllData: getAllData === 'true'
      };
      const result = await leaveApplicationService.findAll(options);
      res.status(200).json(ApiResponse.success('Leave application retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getAllLeaveApplication controller:', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving leave application'));
    }

  });

  public getLeaveApplicationByCompany = catchAsync(async (req: Request, res: Response) => {
    try {
      const { companyId } = req.params;
      const { limit, page, searchText } = req.query;

      if (!companyId || isNaN(Number(companyId))) {
        res.status(400).json(ApiResponse.error('Invalid company ID'));
        return;
      }
      const options = {
        search: searchText as string,
        limit: Number(limit),
        page: Number(page),
        companyId: Number(companyId)
      };

      const result = await leaveApplicationService.findAll(options);

      res.status(200).json(ApiResponse.success('Company Leave Application retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getLeaveApplicationByCompany controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving company leave application'))
    }
  });

  public getLeaveApplicationById = catchAsync(async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id || isNaN(Number(id))) {
        res.status(400).json(ApiResponse.error('Invalid Leave Application ID'));
        return;
      }

      const leave_application = await leaveApplicationService.findById(Number(id));

      if (!leave_application) {
        res.status(200).json(ApiResponse.success('Leave Application retrieved successfully', leave_application));
      }
    } catch (error) {
      logger.error('Error in getLeaveApplicationById controller:', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving leave application'));
    }
  })

  public getLeaveApplicationByEmpId = catchAsync(async (req: Request, res: Response) => {
    try {
      const { employeeId } = req.params;
      console.log('this employee_id is: ', employeeId)
      const { limit, page, searchText } = req.query;
      if (!employeeId || isNaN(Number(employeeId))) {
        res.status(400).json(ApiResponse.error('Invalid Employee ID'));
        return;
      }
      const options = {
        search: searchText as string,
        limit: Number(limit),
        page: Number(page),
        employeeId: Number(employeeId)
      };

      const result = await leaveApplicationService.findAll(options);

      res.status(200).json(ApiResponse.success('Employee Leave Application retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getLeaveApplicationByEmpId controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving Employee leave application'))
    }

  })

  public getStatusLeave = catchAsync(async (req: Request, res: Response) => {
    try {
      const {
        employeeId,
        applicationId,
        companyId,
        getAllData
      } = req.query;

      // Validate parameters 
      const validationErrors = this.validateQueryParams(req.query);
      if (validationErrors.length > 0) {
        res.status(400).json(ApiResponse.error('Invalid query parameters', validationErrors));
        return;
      }

      const toNum = (v: unknown) => {
        if (v === undefined || v === null || v === '') return undefined;
        const n = Number(v);
        return Number.isFinite(n) ? n : undefined;
      };
      const toBool = (v: unknown) => {
        if (v === true) return true;
        const s = String(v).toLowerCase();
        return s === 'true' || s === '1' || s === 'yes';
      };

      const options = {
        employeeId: toNum(employeeId),
        applicationId: toNum(applicationId),
        companyId: toNum(companyId),
        getAllData: getAllData === 'true'
      };

      const result = await leaveApplicationService.statusApplication(options);
      res.status(200).json(ApiResponse.success('Status Application retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getStatusLeave controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving Status Application'))
    }
  })

  public getStatusLeaveByEmpId = catchAsync(async (req: Request, res: Response) => {
    try {
      const { employeeId } = req.params;

      // Validate parameters 
      const validationErrors = this.validateQueryParams(req.query);
      if (validationErrors.length > 0) {
        res.status(400).json(ApiResponse.error('Invalid query parameters', validationErrors));
        return;
      }

      const options = {
        employeeId: Number(employeeId)
      };

      const result = await leaveApplicationService.statusApplication(options);
      res.status(200).json(ApiResponse.success('Status Application retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getStatusLeave controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving Status Application'))
    }
  })

  public updateLeaveApplication = catchAsync(async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const data: Partial<leave_applicationCreationAttributes> = req.body;
      const update_leave_application = await leaveApplicationService.update(Number(id), data);
      // if (update_leave_application) {
      //   console.log('update leave_application table: ', update_leave_application);
      //    const searchEmployee = await employeeRepo.findEmployeeById(Number(update_leave_application.dataValues.employee_id));
      //    const departmentId = searchEmployee?.dataValues.department_id;
      //   // console.log("get access to department :", departmentId); 

      //   const approver = update_leave_application?.dataValues.approved_by;
      //   if (update_leave_application && approver != null) {
      //     const approver_order = await leave_approverService.findByEmpID(Number(approver));
      //     if (approver_order) {
      //        const getApprover_order = approver_order[0];

      //         const data = [{
      //           application_id: update_leave_application.dataValues.application_id,
      //           approver_id: approver,
      //           approver_order: getApprover_order,
      //         }]
      //     }
      //   }
      // } 
      res.status(200).json(ApiResponse.success('Leave Application updated successfully', update_leave_application));
    } catch (error) {
      logger.error('Error in updateLeaveApplication controller:', error);
      res.status(500).json(ApiResponse.error('Internal server error while updating leave application'));
    }
  });

  /**
* Validate query parameters
*/
  private validateQueryParams(query: any): string[] {
    const errors: string[] = [];

    if (query.limit && (isNaN(Number(query.limit)) || Number(query.limit) < 1)) {
      errors.push('Limit must be a positive number');
    }

    if (query.page && (isNaN(Number(query.page)) || Number(query.page) < 1)) {
      errors.push('Page must be a positive number');
    }

    if (query.year && (isNaN(Number(query.year)) || Number(query.year) < 1900 || Number(query.year) > new Date().getFullYear() + 10)) {
      errors.push('Year must be a valid year');
    }

    if (query.companyId && (isNaN(Number(query.companyId)) || Number(query.companyId) < 1)) {
      errors.push('Company ID must be a positive number');
    }

    if (query.getAllData && !['true', 'false'].includes(query.getAllData)) {
      errors.push('getAllData must be true or false');
    }

    return errors;
  }
}

export default new LeaveApplicationController();
