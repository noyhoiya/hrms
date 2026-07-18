import { leave_approverCreationAttributes } from '../models/leave_approver';
import { Request, Response } from 'express';
import catchAsync from '../utils/catchAsync';
import leaveApproverService from '../services/leave_approver.service';
import { createResponse } from '../utils/response';
import { logger } from '../utils/logger';
import { ApiResponse } from '../utils/ApiResponse';
import { toNullIfEmpty } from '../utils/fk';


class LeaveApproverController {
  public createLeaveApprover = catchAsync(async (req: Request, res: Response) => {
    try {
    const data: leave_approverCreationAttributes = req.body;
    data.department_id = toNullIfEmpty(data.department_id);
    data.leave_type_id = toNullIfEmpty(data.leave_type_id);
    const newLeave_approver = await leaveApproverService.create(data);
    res.status(200).json(ApiResponse.success('create leave approver successfully', newLeave_approver));
    } catch (error) {
      logger.error('Error in createLeaveApprover controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while creating leave approver'));
    }
  });

  public getAllLeaveApprover = catchAsync(async (req: Request, res: Response) => {
    try {
      const {
        searchText,
        limit,
        page,
        year,
        employeeId,
        companyId,
        getAllData,
      } = req.query;


      //Validate parameters 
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
            const result = await leaveApproverService.findAll(options);
            res.status(200).json(ApiResponse.success('Leave approver retrieved successfully', result));

    } catch (error) {
      logger.error('Error in getAllLeaveApprover controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while retrieving leave approver'));
    }
  });

  public getLeaveApproverByCompany = catchAsync(async (req: Request, res: Response) => {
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

      const result = await leaveApproverService.findAll(options);

      res.status(200).json(ApiResponse.success('Company Leave approver retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getLeaveApproverByCompany controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving company leave approver'));
    }
  });

  public getLeaveApproverById = catchAsync(async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id || isNaN(Number(id))) {
        res.status(400).json(ApiResponse.error('Invalid Leave approver ID'));
        return;
      }

       const leave_approver = await leaveApproverService.findById(Number(id));

    if (!leave_approver) {
      // Fixed: Return error response when not found
      res.status(404).json(ApiResponse.error('Leave approver not found'));
      return; // Don't forget the return statement
    }

    // Success case: Return the found data
    res.status(200).json(ApiResponse.success('Leave approver retrieved successfully', leave_approver));
    
  } catch (error) {
    logger.error('Error in getLeaveApproverById controller:', error);
    res.status(500).json(ApiResponse.error('Internal server error while retrieving leave approver'));
  }
});

  public getLeaveApproveByEmpId = catchAsync(async (req: Request, res: Response) => {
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

      const result = await leaveApproverService.findAll(options);

      res.status(200).json(ApiResponse.success('Employee Leave approver retrieved successfully', result));
    } catch (error) {
      logger.error('Error in getLeaveApproveByEmpId controller: ', error);
      res.status(500).json(ApiResponse.error('Internal server error while retrieving Employee leave approver'))
    }
    
  })

  public updateLeaveApprove = catchAsync(async (req: Request, res: Response) => {
     try {
          const { id } = req.params;
          const data: Partial<leave_approverCreationAttributes> = req.body;
          data.department_id = toNullIfEmpty(data.department_id);
          data.leave_type_id = toNullIfEmpty(data.leave_type_id);
          const update_leave_approver = await leaveApproverService.update(Number(id), data);
          res.status(200).json(ApiResponse.success('Leave approver updated successfully', update_leave_approver));
        } catch (error) {
          logger.error('Error in updateLeaveApprover controller:', error);
          res.status(500).json(ApiResponse.error('Internal server error while updating leave approver'));
        }
  });

  public isDeleteLeaveApprove = catchAsync(async (req: Request, res: Response) => {
    try {
            const { id } = req.params;
            const data = await leaveApproverService.delete(Number(id));
          res.status(200).json(ApiResponse.success('Leave approver deleted successfully', data));
        } catch (error) {
            logger.error('Error in isDeleteLeaveApprove controller:', error);
            res.status(500).json(ApiResponse.error('Internal server error while deleting leave approver'));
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

export default new LeaveApproverController();
