/**
 * statusStyles.ts
 * All status badge styles are now defined in src/config/themeConfig.ts → statusStyles.
 * This file re-exports them under the original names for backward compatibility.
 */
import { statusStyles } from '@/config/themeConfig';

export const CHIP_STATUS_STYLES: Record<string, string>     = statusStyles.chip;
export const STATUS_STYLES: Record<string, string>          = statusStyles.show;
export const CANTEEN_STATUS_STYLES: Record<string, string>  = statusStyles.canteen;
export const PARKING_STATUS_STYLES: Record<string, string>  = statusStyles.parking;
export const STAFF_STATUS_STYLES: Record<string, string>    = statusStyles.staff;
export const EMPLOYEE_SALARY_STYLES: Record<string, string> = statusStyles.salary;
