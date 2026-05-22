CREATE TABLE `applicationTimeline` (
	`id` int AUTO_INCREMENT NOT NULL,
	`universityId` int NOT NULL,
	`universityName` varchar(200) NOT NULL,
	`type` enum('国立','公立','私立') NOT NULL,
	`region` enum('北海道','东北','关东','中部','关西','中国','四国','九州') NOT NULL,
	`tier` enum('顶尖','高等级','中位校','保底校') NOT NULL,
	`applicationStartOnline` varchar(20),
	`applicationEndOnline` varchar(20),
	`applicationStartDoc` varchar(20),
	`applicationEndDoc` varchar(20),
	`faculty` varchar(200),
	`dept` varchar(200),
	`examDate` varchar(20),
	`interviewDate` varchar(20),
	`resultDate` varchar(20),
	`recruitmentUrl` text,
	`recruitmentYear` varchar(20),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `applicationTimeline_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `checklistProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`itemKey` varchar(100) NOT NULL,
	`checked` int NOT NULL DEFAULT 0,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `checklistProgress_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_checklist_item` UNIQUE(`wechat`,`university`,`faculty`,`itemKey`)
);
--> statement-breakpoint
CREATE TABLE `departments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`universityId` int NOT NULL,
	`universityName` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`dept` varchar(200) NOT NULL,
	`batch` varchar(100),
	`examType` varchar(100),
	`ejuJapanese` varchar(50),
	`ejuMath` varchar(50),
	`ejuSocial` varchar(50),
	`ejuSessions` varchar(100),
	`englishReq` varchar(100),
	`motivationLetter` varchar(100),
	`scoreMin` int,
	`scoreMid` int,
	`jpMin` int,
	`jpMid` int,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `departments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `interviewCoachingOrders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`name` varchar(100) NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`interviewDate` varchar(20) NOT NULL,
	`coachingDate` varchar(20) NOT NULL,
	`serviceType` varchar(50) NOT NULL,
	`scriptContent` text,
	`notes` text,
	`interviewMode` enum('online','offline') NOT NULL DEFAULT 'online',
	`availableTimes` text,
	`larkMeetingUrl` text,
	`isPaid` int NOT NULL DEFAULT 0,
	`status` enum('pending','reviewing','done') NOT NULL DEFAULT 'pending',
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `interviewCoachingOrders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `studentSchools` (
	`id` int AUTO_INCREMENT NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`name` varchar(100) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`notes` text,
	`reminderEnabled` int NOT NULL DEFAULT 0,
	`reminderTaskUid` varchar(65),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `studentSchools_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `universities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`type` enum('国立','公立','私立') NOT NULL,
	`region` enum('北海道','东北','关东','中部','关西','中国','四国','九州') NOT NULL,
	`tier` enum('顶尖','高等级','中位校','保底校') NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `universities_id` PRIMARY KEY(`id`),
	CONSTRAINT `universities_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `writingServiceOrders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`name` varchar(100) NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`serviceType` enum('normal','urgent') NOT NULL DEFAULT 'normal',
	`deadline` varchar(20) NOT NULL,
	`essayContent` text NOT NULL,
	`notes` text,
	`isPaid` int NOT NULL DEFAULT 0,
	`paymentScreenshotUrl` text,
	`paymentStatus` enum('unpaid','pending_review','approved','rejected') NOT NULL DEFAULT 'unpaid',
	`deliveryStatus` enum('pending_payment','pending_review','approved','in_progress','delivered') NOT NULL DEFAULT 'in_progress',
	`status` enum('pending','reviewing','done') NOT NULL DEFAULT 'pending',
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `writingServiceOrders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `idx_timeline_university` ON `applicationTimeline` (`universityId`);--> statement-breakpoint
CREATE INDEX `idx_timeline_univName` ON `applicationTimeline` (`universityName`);--> statement-breakpoint
CREATE INDEX `idx_timeline_deadline` ON `applicationTimeline` (`applicationEndOnline`);--> statement-breakpoint
CREATE INDEX `idx_department_university` ON `departments` (`universityId`);--> statement-breakpoint
CREATE INDEX `idx_department_univName` ON `departments` (`universityName`);--> statement-breakpoint
CREATE INDEX `idx_department_faculty` ON `departments` (`faculty`);--> statement-breakpoint
CREATE INDEX `idx_interview_user` ON `interviewCoachingOrders` (`userId`);--> statement-breakpoint
CREATE INDEX `idx_interview_wechat` ON `interviewCoachingOrders` (`wechat`);--> statement-breakpoint
CREATE INDEX `idx_interview_university` ON `interviewCoachingOrders` (`university`);--> statement-breakpoint
CREATE INDEX `idx_interview_status` ON `interviewCoachingOrders` (`status`);--> statement-breakpoint
CREATE INDEX `idx_student_wechat` ON `studentSchools` (`wechat`);--> statement-breakpoint
CREATE INDEX `idx_student_university` ON `studentSchools` (`university`);--> statement-breakpoint
CREATE INDEX `idx_university_type` ON `universities` (`type`);--> statement-breakpoint
CREATE INDEX `idx_university_region` ON `universities` (`region`);--> statement-breakpoint
CREATE INDEX `idx_university_tier` ON `universities` (`tier`);--> statement-breakpoint
CREATE INDEX `idx_writing_user` ON `writingServiceOrders` (`userId`);--> statement-breakpoint
CREATE INDEX `idx_writing_wechat` ON `writingServiceOrders` (`wechat`);--> statement-breakpoint
CREATE INDEX `idx_writing_university` ON `writingServiceOrders` (`university`);--> statement-breakpoint
CREATE INDEX `idx_writing_status` ON `writingServiceOrders` (`status`);