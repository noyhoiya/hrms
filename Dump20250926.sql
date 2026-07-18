CREATE DATABASE  IF NOT EXISTS `ssb` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `ssb`;
-- MySQL dump 10.13  Distrib 8.0.39, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: ssb
-- ------------------------------------------------------
-- Server version	8.0.39

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `attendance_config`
--

DROP TABLE IF EXISTS `attendance_config`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance_config` (
  `con_id` int NOT NULL AUTO_INCREMENT,
  `con_name` varchar(45) COLLATE utf8mb4_unicode_ci NOT NULL,
  `con_office_latitude` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `con_office_longitude` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `con_ip_address` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employee_id` int DEFAULT NULL,
  `company_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`con_id`),
  KEY `attendance_config_ibfk_1_idx` (`employee_id`),
  KEY `attendance_config_ibfk_2_idx` (`company_id`),
  CONSTRAINT `attendance_config_company` FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`),
  CONSTRAINT `attendance_config_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance_config`
--

LOCK TABLES `attendance_config` WRITE;
/*!40000 ALTER TABLE `attendance_config` DISABLE KEYS */;
INSERT INTO `attendance_config` VALUES (1,'ssb_office','17.985082','102.600218','115.84.76.48',5,1,'2025-09-10 17:00:00','2025-09-12 07:30:22');
/*!40000 ALTER TABLE `attendance_config` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance_correction`
--

DROP TABLE IF EXISTS `attendance_correction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance_correction` (
  `correction_id` int NOT NULL AUTO_INCREMENT,
  `record_id` int DEFAULT NULL,
  `employee_id` int DEFAULT NULL,
  `request_date` datetime NOT NULL,
  `current_clock_in` datetime DEFAULT NULL,
  `current_clock_out` datetime DEFAULT NULL,
  `requested_clock_in` datetime DEFAULT NULL,
  `requested_clock_out` datetime DEFAULT NULL,
  `reason` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('Pending','Approved','Rejected') COLLATE utf8mb4_unicode_ci DEFAULT 'Pending',
  `approved_by` int DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL,
  `rejection_reason` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_deleted` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`correction_id`),
  KEY `record_id` (`record_id`),
  KEY `employee_id` (`employee_id`),
  KEY `approved_by` (`approved_by`),
  CONSTRAINT `attendance_correction_ibfk_1` FOREIGN KEY (`record_id`) REFERENCES `attendance_record` (`record_id`),
  CONSTRAINT `attendance_correction_ibfk_2` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `attendance_correction_ibfk_3` FOREIGN KEY (`approved_by`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance_correction`
--

LOCK TABLES `attendance_correction` WRITE;
/*!40000 ALTER TABLE `attendance_correction` DISABLE KEYS */;
/*!40000 ALTER TABLE `attendance_correction` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance_record`
--

DROP TABLE IF EXISTS `attendance_record`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance_record` (
  `record_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `date` date NOT NULL,
  `clock_in` datetime DEFAULT NULL,
  `clock_out` datetime DEFAULT NULL,
  `status` enum('Present','Absent','Late','Half Day','On Leave') COLLATE utf8mb4_unicode_ci DEFAULT 'Absent',
  `total_worked_hours` decimal(5,2) DEFAULT NULL,
  `late_minutes` int DEFAULT '0',
  `early_departure_minutes` int DEFAULT '0',
  `overtime_hours` decimal(5,2) DEFAULT '0.00',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `approved_by` int DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_deleted` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`record_id`),
  KEY `employee_id` (`employee_id`),
  KEY `approved_by` (`approved_by`),
  CONSTRAINT `attendance_record_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `attendance_record_ibfk_2` FOREIGN KEY (`approved_by`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance_record`
--

LOCK TABLES `attendance_record` WRITE;
/*!40000 ALTER TABLE `attendance_record` DISABLE KEYS */;
INSERT INTO `attendance_record` VALUES (1,5,'2025-09-15','2025-09-15 11:18:23',NULL,'Present',NULL,0,0,0.00,NULL,NULL,NULL,'2025-09-15 04:18:23','2025-09-15 04:18:23',0),(3,5,'2025-09-16','2025-09-16 08:08:41','2025-09-16 16:56:08','Present',8.79,9,0,0.00,'Clock-in via Private IP',NULL,NULL,'2025-09-16 01:08:41','2025-09-16 09:56:08',0),(4,4,'2025-09-16','2025-09-16 09:22:31',NULL,'Present',NULL,0,0,0.00,'Clock-in via Private IP',NULL,NULL,'2025-09-16 02:22:31','2025-09-16 02:22:31',0),(5,9,'2025-09-16','2025-09-16 09:42:33',NULL,'Present',NULL,0,0,0.00,'Clock-in via location (distance: 7.00 meters)',NULL,NULL,'2025-09-16 02:42:33','2025-09-16 02:42:33',0),(6,3,'2025-09-16','2025-09-16 08:08:41','2025-09-16 16:23:55','Present',8.25,9,0,0.00,'Clock-in via Private IP',NULL,NULL,'2025-09-16 08:58:45','2025-09-16 09:23:55',0),(7,5,'2025-09-22','2025-09-22 09:56:01',NULL,'Present',NULL,116,0,0.00,'Clock-in via Private IP',NULL,NULL,'2025-09-22 02:56:01','2025-09-22 02:56:01',0);
/*!40000 ALTER TABLE `attendance_record` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company`
--

DROP TABLE IF EXISTS `company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company` (
  `company_id` int NOT NULL AUTO_INCREMENT,
  `company_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_address` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `company_email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `company_phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `company_logo_path` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'Path to the company logo image file (e.g., /uploads/logos/company1.png)',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`company_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company`
--

LOCK TABLES `company` WRITE;
/*!40000 ALTER TABLE `company` DISABLE KEYS */;
INSERT INTO `company` VALUES (1,'ssb','nongbuathong',NULL,NULL,NULL,'2025-09-11 09:56:43','2025-09-11 09:56:43');
/*!40000 ALTER TABLE `company` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `department`
--

DROP TABLE IF EXISTS `department`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `department` (
  `department_id` int NOT NULL AUTO_INCREMENT,
  `department_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `manager_id` int DEFAULT NULL,
  `location` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`department_id`),
  KEY `manager_id` (`manager_id`),
  CONSTRAINT `department_ibfk_1` FOREIGN KEY (`manager_id`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `department`
--

LOCK TABLES `department` WRITE;
/*!40000 ALTER TABLE `department` DISABLE KEYS */;
INSERT INTO `department` VALUES (1,'Human Resources',NULL,NULL,'Handles all HR related activities','2025-07-04 06:46:14','2025-07-04 06:46:14'),(2,'Finance',NULL,NULL,'Manages company finances and payroll','2025-07-04 06:46:14','2025-07-04 06:46:14'),(3,'IT',NULL,NULL,'Information Technology Department','2025-07-04 06:46:14','2025-07-04 06:46:14'),(4,'Operations',NULL,NULL,'Daily business operations','2025-07-04 06:46:14','2025-07-04 06:46:14'),(5,'Board Director',NULL,NULL,'Board Director','2025-08-27 03:57:40','2025-08-27 03:57:40');
/*!40000 ALTER TABLE `department` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employee`
--

DROP TABLE IF EXISTS `employee`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employee` (
  `employee_id` int NOT NULL AUTO_INCREMENT,
  `employee_code` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `first_name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gender` enum('Male','Female','Other') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `city` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `state` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `postal_code` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `country` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hire_date` date NOT NULL,
  `position_id` int DEFAULT NULL,
  `department_id` int DEFAULT NULL,
  `manager_id` int DEFAULT NULL,
  `employment_type` enum('Full-time','Part-time','Contract','Temporary') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('Active','Inactive','Suspended','Terminated') COLLATE utf8mb4_unicode_ci DEFAULT 'Active',
  `profile_picture` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `company_id` int NOT NULL,
  PRIMARY KEY (`employee_id`),
  UNIQUE KEY `employee_code` (`employee_code`),
  UNIQUE KEY `email` (`email`),
  KEY `employees_positions_FK` (`position_id`),
  KEY `employees_employees_FK` (`manager_id`),
  KEY `employees_departments_FK` (`department_id`),
  KEY `employees_company_FK_idx` (`company_id`),
  CONSTRAINT `employees_company_FK` FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`),
  CONSTRAINT `employees_departments_FK` FOREIGN KEY (`department_id`) REFERENCES `department` (`department_id`),
  CONSTRAINT `employees_employees_FK` FOREIGN KEY (`manager_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `employees_positions_FK` FOREIGN KEY (`position_id`) REFERENCES `position` (`position_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employee`
--

LOCK TABLES `employee` WRITE;
/*!40000 ALTER TABLE `employee` DISABLE KEYS */;
INSERT INTO `employee` VALUES (1,'s1','pey','soudlor','Male','1988-11-06','peaitc1@gmail.com','02094142429','nongnieng village','xaysettha','vientiane','','LA','2025-07-09',2,1,1,'Part-time','Active',NULL,'2025-07-09 09:58:32','2025-09-11 09:57:15',1),(3,'s2','khanxay','youchantai','Male','1988-11-06','seaigang@hotmail.com','94142429','NongNieng village','xaysettha','vientiane','12345','LA','2025-07-15',NULL,1,NULL,'Part-time','Active',NULL,'2025-07-15 02:03:46','2025-09-11 09:57:15',1),(4,'s3','khanxay','youchantai1','Male','1988-11-06','khanxay.y@ssbmicrofinance.com',NULL,NULL,NULL,NULL,NULL,NULL,'2025-07-22',NULL,NULL,NULL,'Temporary','Active',NULL,'2025-07-22 03:03:59','2025-09-11 09:57:15',1),(5,'s4','daosavai','Jaileuths','Female','1993-04-06','peaitc@gmail.com','23470007','Nongnieng village','xaysettha','vientiane','','LA','1993-08-11',5,1,5,'Full-time','Active',NULL,'2025-08-12 06:23:55','2025-09-12 05:42:01',1),(6,'s5','anya','youchantai','Female','2023-04-09','anya@gmail.com','02099349790','Nongnieng Village','xaysettha','vientiane','1110101','LA','2025-08-07',6,3,NULL,'Part-time','Active',NULL,'2025-08-12 06:54:24','2025-09-12 05:57:22',1),(8,'s6','saiyavong','sinbandith','Male','1983-01-01','saiyavong.s@ssbmicrofinance.com','22200484','nongbuathong','chanthabouri','vientiane','','LA','2025-08-01',9,5,8,'Full-time','Active',NULL,'2025-08-27 03:52:12','2025-09-12 05:22:54',1),(9,'s7','vatthana','xayyasy','Male','1995-01-12','it@ssbmicrofinance.com','02058645754','ບ້ານ ໂນນຄໍ້','ໄຊເສດຖາ','ນະຄອນຫຼວງວຽງຈັນ','','LA','2024-12-01',6,3,NULL,'Full-time','Active',NULL,'2025-09-12 04:43:19','2025-09-12 05:56:55',1);
/*!40000 ALTER TABLE `employee` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employee_leave_balance`
--

DROP TABLE IF EXISTS `employee_leave_balance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employee_leave_balance` (
  `balance_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `leave_type_id` int DEFAULT NULL,
  `total_days` int NOT NULL,
  `used_days` int DEFAULT '0',
  `remaining_days` int GENERATED ALWAYS AS ((`total_days` - `used_days`)) STORED,
  `year` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`balance_id`),
  UNIQUE KEY `employee_id` (`employee_id`,`leave_type_id`,`year`),
  KEY `leave_type_id` (`leave_type_id`),
  CONSTRAINT `employee_leave_balance_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `employee_leave_balance_ibfk_2` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_type` (`leave_type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employee_leave_balance`
--

LOCK TABLES `employee_leave_balance` WRITE;
/*!40000 ALTER TABLE `employee_leave_balance` DISABLE KEYS */;
/*!40000 ALTER TABLE `employee_leave_balance` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employee_salary`
--

DROP TABLE IF EXISTS `employee_salary`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employee_salary` (
  `salary_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `structure_id` int DEFAULT NULL,
  `basic_salary` decimal(12,2) NOT NULL,
  `effective_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `bank_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bank_account` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `account_holder_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tax_id` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`salary_id`),
  KEY `employee_id` (`employee_id`),
  KEY `structure_id` (`structure_id`),
  CONSTRAINT `employee_salary_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `employee_salary_ibfk_2` FOREIGN KEY (`structure_id`) REFERENCES `salary_structure` (`structure_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employee_salary`
--

LOCK TABLES `employee_salary` WRITE;
/*!40000 ALTER TABLE `employee_salary` DISABLE KEYS */;
/*!40000 ALTER TABLE `employee_salary` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employee_schedule`
--

DROP TABLE IF EXISTS `employee_schedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employee_schedule` (
  `employee_schedule_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `schedule_id` int DEFAULT NULL,
  `effective_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`employee_schedule_id`),
  KEY `employee_id` (`employee_id`),
  KEY `schedule_id` (`schedule_id`),
  CONSTRAINT `employee_schedule_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `employee_schedule_ibfk_2` FOREIGN KEY (`schedule_id`) REFERENCES `work_schedule` (`schedule_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employee_schedule`
--

LOCK TABLES `employee_schedule` WRITE;
/*!40000 ALTER TABLE `employee_schedule` DISABLE KEYS */;
/*!40000 ALTER TABLE `employee_schedule` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_application`
--

DROP TABLE IF EXISTS `leave_application`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_application` (
  `application_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `leave_type_id` int DEFAULT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `days_count` decimal(5,1) NOT NULL DEFAULT '0.0' COMMENT 'Automatically calculated based on periods and dates',
  `reason` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('Pending','Approved','Rejected','Cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'Pending',
  `approved_by` int DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL,
  `rejection_reason` text COLLATE utf8mb4_unicode_ci,
  `emergency_contact` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `first_day_period` enum('full-day','morning','afternoon') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'full-day' COMMENT 'full-day: 08:00-17:00, morning: 08:00-12:00, afternoon: 13:00-17:00',
  `last_day_period` enum('full-day','morning','afternoon') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'full-day' COMMENT 'full-day: 08:00-17:00, morning: 08:00-12:00, afternoon: 13:00-17:00',
  `attachment` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'Path to attached file',
  `replacement_person_id` int DEFAULT NULL,
  PRIMARY KEY (`application_id`),
  KEY `employee_id` (`employee_id`),
  KEY `leave_type_id` (`leave_type_id`),
  KEY `approved_by` (`approved_by`),
  KEY `fk_leave_application_replacement` (`replacement_person_id`),
  CONSTRAINT `fk_leave_application_replacement` FOREIGN KEY (`replacement_person_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `leave_application_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `leave_application_ibfk_2` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_type` (`leave_type_id`),
  CONSTRAINT `leave_application_ibfk_3` FOREIGN KEY (`approved_by`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_application`
--

LOCK TABLES `leave_application` WRITE;
/*!40000 ALTER TABLE `leave_application` DISABLE KEYS */;
INSERT INTO `leave_application` VALUES (25,3,1,'2025-09-04','2025-09-09',3.5,'annual leave on created','Approved',NULL,NULL,NULL,'Daosavai Jayleuth','2025-08-27 02:22:55','2025-09-05 07:03:41','full-day','morning',NULL,NULL),(26,3,1,'2025-09-01','2025-09-03',2.5,'annual leave on test created','Pending',NULL,NULL,NULL,'Daosavai Jayleuth','2025-08-29 06:51:05','2025-08-29 06:51:05','full-day','morning',NULL,NULL),(30,3,1,'2025-09-08','2025-09-08',1.0,'test annual leave 2025','Pending',NULL,NULL,NULL,'Daosavai Jayleuth','2025-09-04 08:10:52','2025-09-05 01:59:35','full-day','full-day',NULL,NULL),(31,1,1,'2025-09-12','2025-09-12',1.0,'test new annual leave','Pending',NULL,NULL,NULL,'Daosavai Jayleuth','2025-09-08 00:48:16','2025-09-08 00:48:16','full-day','full-day',NULL,NULL);
/*!40000 ALTER TABLE `leave_application` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_application_approver`
--

DROP TABLE IF EXISTS `leave_application_approver`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_application_approver` (
  `id` int NOT NULL AUTO_INCREMENT,
  `application_id` int NOT NULL,
  `approver_id` int NOT NULL,
  `approver_order` int NOT NULL,
  `status` enum('Pending','Approved','Rejected') COLLATE utf8mb4_unicode_ci DEFAULT 'Pending',
  `action_at` datetime DEFAULT NULL,
  `rejection_reason` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `application_id` (`application_id`),
  KEY `approver_id` (`approver_id`),
  CONSTRAINT `leave_application_approver_ibfk_1` FOREIGN KEY (`application_id`) REFERENCES `leave_application` (`application_id`),
  CONSTRAINT `leave_application_approver_ibfk_2` FOREIGN KEY (`approver_id`) REFERENCES `leave_approver` (`approver_id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_application_approver`
--

LOCK TABLES `leave_application_approver` WRITE;
/*!40000 ALTER TABLE `leave_application_approver` DISABLE KEYS */;
INSERT INTO `leave_application_approver` VALUES (1,25,1,1,'Approved','2025-09-05 14:03:41','annual leave on created','2025-08-27 02:22:55','2025-09-05 07:03:41'),(2,26,1,1,'Approved','2025-09-05 13:51:35','annual leave on test created','2025-08-29 06:51:05','2025-09-05 06:51:35'),(3,26,6,2,'Pending',NULL,NULL,'2025-08-29 06:51:05','2025-08-29 06:51:05'),(10,30,1,1,'Approved','2025-09-05 11:35:21','test annual leave 2025','2025-09-04 08:10:52','2025-09-05 04:35:21'),(11,30,6,2,'Pending',NULL,NULL,'2025-09-04 08:10:52','2025-09-04 08:10:52'),(12,31,1,1,'Pending',NULL,NULL,'2025-09-08 00:48:16','2025-09-08 00:48:16'),(13,31,6,2,'Pending',NULL,NULL,'2025-09-08 00:48:16','2025-09-08 00:48:16');
/*!40000 ALTER TABLE `leave_application_approver` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_approver`
--

DROP TABLE IF EXISTS `leave_approver`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_approver` (
  `approver_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `department_id` int DEFAULT NULL,
  `leave_type_id` int DEFAULT NULL,
  `approver_order` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`approver_id`),
  KEY `employee_id` (`employee_id`),
  KEY `department_id` (`department_id`),
  KEY `leave_type_id` (`leave_type_id`),
  CONSTRAINT `leave_approver_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `leave_approver_ibfk_2` FOREIGN KEY (`department_id`) REFERENCES `department` (`department_id`),
  CONSTRAINT `leave_approver_ibfk_3` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_type` (`leave_type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_approver`
--

LOCK TABLES `leave_approver` WRITE;
/*!40000 ALTER TABLE `leave_approver` DISABLE KEYS */;
INSERT INTO `leave_approver` VALUES (1,5,1,NULL,1,'2025-08-22 08:30:29','2025-08-22 08:30:29'),(6,4,NULL,NULL,2,'2025-08-29 04:55:19','2025-08-29 04:55:19');
/*!40000 ALTER TABLE `leave_approver` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_type`
--

DROP TABLE IF EXISTS `leave_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_type` (
  `leave_type_id` int NOT NULL AUTO_INCREMENT,
  `leave_type_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `is_paid` tinyint(1) DEFAULT '1',
  `requires_approval` tinyint(1) DEFAULT '1',
  `max_days_per_year` int DEFAULT NULL,
  `carry_forward_days` int DEFAULT '0',
  `carry_forward_expiry_months` int DEFAULT '12',
  `gender_restriction` enum('None','Male','Female') COLLATE utf8mb4_unicode_ci DEFAULT 'None',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`leave_type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_type`
--

LOCK TABLES `leave_type` WRITE;
/*!40000 ALTER TABLE `leave_type` DISABLE KEYS */;
INSERT INTO `leave_type` VALUES (1,'Annual Leave',NULL,1,1,15,0,12,'None','2025-07-04 06:46:24','2025-07-04 06:46:24'),(2,'Sick Leave',NULL,1,1,10,0,12,'None','2025-07-04 06:46:24','2025-07-04 06:46:24'),(3,'Maternity Leave',NULL,1,1,90,0,12,'None','2025-07-04 06:46:24','2025-07-04 06:46:24'),(4,'Paternity Leave',NULL,1,1,15,0,12,'None','2025-07-04 06:46:24','2025-07-04 06:46:24'),(5,'Unpaid Leave',NULL,0,1,NULL,0,12,'None','2025-07-04 06:46:24','2025-07-04 06:46:24');
/*!40000 ALTER TABLE `leave_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notification`
--

DROP TABLE IF EXISTS `notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notification` (
  `notification_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `title` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `notification_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `related_id` int DEFAULT NULL,
  `related_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`notification_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `notification_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notification`
--

LOCK TABLES `notification` WRITE;
/*!40000 ALTER TABLE `notification` DISABLE KEYS */;
/*!40000 ALTER TABLE `notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `notification_id` int NOT NULL AUTO_INCREMENT,
  `recipient_id` int NOT NULL,
  `type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `data` json DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`notification_id`),
  KEY `recipient_id` (`recipient_id`),
  CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`recipient_id`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payroll_entry`
--

DROP TABLE IF EXISTS `payroll_entry`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payroll_entry` (
  `entry_id` int NOT NULL AUTO_INCREMENT,
  `period_id` int DEFAULT NULL,
  `employee_id` int DEFAULT NULL,
  `total_earnings` decimal(12,2) NOT NULL,
  `total_deductions` decimal(12,2) NOT NULL,
  `net_pay` decimal(12,2) NOT NULL,
  `payment_method` enum('Bank Transfer','Cash','Cheque') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('Pending','Paid','Cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'Pending',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`entry_id`),
  KEY `period_id` (`period_id`),
  KEY `employee_id` (`employee_id`),
  CONSTRAINT `payroll_entry_ibfk_1` FOREIGN KEY (`period_id`) REFERENCES `payroll_period` (`period_id`),
  CONSTRAINT `payroll_entry_ibfk_2` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payroll_entry`
--

LOCK TABLES `payroll_entry` WRITE;
/*!40000 ALTER TABLE `payroll_entry` DISABLE KEYS */;
/*!40000 ALTER TABLE `payroll_entry` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payroll_entry_detail`
--

DROP TABLE IF EXISTS `payroll_entry_detail`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payroll_entry_detail` (
  `detail_id` int NOT NULL AUTO_INCREMENT,
  `entry_id` int DEFAULT NULL,
  `component_id` int DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`detail_id`),
  KEY `entry_id` (`entry_id`),
  KEY `component_id` (`component_id`),
  CONSTRAINT `payroll_entry_detail_ibfk_1` FOREIGN KEY (`entry_id`) REFERENCES `payroll_entry` (`entry_id`),
  CONSTRAINT `payroll_entry_detail_ibfk_2` FOREIGN KEY (`component_id`) REFERENCES `salary_component` (`component_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payroll_entry_detail`
--

LOCK TABLES `payroll_entry_detail` WRITE;
/*!40000 ALTER TABLE `payroll_entry_detail` DISABLE KEYS */;
/*!40000 ALTER TABLE `payroll_entry_detail` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payroll_period`
--

DROP TABLE IF EXISTS `payroll_period`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payroll_period` (
  `period_id` int NOT NULL AUTO_INCREMENT,
  `period_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `payment_date` date NOT NULL,
  `status` enum('Draft','Processing','Completed','Cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'Draft',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`period_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payroll_period`
--

LOCK TABLES `payroll_period` WRITE;
/*!40000 ALTER TABLE `payroll_period` DISABLE KEYS */;
/*!40000 ALTER TABLE `payroll_period` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `performance_criteria`
--

DROP TABLE IF EXISTS `performance_criteria`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `performance_criteria` (
  `criteria_id` int NOT NULL AUTO_INCREMENT,
  `form_id` int DEFAULT NULL,
  `criteria_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `weight` decimal(5,2) DEFAULT '1.00',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`criteria_id`),
  KEY `form_id` (`form_id`),
  CONSTRAINT `performance_criteria_ibfk_1` FOREIGN KEY (`form_id`) REFERENCES `performance_form` (`form_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `performance_criteria`
--

LOCK TABLES `performance_criteria` WRITE;
/*!40000 ALTER TABLE `performance_criteria` DISABLE KEYS */;
/*!40000 ALTER TABLE `performance_criteria` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `performance_cycle`
--

DROP TABLE IF EXISTS `performance_cycle`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `performance_cycle` (
  `cycle_id` int NOT NULL AUTO_INCREMENT,
  `cycle_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `status` enum('Draft','Active','Completed','Cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'Draft',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`cycle_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `performance_cycle`
--

LOCK TABLES `performance_cycle` WRITE;
/*!40000 ALTER TABLE `performance_cycle` DISABLE KEYS */;
/*!40000 ALTER TABLE `performance_cycle` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `performance_form`
--

DROP TABLE IF EXISTS `performance_form`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `performance_form` (
  `form_id` int NOT NULL AUTO_INCREMENT,
  `form_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`form_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `performance_form`
--

LOCK TABLES `performance_form` WRITE;
/*!40000 ALTER TABLE `performance_form` DISABLE KEYS */;
/*!40000 ALTER TABLE `performance_form` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `performance_review`
--

DROP TABLE IF EXISTS `performance_review`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `performance_review` (
  `review_id` int NOT NULL AUTO_INCREMENT,
  `cycle_id` int DEFAULT NULL,
  `employee_id` int DEFAULT NULL,
  `reviewer_id` int DEFAULT NULL,
  `form_id` int DEFAULT NULL,
  `review_date` date DEFAULT NULL,
  `overall_rating` decimal(3,1) DEFAULT NULL,
  `comments` text COLLATE utf8mb4_unicode_ci,
  `status` enum('Draft','Completed','Cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'Draft',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`review_id`),
  KEY `cycle_id` (`cycle_id`),
  KEY `employee_id` (`employee_id`),
  KEY `reviewer_id` (`reviewer_id`),
  KEY `form_id` (`form_id`),
  CONSTRAINT `performance_review_ibfk_1` FOREIGN KEY (`cycle_id`) REFERENCES `performance_cycle` (`cycle_id`),
  CONSTRAINT `performance_review_ibfk_2` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `performance_review_ibfk_3` FOREIGN KEY (`reviewer_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `performance_review_ibfk_4` FOREIGN KEY (`form_id`) REFERENCES `performance_form` (`form_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `performance_review`
--

LOCK TABLES `performance_review` WRITE;
/*!40000 ALTER TABLE `performance_review` DISABLE KEYS */;
/*!40000 ALTER TABLE `performance_review` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `performance_review_detail`
--

DROP TABLE IF EXISTS `performance_review_detail`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `performance_review_detail` (
  `detail_id` int NOT NULL AUTO_INCREMENT,
  `review_id` int DEFAULT NULL,
  `criteria_id` int DEFAULT NULL,
  `rating` int DEFAULT NULL,
  `comments` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`detail_id`),
  KEY `review_id` (`review_id`),
  KEY `criteria_id` (`criteria_id`),
  CONSTRAINT `performance_review_detail_ibfk_1` FOREIGN KEY (`review_id`) REFERENCES `performance_review` (`review_id`),
  CONSTRAINT `performance_review_detail_ibfk_2` FOREIGN KEY (`criteria_id`) REFERENCES `performance_criteria` (`criteria_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `performance_review_detail`
--

LOCK TABLES `performance_review_detail` WRITE;
/*!40000 ALTER TABLE `performance_review_detail` DISABLE KEYS */;
/*!40000 ALTER TABLE `performance_review_detail` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permission`
--

DROP TABLE IF EXISTS `permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permission` (
  `permission_id` int NOT NULL AUTO_INCREMENT,
  `permission_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`permission_id`),
  UNIQUE KEY `permission_name` (`permission_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permission`
--

LOCK TABLES `permission` WRITE;
/*!40000 ALTER TABLE `permission` DISABLE KEYS */;
/*!40000 ALTER TABLE `permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `position`
--

DROP TABLE IF EXISTS `position`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `position` (
  `position_id` int NOT NULL AUTO_INCREMENT,
  `position_title` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `department_id` int DEFAULT NULL,
  `job_description` text COLLATE utf8mb4_unicode_ci,
  `minimum_salary` decimal(12,2) DEFAULT NULL,
  `maximum_salary` decimal(12,2) DEFAULT NULL,
  `is_management` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`position_id`),
  KEY `department_id` (`department_id`),
  CONSTRAINT `position_ibfk_1` FOREIGN KEY (`department_id`) REFERENCES `department` (`department_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `position`
--

LOCK TABLES `position` WRITE;
/*!40000 ALTER TABLE `position` DISABLE KEYS */;
INSERT INTO `position` VALUES (1,'HR Manager',1,NULL,NULL,NULL,1,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(2,'HR Officer',1,NULL,NULL,NULL,0,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(3,'Finance Manager',2,NULL,NULL,NULL,1,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(4,'Accountant',2,NULL,NULL,NULL,0,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(5,'IT Manager',3,NULL,NULL,NULL,1,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(6,'Software Developer',3,NULL,NULL,NULL,0,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(7,'Operations Manager',4,NULL,NULL,NULL,1,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(8,'Operations Staff',4,NULL,NULL,NULL,0,'2025-07-04 06:46:19','2025-07-04 06:46:19'),(9,'Deputy Director',5,NULL,NULL,NULL,1,'2025-08-27 03:58:33','2025-08-27 03:58:33'),(10,'Director',5,NULL,NULL,NULL,1,'2025-08-27 03:58:52','2025-08-27 03:59:36'),(11,'Inspector Director',5,NULL,NULL,NULL,1,'2025-08-27 03:59:36','2025-08-27 03:59:36');
/*!40000 ALTER TABLE `position` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `refresh_token`
--

DROP TABLE IF EXISTS `refresh_token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `refresh_token` (
  `token_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `token` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `revoked` tinyint(1) DEFAULT '0',
  `ip_address` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`token_id`),
  UNIQUE KEY `token` (`token`),
  KEY `refresh_tokens_user_FK` (`user_id`),
  CONSTRAINT `refresh_tokens_user_FK` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=891 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `refresh_token`
--

LOCK TABLES `refresh_token` WRITE;
/*!40000 ALTER TABLE `refresh_token` DISABLE KEYS */;
INSERT INTO `refresh_token` VALUES (1,3,'537db033-5883-4c5d-8b8a-65e85134f212','2025-08-12 08:31:17','2025-08-11 01:31:17',0,NULL,NULL),(2,3,'355c6d08-791c-4b46-b640-0e9b147f946d','2025-08-12 08:39:08','2025-08-11 01:39:08',0,NULL,NULL),(3,3,'8a036f9c-0378-45d0-acd5-efbde479ddab','2025-08-12 08:40:57','2025-08-11 01:40:57',0,NULL,NULL),(4,3,'b422cb6e-afa9-4275-983b-b8624221a507','2025-08-12 08:43:02','2025-08-11 01:43:02',0,NULL,NULL),(5,3,'c4f147b4-ee5e-4dae-81d7-1e50b115d92b','2025-08-12 08:45:00','2025-08-11 01:45:00',0,NULL,NULL),(6,3,'378f4549-9319-479f-bdac-20b64cfb4f39','2025-08-12 08:48:48','2025-08-11 01:48:48',0,NULL,NULL),(7,3,'09ac9475-4be6-4197-bcf8-e18cc0238637','2025-08-12 09:12:49','2025-08-11 02:12:49',0,NULL,NULL),(8,3,'81a9ecc4-a35a-46d3-9428-0ac45c72d6e9','2025-08-12 10:54:54','2025-08-11 03:54:54',0,NULL,NULL),(9,3,'42b8f9c4-a937-41d5-a642-bbbb439a190f','2025-08-12 10:55:42','2025-08-11 03:55:42',0,NULL,NULL),(10,3,'d466d3d2-993b-4424-8906-1550bfca53c0','2025-08-12 11:01:18','2025-08-11 04:01:18',0,NULL,NULL),(11,3,'82004ecf-2ccf-4a1f-918e-362950c53674','2025-08-12 11:04:12','2025-08-11 04:04:12',0,NULL,NULL),(12,3,'fb4a4f2b-24eb-4ade-9585-2b8783943c57','2025-08-12 11:07:48','2025-08-11 04:07:48',0,NULL,NULL),(13,3,'1b3be690-772d-4cf0-8dc6-c441ebe4e292','2025-08-12 11:17:14','2025-08-11 04:17:14',0,NULL,NULL),(14,3,'c21977b1-a16c-429b-af1c-22eba425e04e','2025-08-12 11:24:58','2025-08-11 04:24:58',0,NULL,NULL),(15,3,'64e310ed-34e0-4690-9e07-fbc98c767b6e','2025-08-12 11:27:48','2025-08-11 04:27:48',0,NULL,NULL),(16,3,'23048f90-60a6-40d5-bf92-04ce6e1cac92','2025-08-12 11:34:52','2025-08-11 04:34:52',0,NULL,NULL),(17,3,'51e72757-e1a5-425b-8b90-5dbd57a02f2f','2025-08-12 11:36:42','2025-08-11 04:36:42',0,NULL,NULL),(18,3,'c4bb3816-cc8c-4087-80bf-dc218fa89f0f','2025-08-12 11:47:30','2025-08-11 04:47:30',0,NULL,NULL),(19,3,'2836cc59-b4d8-406f-8ed0-820dcf164277','2025-08-11 12:21:24','2025-08-11 05:18:24',0,NULL,NULL),(20,3,'f2525f44-765e-4f2a-88b5-e9ae20d36ab3','2025-08-11 13:38:54','2025-08-11 06:35:54',0,NULL,NULL),(21,3,'22a7fbb7-adbe-4a05-912e-5509e8b2c567','2025-08-11 14:13:23','2025-08-11 07:10:23',0,NULL,NULL),(22,3,'9cf7b153-6bc0-4887-9fe3-5ba5053974bb','2025-08-11 15:05:22','2025-08-11 08:02:22',0,NULL,NULL),(23,3,'2e37ac4e-2ff3-4f6c-9f41-a974821a0c65','2025-08-11 15:10:58','2025-08-11 08:07:58',0,NULL,NULL),(24,3,'7eba5b72-03b5-48b5-953a-09099ddcf0a6','2025-08-11 15:14:02','2025-08-11 08:11:02',0,NULL,NULL),(25,3,'c534d2b4-a352-4d29-9078-834e360282ec','2025-08-11 15:26:55','2025-08-11 08:23:55',0,NULL,NULL),(26,3,'47f909d8-da98-4701-8ecc-98903a653a0a','2025-08-11 15:35:10','2025-08-11 08:32:10',0,NULL,NULL),(27,3,'06208aa4-494c-425c-bdf2-4d72516a227d','2025-08-11 15:38:59','2025-08-11 08:35:59',0,NULL,NULL),(28,3,'ee93f675-856a-4368-8c0e-01604856d6ae','2025-08-11 16:00:49','2025-08-11 08:57:49',0,NULL,NULL),(29,3,'8b811123-10fa-4be2-8c1f-7551bf2d67ac','2025-08-11 16:02:00','2025-08-11 08:59:00',0,NULL,NULL),(30,3,'86911cab-b331-4bb5-a91e-2bad3363d444','2025-08-11 16:06:10','2025-08-11 09:03:10',0,NULL,NULL),(31,3,'6e9ff81c-baec-4cf4-bdf4-f3d14c322c28','2025-08-11 16:07:10','2025-08-11 09:04:10',0,NULL,NULL),(32,3,'31691d63-384e-4b15-8301-1e91e042ac64','2025-08-11 16:10:13','2025-08-11 09:07:13',0,NULL,NULL),(33,3,'74ea1131-349f-4b15-86cb-eca01feded5c','2025-08-11 16:18:20','2025-08-11 09:15:20',0,NULL,NULL),(34,3,'15920ff3-b846-481d-8e43-dad231b7cbd2','2025-08-11 16:23:06','2025-08-11 09:20:06',0,NULL,NULL),(35,3,'650b5059-2657-4d27-a897-350e8ac209fe','2025-08-11 16:28:03','2025-08-11 09:25:03',0,NULL,NULL),(36,3,'29b03ffd-8769-4194-bb8c-52909e239f90','2025-08-11 16:30:51','2025-08-11 09:27:51',0,NULL,NULL),(37,3,'f9cad238-1252-4241-b679-9912cf989952','2025-08-11 16:33:17','2025-08-11 09:30:17',0,NULL,NULL),(38,3,'2ea68e27-6d98-4d21-9528-18348f761356','2025-08-11 16:35:38','2025-08-11 09:32:38',0,NULL,NULL),(39,3,'185ff095-a02c-4169-803b-93e2c1d57214','2025-08-11 16:35:54','2025-08-11 09:32:54',0,NULL,NULL),(40,3,'1bb0356a-6751-44c6-9d0e-4303839428d9','2025-08-11 16:40:38','2025-08-11 09:37:38',0,NULL,NULL),(41,3,'2501bd80-6da4-493c-8c19-1950e798c995','2025-08-11 16:42:05','2025-08-11 09:39:05',0,NULL,NULL),(42,3,'27625b0e-9730-4cca-89be-29d277fd2b4c','2025-08-11 16:44:19','2025-08-11 09:41:19',0,NULL,NULL),(43,3,'54ca124c-9c36-4591-8258-9abc54c9a6dc','2025-08-11 16:57:23','2025-08-11 09:54:23',0,NULL,NULL),(44,3,'e0743345-5dd8-4f37-8864-b821742fb85d','2025-08-11 17:14:04','2025-08-11 10:11:04',0,NULL,NULL),(45,3,'1a3eb614-b145-4a80-8255-234727cb98c2','2025-08-11 17:17:57','2025-08-11 10:14:57',0,NULL,NULL),(46,3,'94e2001b-9aad-401f-ab13-bd996196e9aa','2025-08-11 17:20:53','2025-08-11 10:17:53',0,NULL,NULL),(47,3,'522b2614-5516-4eef-bc2d-fda199eb1ef1','2025-08-12 08:26:48','2025-08-12 01:23:48',0,NULL,NULL),(48,3,'3133dc2f-1f37-4403-8cf5-b187c643ad34','2025-08-12 08:45:14','2025-08-12 01:42:14',0,NULL,NULL),(51,3,'4ea7fccc-cfc8-434b-8047-490a6e76f171','2025-08-12 08:54:09','2025-08-12 01:51:09',0,NULL,NULL),(54,3,'1b67870f-f30a-4544-b926-b9b0558d147c','2025-08-12 09:04:15','2025-08-12 02:01:15',0,NULL,NULL),(63,3,'0cf9ab69-7eee-42e2-a898-210ae0bc6a3b','2025-08-12 09:20:02','2025-08-12 02:17:02',0,NULL,NULL),(68,1,'8aac153b-3f57-4aac-bf8c-990685f6ce9b','2025-08-12 09:27:12','2025-08-12 02:24:12',0,NULL,NULL),(71,1,'97c9352c-6e67-40fc-9e8d-603683c9fb70','2025-08-12 09:31:33','2025-08-12 02:28:33',0,NULL,NULL),(75,1,'c3ff79f7-5f03-40b3-9088-2f7d8b5c1d8a','2025-08-12 09:36:27','2025-08-12 02:33:27',0,NULL,NULL),(76,3,'e92cb84a-7ca4-4a1f-91bc-3a89e7ce3221','2025-08-12 10:01:08','2025-08-12 02:58:08',0,NULL,NULL),(77,3,'c355cc5f-a188-481f-9809-8cef3b7f3caa','2025-08-12 10:26:51','2025-08-12 03:23:51',0,NULL,NULL),(90,1,'f040a32b-7519-4da3-b586-867ce0d40cad','2025-08-12 10:45:01','2025-08-12 03:42:01',0,NULL,NULL),(93,1,'c2eed58e-0fd6-4218-858c-138cce55c2b8','2025-08-12 11:43:43','2025-08-12 04:39:43',0,NULL,NULL),(95,1,'7f4d5e30-fe1a-47ad-bda3-126e7a3a0226','2025-08-12 11:45:42','2025-08-12 04:41:42',0,NULL,NULL),(100,1,'36a36906-7d85-4fa9-8f14-3c7c2f8e9598','2025-08-12 13:31:21','2025-08-12 06:01:21',0,NULL,NULL),(102,1,'26e63eb1-554c-4236-9e7e-5d112f679865','2025-08-12 14:00:52','2025-08-12 06:30:52',0,NULL,NULL),(106,1,'3b1bf158-fed3-4af5-ac00-a8d11001306f','2025-08-12 15:21:02','2025-08-12 07:51:02',0,NULL,NULL),(107,1,'f6c7b854-c375-44f9-b755-448d232459a4','2025-08-12 15:47:21','2025-08-12 08:17:21',0,NULL,NULL),(108,1,'11213dda-a68d-43ff-93d6-1400b2809252','2025-08-12 15:48:33','2025-08-12 08:18:33',0,NULL,NULL),(114,1,'55eb2722-3454-4dcf-9f76-13218c5af7d9','2025-08-12 17:28:38','2025-08-12 09:58:38',0,NULL,NULL),(115,1,'3215da75-aeea-4c36-92e2-b7f4be3a3cf7','2025-08-13 08:52:37','2025-08-13 01:22:37',0,NULL,NULL),(116,1,'6c224fb3-0d36-4f92-b44f-8f88e34b6858','2025-08-13 09:07:12','2025-08-13 01:37:12',0,NULL,NULL),(119,1,'11cfea11-38b6-4823-9ebd-12145b75a7d6','2025-08-13 09:54:45','2025-08-13 02:24:45',0,NULL,NULL),(141,1,'d8277fdc-3570-426e-bde1-4d4622929870','2025-08-13 17:42:16','2025-08-13 10:12:16',0,NULL,NULL),(153,1,'000285c2-407a-46e2-ad12-355037710da5','2025-08-14 12:15:12','2025-08-14 04:45:12',0,NULL,NULL),(155,1,'7a04af2e-c976-4b9b-9de2-a01caf12cae5','2025-08-14 15:34:31','2025-08-14 08:04:31',0,NULL,NULL),(156,4,'873d7e18-8a93-4415-8126-a58653d8e3e7','2025-08-14 15:46:43','2025-08-14 08:16:43',0,NULL,NULL),(157,4,'72466f22-09eb-4f23-9427-9d05bbbdfe51','2025-08-14 16:05:20','2025-08-14 08:35:20',0,NULL,NULL),(158,3,'5c00b91c-7bd2-49c5-85ae-da470eceb758','2025-08-14 16:09:04','2025-08-14 08:39:04',0,NULL,NULL),(159,3,'d729f7ab-5093-4ef8-a46c-5c5293bbaa53','2025-08-14 16:12:49','2025-08-14 08:42:49',0,NULL,NULL),(160,3,'e60f209f-10d7-49ba-9288-f1c1bce95b39','2025-08-14 16:13:46','2025-08-14 08:43:46',0,NULL,NULL),(161,3,'5f4cb447-03b1-4136-abe3-ad6889351b7f','2025-08-14 16:16:05','2025-08-14 08:46:05',0,NULL,NULL),(186,4,'0263055e-e507-4ac5-ba32-72ea517f0a5c','2025-08-15 15:56:02','2025-08-15 08:26:02',0,NULL,NULL),(187,3,'5a5aed04-6c3f-4f8c-9ae2-270d45e4f433','2025-08-15 16:40:10','2025-08-15 09:10:10',0,NULL,NULL),(188,3,'4899b2ee-69ca-441b-a1de-c394684a7c40','2025-08-15 16:41:25','2025-08-15 09:11:25',0,NULL,NULL),(190,4,'a6a740b1-b1ff-4a0a-beb4-b4a3889a5924','2025-08-15 17:01:07','2025-08-15 09:31:07',0,NULL,NULL),(193,4,'c27a2fd0-4164-43a1-b0ad-00ccfeabdfe3','2025-08-18 09:26:06','2025-08-18 01:56:06',0,NULL,NULL),(195,4,'baac597a-42a3-4b7d-ad7e-d3fba30e34d2','2025-08-18 10:15:53','2025-08-18 02:45:53',0,NULL,NULL),(198,4,'63bd7154-0fb9-4d93-8240-3f61a99d756d','2025-08-18 11:04:03','2025-08-18 03:34:03',0,NULL,NULL),(212,4,'56b3e322-eec6-420b-ba79-7af88cce1a2f','2025-08-18 15:06:26','2025-08-18 07:36:26',0,NULL,NULL),(216,4,'4eeef41c-01e7-4524-b0aa-b91762b1578e','2025-08-18 16:11:42','2025-08-18 08:41:42',0,NULL,NULL),(218,3,'7feb8aa0-1384-46b7-ace0-15c6c47f7ca9','2025-08-18 16:38:55','2025-08-18 09:08:55',0,NULL,NULL),(219,4,'ba7493f4-79f1-4a9f-8d78-78099143275c','2025-08-18 17:13:19','2025-08-18 09:43:19',0,NULL,NULL),(220,3,'03d14a67-fd91-4d4b-a22a-1ccb71c889f5','2025-08-25 09:33:52','2025-08-25 02:03:52',0,NULL,NULL),(222,4,'dee31715-a0ae-48d2-b502-1424dbcd2bca','2025-08-25 09:52:12','2025-08-25 02:22:12',0,NULL,NULL),(223,4,'e73bc67e-11df-49ef-9fcf-e837fb7b2691','2025-08-25 16:31:11','2025-08-25 09:01:11',0,NULL,NULL),(224,4,'9d806e5f-3c74-4b4f-ad73-b769522df55b','2025-08-25 16:39:58','2025-08-25 09:09:58',0,NULL,NULL),(225,4,'ae631a99-c655-4e52-9dc8-66bd1bad9f3e','2025-08-25 16:44:23','2025-08-25 09:14:23',0,NULL,NULL),(226,4,'79572ad8-cd3b-4f63-bfac-cd2bf5b9ff9c','2025-08-25 16:45:24','2025-08-25 09:15:24',0,NULL,NULL),(227,4,'eab22a7c-8f48-443c-a565-aa1e1918fbf1','2025-08-25 16:46:25','2025-08-25 09:16:25',0,NULL,NULL),(228,4,'1b3e8f3b-52dc-43c3-8556-04c934f8e127','2025-08-25 16:59:02','2025-08-25 09:29:02',0,NULL,NULL),(230,4,'7107df06-dfe9-4050-b87a-06ef83cfcd49','2025-08-25 17:21:15','2025-08-25 09:51:15',0,NULL,NULL),(236,4,'de56ba5c-462d-4023-9f09-9a9c70f794a9','2025-08-26 09:49:25','2025-08-26 02:19:25',0,NULL,NULL),(238,3,'5fee7ec7-5a12-4c88-92a9-20a3c16d8d25','2025-08-26 10:06:55','2025-08-26 02:36:55',0,NULL,NULL),(242,3,'c6edc6b1-e09b-44db-8f39-b62d86e9f483','2025-08-26 10:29:27','2025-08-26 02:59:27',0,NULL,NULL),(245,3,'43b09bb0-6f8a-4f50-b7f8-9dd9f9826940','2025-08-26 10:58:21','2025-08-26 03:28:21',0,NULL,NULL),(247,4,'2137a547-04ae-4205-86e6-1995067479d8','2025-08-26 11:02:05','2025-08-26 03:32:05',0,NULL,NULL),(248,4,'f917008c-00f6-496d-bf20-6d412f17c212','2025-08-26 11:12:45','2025-08-26 03:42:45',0,NULL,NULL),(274,3,'9742814c-b9fc-4cde-be54-169fa1f71d08','2025-08-26 14:57:30','2025-08-26 07:27:30',0,NULL,NULL),(284,4,'284583a1-2f48-4f28-8f31-d27888f4be2c','2025-08-26 16:44:04','2025-08-26 09:14:04',0,NULL,NULL),(286,3,'0f21d647-9d72-4dc3-a2cf-dd2655b0fe20','2025-08-26 17:13:38','2025-08-26 09:43:38',0,NULL,NULL),(291,3,'a916a371-9b5a-4c3c-8551-a16d99f699aa','2025-08-27 10:11:35','2025-08-27 02:41:35',0,NULL,NULL),(295,4,'9acbebdf-32d8-40a6-a9ed-9c1da4373bae','2025-08-27 11:20:00','2025-08-27 03:50:00',0,NULL,NULL),(297,4,'d832c5ca-8cae-4594-828e-5b02c7a0d33e','2025-08-27 11:53:08','2025-08-27 04:23:08',0,NULL,NULL),(298,5,'e1702267-5270-4d7c-a3a8-604553feda56','2025-08-27 12:06:09','2025-08-27 04:36:09',0,NULL,NULL),(316,4,'5f53d52e-fc8e-429b-a286-5b82c17389fc','2025-08-27 17:20:17','2025-08-27 09:50:17',0,NULL,NULL),(331,4,'1674b030-a06b-45fa-b6db-6582d65a1886','2025-08-28 13:28:29','2025-08-28 05:58:29',0,NULL,NULL),(339,4,'30e86c87-5fcb-46b7-9294-47500ebd539b','2025-08-29 10:52:13','2025-08-29 03:22:13',0,NULL,NULL),(348,1,'0a2a6334-c2f4-412e-b85b-9dbfc7d72345','2025-08-29 13:20:11','2025-08-29 05:50:11',0,NULL,NULL),(349,3,'42c015cf-8a68-4e0a-ba68-2ba79824fd1a','2025-08-29 13:24:31','2025-08-29 05:54:31',0,NULL,NULL),(350,4,'421b786e-a170-4449-be7a-65404363a3f4','2025-08-29 13:32:17','2025-08-29 06:02:17',0,NULL,NULL),(351,3,'7b927943-6145-4130-9aac-80445f7b4161','2025-08-29 13:50:25','2025-08-29 06:20:25',0,NULL,NULL),(353,4,'7252b695-5de9-43cd-8b34-97d743fdab73','2025-08-29 14:15:07','2025-08-29 06:45:07',0,NULL,NULL),(354,3,'7fdbdccb-1aeb-4127-b8a6-ee8f311585ff','2025-08-29 14:20:09','2025-08-29 06:50:09',0,NULL,NULL),(355,4,'1fddf155-8762-4e82-9b7a-d28c6d646f49','2025-08-29 14:31:16','2025-08-29 07:01:16',0,NULL,NULL),(356,3,'94eb7b3e-f866-4dc1-890f-e5466fa05cd3','2025-08-29 14:37:30','2025-08-29 07:07:30',0,NULL,NULL),(366,4,'f832e53a-9cf8-41a1-9fe9-a7cb80b134c0','2025-08-29 17:31:13','2025-08-29 10:01:13',0,NULL,NULL),(368,3,'d47d9d61-8969-42d0-af5f-f4ddc0dfa68d','2025-08-29 22:43:10','2025-08-29 15:13:10',0,NULL,NULL),(373,4,'e0d418ec-ab2c-4798-a57c-9b292baae801','2025-09-01 09:51:47','2025-09-01 02:21:47',0,NULL,NULL),(374,3,'ec1814b6-ebae-4e95-9f20-97ebe4789de1','2025-09-01 10:07:52','2025-09-01 02:37:52',0,NULL,NULL),(375,4,'9cde7703-1aaa-4397-8296-692adc3cd91d','2025-09-01 11:11:50','2025-09-01 03:41:50',0,NULL,NULL),(405,4,'8cdf652b-cfd9-4aee-95e3-5e440ca8229e','2025-09-02 17:42:51','2025-09-02 10:12:51',0,NULL,NULL),(437,4,'d2f0dd18-6a29-43c9-be30-41ee084bee5c','2025-09-03 18:09:40','2025-09-03 10:39:40',0,NULL,NULL),(438,4,'8cf1aab8-65ad-4308-a725-6121d292f28c','2025-09-04 09:28:23','2025-09-04 01:58:23',0,NULL,NULL),(439,4,'55d2f22d-70cb-4015-bfbd-34325a5f38e7','2025-09-04 09:29:08','2025-09-04 01:59:08',0,NULL,NULL),(440,4,'ee9ca5aa-16ff-4899-abfa-6bcd30efae61','2025-09-04 09:32:51','2025-09-04 02:02:51',0,NULL,NULL),(441,4,'36e4303d-5438-4077-b247-daa25a6adf22','2025-09-04 09:38:23','2025-09-04 02:08:23',0,NULL,NULL),(442,4,'62792402-6150-4d7f-a6e5-0796f2d74c92','2025-09-04 09:39:30','2025-09-04 02:09:30',0,NULL,NULL),(443,4,'18931f85-16a1-45ba-aa51-b8945e578883','2025-09-04 09:40:22','2025-09-04 02:10:22',0,NULL,NULL),(444,4,'e1297421-7480-4ebd-ac7e-424d54c98ca9','2025-09-04 09:41:41','2025-09-04 02:11:41',0,NULL,NULL),(445,4,'155b10ee-6894-4933-ae37-7274f99583d5','2025-09-04 09:46:37','2025-09-04 02:16:37',0,NULL,NULL),(446,4,'89db1c1f-7158-4813-895f-800dc4e486fc','2025-09-04 09:48:08','2025-09-04 02:18:08',0,NULL,NULL),(449,4,'98ae9ca6-0722-4dc6-8065-99402504e9cf','2025-09-04 10:36:01','2025-09-04 03:06:01',0,NULL,NULL),(451,4,'29a031d0-c231-48ef-8574-4ec2a62b3217','2025-09-04 10:54:14','2025-09-04 03:24:14',0,NULL,NULL),(452,4,'8c945e42-ca3b-493b-8bbe-3d61ba537478','2025-09-04 11:01:09','2025-09-04 03:31:09',0,NULL,NULL),(466,4,'22513191-8958-4dc2-a075-74e6b629d91e','2025-09-04 14:59:04','2025-09-04 07:29:04',0,NULL,NULL),(468,3,'c5660261-35bd-475e-8666-6ace28425a45','2025-09-04 15:28:16','2025-09-04 07:58:16',0,NULL,NULL),(469,4,'ccba1f2d-3e90-4f52-9b1a-401ad40ce60c','2025-09-04 15:46:05','2025-09-04 08:16:05',0,NULL,NULL),(473,4,'8860402c-33e8-4822-b370-c1cb33dffde5','2025-09-04 17:33:35','2025-09-04 10:03:35',0,NULL,NULL),(474,4,'bb91f383-5132-4f32-b2f6-e2a54552dfe2','2025-09-05 08:59:14','2025-09-05 01:29:14',0,NULL,NULL),(475,3,'3e1b7974-81c1-4782-b1f8-2e7b9b28fff5','2025-09-05 09:01:21','2025-09-05 01:31:21',0,NULL,NULL),(477,4,'0be2d1c1-2e49-4b23-82ec-0618c759ca1a','2025-09-05 09:29:48','2025-09-05 01:59:48',0,NULL,NULL),(485,4,'cdbea12e-e17a-489b-a92b-aa93bfd43bcc','2025-09-05 11:48:00','2025-09-05 04:18:00',0,NULL,NULL),(486,4,'0ad852ba-c5ed-4441-94cd-2b46f2e1c899','2025-09-05 11:48:11','2025-09-05 04:18:11',0,NULL,NULL),(487,4,'60fe51b0-ba0b-4555-b2a9-7cb9812aca30','2025-09-05 11:49:53','2025-09-05 04:19:53',0,NULL,NULL),(500,4,'a97c84e2-33d9-442e-8059-000a8ffe5190','2025-09-05 15:31:57','2025-09-05 08:01:57',0,NULL,NULL),(504,3,'5243f32c-00f9-4b85-bd32-f01563fe1026','2025-09-05 16:36:45','2025-09-05 09:06:45',0,NULL,NULL),(505,3,'9aaf0aa3-1bb7-4498-85ce-9d5aca2479d7','2025-09-05 16:40:30','2025-09-05 09:10:30',0,NULL,NULL),(506,3,'fe85710b-edab-4e4b-8cab-9fa8ce67b960','2025-09-05 16:51:30','2025-09-05 09:21:30',0,NULL,NULL),(507,3,'83830900-3ebc-48b1-a224-837e5f7aba50','2025-09-05 16:58:03','2025-09-05 09:28:03',0,NULL,NULL),(508,3,'55f24f93-3c5f-43fa-84a6-6be9a46317f8','2025-09-05 16:59:47','2025-09-05 09:29:47',0,NULL,NULL),(509,1,'7826cc3f-3a3f-46da-85b2-b526d858b198','2025-09-05 17:06:59','2025-09-05 09:36:59',0,NULL,NULL),(510,1,'a5c04a05-69bc-4b73-901d-54024f492a8d','2025-09-05 17:08:53','2025-09-05 09:38:53',0,NULL,NULL),(511,4,'74ceee2f-11f6-407c-a54e-1664cb664ee7','2025-09-05 17:13:54','2025-09-05 09:43:54',0,NULL,NULL),(512,3,'3afdf688-81a5-4db1-b903-dfebc3d02c5c','2025-09-05 17:15:27','2025-09-05 09:45:27',0,NULL,NULL),(513,1,'4abf7ff3-ab1b-452c-8348-a1fe0d353be4','2025-09-05 17:16:21','2025-09-05 09:46:21',0,NULL,NULL),(514,1,'b184190c-a415-4fc6-a094-951160f7030d','2025-09-05 17:17:42','2025-09-05 09:47:42',0,NULL,NULL),(515,4,'15576b26-1da0-4610-9f0b-fea6fea290b6','2025-09-05 17:33:42','2025-09-05 10:03:42',0,NULL,NULL),(516,3,'01e64d10-6da9-4311-825c-36e58566bd5b','2025-09-05 17:35:56','2025-09-05 10:05:56',0,NULL,NULL),(517,1,'3ee78e36-97a2-4648-a1de-1dd2040a88b4','2025-09-05 17:38:23','2025-09-05 10:08:23',0,NULL,NULL),(518,4,'25e23301-9e0e-4458-ae68-b0b5b1752c67','2025-09-08 08:15:50','2025-09-08 00:45:50',0,NULL,NULL),(519,1,'fe5e2bff-ebb6-4c3c-87c2-9e40311b2557','2025-09-08 08:17:28','2025-09-08 00:47:28',0,NULL,NULL),(544,4,'fb7bdec6-04d7-40cf-b280-1c3d6eea202f','2025-09-08 15:38:41','2025-09-08 08:08:41',0,NULL,NULL),(546,4,'36e038c1-5565-4a6b-bd46-0b3e071898e2','2025-09-08 15:56:51','2025-09-08 08:26:51',0,NULL,NULL),(547,4,'61d02921-4f2c-420d-93ab-88b74c796f75','2025-09-08 16:13:00','2025-09-08 08:43:00',0,NULL,NULL),(550,4,'1e54a122-8c24-447b-823c-2f977af2788f','2025-09-08 16:52:21','2025-09-08 09:22:21',0,NULL,NULL),(551,3,'1252b606-3d12-4e2a-b94e-5c6e08c7643c','2025-09-08 17:04:30','2025-09-08 09:34:30',0,NULL,NULL),(553,4,'be61bc57-5542-4336-8e21-0dde6c5c52fd','2025-09-08 17:24:51','2025-09-08 09:54:51',0,NULL,NULL),(554,4,'e082b019-0009-4790-8193-10f96caccacb','2025-09-08 17:36:03','2025-09-08 10:06:03',0,NULL,NULL),(557,4,'86def4e2-b864-4b07-af5f-ce2aef256fd2','2025-09-09 09:06:28','2025-09-09 01:36:28',0,NULL,NULL),(560,4,'01f8d26a-d075-4de0-8328-266b6fc3d49f','2025-09-09 09:53:22','2025-09-09 02:23:22',0,NULL,NULL),(561,4,'0982b0be-90db-469c-a213-55975720e733','2025-09-09 10:00:56','2025-09-09 02:30:56',0,NULL,NULL),(563,4,'d757a199-d827-4e43-b2cc-3e12a3f37b1e','2025-09-09 11:07:29','2025-09-09 03:37:29',0,NULL,NULL),(564,4,'a091d455-0171-4193-9544-acaf9164d14e','2025-09-09 11:21:51','2025-09-09 03:51:51',0,NULL,NULL),(568,4,'4b25d99e-245d-4c5d-b260-d3467ebe4f60','2025-09-09 12:18:49','2025-09-09 04:48:49',0,NULL,NULL),(573,4,'32226ca6-cc37-402e-959c-e040fe72a90f','2025-09-09 13:41:48','2025-09-09 06:11:48',0,NULL,NULL),(574,4,'5e318f64-6e9f-4408-a883-3b4b2c699b06','2025-09-09 13:46:03','2025-09-09 06:16:03',0,NULL,NULL),(588,4,'378c2865-fd15-427f-851f-2adc0f64331e','2025-09-09 17:43:29','2025-09-09 10:13:29',0,NULL,NULL),(616,4,'2614ed87-36f5-4fa2-914d-aa75ae778559','2025-09-10 17:17:30','2025-09-10 09:47:30',0,NULL,NULL),(636,3,'49a259e4-56ae-437e-8046-7f90baf994ca','2025-09-11 14:44:24','2025-09-11 07:14:24',0,NULL,NULL),(642,3,'848dd825-dfbf-4307-8cec-1ad2448b2d5b','2025-09-12 11:04:07','2025-09-12 03:34:07',0,NULL,NULL),(644,4,'ba130ec2-3c8b-45d1-ba6a-c58606048359','2025-09-12 11:31:12','2025-09-12 04:01:12',0,NULL,NULL),(645,4,'85879c24-7bb0-4eb3-b5fa-1ce5ec73df75','2025-09-12 11:39:29','2025-09-12 04:09:29',0,NULL,NULL),(646,4,'f5694d82-5f2c-43c5-bf54-c120222614fb','2025-09-12 11:41:31','2025-09-12 04:11:31',0,NULL,NULL),(651,4,'a2a81046-960f-4ec5-bb0b-254812165dd5','2025-09-12 12:58:22','2025-09-12 05:28:22',0,NULL,NULL),(657,4,'abbf2e1f-c3bf-4368-ab53-b43514b59466','2025-09-12 14:44:55','2025-09-12 07:14:55',0,NULL,NULL),(660,4,'4021718f-3d04-4675-988e-9165ef70b65b','2025-09-12 15:48:33','2025-09-12 08:18:33',0,NULL,NULL),(661,4,'177f9517-038b-49ee-9753-32feb05fa8a5','2025-09-15 08:55:16','2025-09-15 01:25:16',0,NULL,NULL),(663,3,'23d71062-a692-4fd4-ae22-1d1fa6fda817','2025-09-15 09:08:21','2025-09-15 01:38:21',0,NULL,NULL),(665,4,'f211580b-eaeb-474d-bad8-dabeb04985eb','2025-09-15 09:25:59','2025-09-15 01:55:59',0,NULL,NULL),(666,3,'42dfdfe1-4cb7-47b9-8a5d-fe6ebb028266','2025-09-15 09:27:58','2025-09-15 01:57:58',0,NULL,NULL),(667,3,'eca57df3-a586-47eb-8320-8333e94f9188','2025-09-15 10:05:54','2025-09-15 02:35:54',0,NULL,NULL),(668,3,'e63bb090-51cc-4ed8-9d13-50cb3a64f455','2025-09-15 10:15:05','2025-09-15 02:45:05',0,NULL,NULL),(669,4,'a717b8e1-fea0-49a6-b7a3-a7f59a0048bf','2025-09-15 10:20:53','2025-09-15 02:50:53',0,NULL,NULL),(671,3,'464f7369-e2b0-4058-a521-882cebf83d69','2025-09-15 10:32:02','2025-09-15 03:02:02',0,NULL,NULL),(672,4,'356bbb3c-508e-40cd-b8c1-f60aa87b7104','2025-09-15 10:39:45','2025-09-15 03:09:45',0,NULL,NULL),(692,3,'ccca7b5b-fde7-420f-944e-130ef0471ff5','2025-09-15 14:41:33','2025-09-15 07:11:33',0,NULL,NULL),(703,4,'4d781d15-6764-4eeb-ab4c-df4d9190832f','2025-09-15 17:58:32','2025-09-15 10:28:32',0,NULL,NULL),(712,3,'4e3d3f72-c8ae-406d-903c-bdd894100329','2025-09-16 09:49:59','2025-09-16 02:19:59',0,NULL,NULL),(713,4,'330d6b66-c6a1-449f-a1bc-5da3a2421fa0','2025-09-16 09:50:37','2025-09-16 02:20:37',0,NULL,NULL),(716,3,'69d925c3-586b-430a-8796-a1dfb78207d8','2025-09-16 10:06:59','2025-09-16 02:36:59',0,NULL,NULL),(717,6,'8744ef5a-ccdd-4221-8b7f-fcc5b496d4e9','2025-09-16 10:10:16','2025-09-16 02:40:16',0,NULL,NULL),(718,1,'e4a8b676-f2cd-47cb-a766-d7289cef64c4','2025-09-16 10:10:25','2025-09-16 02:40:25',0,NULL,NULL),(720,3,'d4db0a67-1f05-46fd-a387-7824ad7ec824','2025-09-16 10:17:59','2025-09-16 02:47:59',0,NULL,NULL),(750,4,'203d1ad3-bac1-4fc1-a632-7cc580239811','2025-09-16 15:06:46','2025-09-16 07:36:46',0,NULL,NULL),(751,4,'c46d6f41-09a6-429c-88d7-89b832ddefa3','2025-09-16 15:23:22','2025-09-16 07:53:22',0,NULL,NULL),(752,3,'c3390d40-1ecf-44e5-83c7-af7ab71bf5ff','2025-09-16 16:27:15','2025-09-16 08:57:15',0,NULL,NULL),(754,3,'4c648c94-cf57-422d-8cf6-b53f9a640f53','2025-09-16 16:53:31','2025-09-16 09:23:31',0,NULL,NULL),(757,4,'e8cc38b5-a8d4-461c-b01a-247800e23222','2025-09-16 17:22:14','2025-09-16 09:52:14',0,NULL,NULL),(758,3,'c204c2eb-29b1-4e74-ba59-10fe69e4147f','2025-09-16 17:29:46','2025-09-16 09:59:46',0,NULL,NULL),(760,4,'0aacc83b-0065-4145-a3c6-1471330ec2cf','2025-09-17 14:08:18','2025-09-17 06:38:18',0,NULL,NULL),(767,4,'2e983033-1a71-489a-80d7-daf8c4cdaba4','2025-09-17 16:03:20','2025-09-17 08:33:20',0,NULL,NULL),(768,3,'fead80c8-8c9d-414d-b139-ca8ddc74790d','2025-09-18 12:08:56','2025-09-18 04:38:56',0,NULL,NULL),(769,4,'9ceab4a7-7aab-4c52-8f08-ebd1b84d17d0','2025-09-18 12:11:48','2025-09-18 04:41:48',0,NULL,NULL),(771,4,'885d9e52-916b-47b0-8d98-f17e4e7474f1','2025-09-18 12:47:06','2025-09-18 05:17:06',0,NULL,NULL),(780,4,'57eede16-f3e6-4a9c-a977-163e7170ae46','2025-09-18 17:22:15','2025-09-18 09:52:15',0,NULL,NULL),(807,4,'d8141a2a-89fe-4cd9-8543-15efd0f3fe89','2025-09-19 17:11:47','2025-09-19 09:41:47',0,NULL,NULL),(816,4,'07e002f5-078a-4409-9edd-ddf2c8fd9ef5','2025-09-22 12:00:36','2025-09-22 04:30:36',0,NULL,NULL),(834,4,'41b71b28-ac77-4f2a-997a-57d4a9e9fdf6','2025-09-22 17:21:10','2025-09-22 09:51:10',0,NULL,NULL),(836,4,'011ff789-5b7e-4a77-bd51-9811bce154a9','2025-09-23 10:05:17','2025-09-23 02:35:17',0,NULL,NULL),(861,4,'1152a8cb-5242-43aa-8601-9f51d57d1ff7','2025-09-23 17:24:07','2025-09-23 09:54:07',0,NULL,NULL),(890,4,'3327a69f-a4b4-47c5-8b76-91d699c1b6d4','2025-09-24 17:55:10','2025-09-24 10:25:10',0,NULL,NULL);
/*!40000 ALTER TABLE `refresh_token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role`
--

DROP TABLE IF EXISTS `role`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role` (
  `role_id` int NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role`
--

LOCK TABLES `role` WRITE;
/*!40000 ALTER TABLE `role` DISABLE KEYS */;
INSERT INTO `role` VALUES (1,'HR','HR department','2025-07-23 06:11:50','2025-07-23 06:11:50'),(2,'IT','IT department','2025-07-23 06:11:50','2025-07-23 06:11:50'),(3,'Member','All Staff','2025-07-23 06:11:50','2025-07-23 06:11:50'),(4,'Manager','Manager','2025-07-23 06:11:50','2025-07-23 06:11:50'),(5,'Finance','Finance Department','2025-07-23 06:11:50','2025-07-23 06:11:50');
/*!40000 ALTER TABLE `role` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permission`
--

DROP TABLE IF EXISTS `role_permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role_permission` (
  `role_id` int NOT NULL,
  `permission_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`role_id`,`permission_id`),
  KEY `permission_id` (`permission_id`),
  CONSTRAINT `role_permission_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `role` (`role_id`),
  CONSTRAINT `role_permission_ibfk_2` FOREIGN KEY (`permission_id`) REFERENCES `permission` (`permission_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permission`
--

LOCK TABLES `role_permission` WRITE;
/*!40000 ALTER TABLE `role_permission` DISABLE KEYS */;
/*!40000 ALTER TABLE `role_permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_component`
--

DROP TABLE IF EXISTS `salary_component`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_component` (
  `component_id` int NOT NULL AUTO_INCREMENT,
  `component_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `component_type` enum('Earning','Deduction') COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `is_system_defined` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`component_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_component`
--

LOCK TABLES `salary_component` WRITE;
/*!40000 ALTER TABLE `salary_component` DISABLE KEYS */;
/*!40000 ALTER TABLE `salary_component` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_structure`
--

DROP TABLE IF EXISTS `salary_structure`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_structure` (
  `structure_id` int NOT NULL AUTO_INCREMENT,
  `structure_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`structure_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_structure`
--

LOCK TABLES `salary_structure` WRITE;
/*!40000 ALTER TABLE `salary_structure` DISABLE KEYS */;
/*!40000 ALTER TABLE `salary_structure` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_structure_detail`
--

DROP TABLE IF EXISTS `salary_structure_detail`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_structure_detail` (
  `detail_id` int NOT NULL AUTO_INCREMENT,
  `structure_id` int DEFAULT NULL,
  `component_id` int DEFAULT NULL,
  `calculation_type` enum('Fixed','Percentage','Formula') COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` decimal(12,2) NOT NULL,
  `is_taxable` tinyint(1) DEFAULT '1',
  `is_deduction` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`detail_id`),
  KEY `structure_id` (`structure_id`),
  KEY `component_id` (`component_id`),
  CONSTRAINT `salary_structure_detail_ibfk_1` FOREIGN KEY (`structure_id`) REFERENCES `salary_structure` (`structure_id`),
  CONSTRAINT `salary_structure_detail_ibfk_2` FOREIGN KEY (`component_id`) REFERENCES `salary_component` (`component_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_structure_detail`
--

LOCK TABLES `salary_structure_detail` WRITE;
/*!40000 ALTER TABLE `salary_structure_detail` DISABLE KEYS */;
/*!40000 ALTER TABLE `salary_structure_detail` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `employee_id` int DEFAULT NULL,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role_id` int NOT NULL,
  `last_login` datetime DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `reset_token` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reset_token_expires` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `employee_id` (`employee_id`),
  KEY `users_roles_FK` (`role_id`),
  CONSTRAINT `users_employees_FK` FOREIGN KEY (`employee_id`) REFERENCES `employee` (`employee_id`),
  CONSTRAINT `users_roles_FK` FOREIGN KEY (`role_id`) REFERENCES `role` (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,4,'khanxay','$2b$10$sqzlJRUZNHm3cB1/L2mt4OP5shxPFS2QbOnJX2..ER1AAQ7bIcZZy','khanxay.y@ssbmicrofinance.com',4,NULL,1,NULL,NULL,'2025-07-23 06:28:10','2025-09-05 09:38:40'),(3,3,'khanxay1','$2b$10$aL/ZhIk3RZSz8NPIHrJJBOHh0QFQ6v6Booqr1h4Vd0cVn6laAFVPe','seaigang@hotmail.com',3,NULL,1,NULL,NULL,'2025-07-23 06:39:31','2025-09-05 09:44:49'),(4,5,'tar','$2b$10$iJ1gP0iXZpP0dpl1YI9yUub4AusJfu0vIU5U/KxgPeW83WHwr5JOe','peaitc@gmail.com',1,NULL,1,NULL,NULL,'2025-08-14 08:15:15','2025-08-14 08:15:15'),(5,8,'saiyavong','$2b$10$13q./90r.MBEccVvUg1B5eo0rHgFfkk7qiJVIl/TUFBnwzh.Q6.ri','saiyavong.s@ssbmicrofinance.com',4,NULL,1,NULL,NULL,'2025-08-27 04:33:49','2025-08-27 04:43:05'),(6,9,'vatthana','$2b$10$qJQAE1IPrFMoui64civOjeS3slbNX5SFuKWnSAy3LYdbOOfQVRS5W','it@ssbmicrofinance.com',3,NULL,1,NULL,NULL,'2025-09-12 05:23:50','2025-09-12 05:23:50');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `work_schedule`
--

DROP TABLE IF EXISTS `work_schedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `work_schedule` (
  `schedule_id` int NOT NULL AUTO_INCREMENT,
  `schedule_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `is_flexible` tinyint(1) DEFAULT '0',
  `has_break` tinyint(1) DEFAULT '1',
  `break_duration_minutes` int DEFAULT '60',
  `working_days` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '1,2,3,4,5',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`schedule_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `work_schedule`
--

LOCK TABLES `work_schedule` WRITE;
/*!40000 ALTER TABLE `work_schedule` DISABLE KEYS */;
/*!40000 ALTER TABLE `work_schedule` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-26  8:22:42
