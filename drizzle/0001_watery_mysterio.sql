CREATE TABLE `inquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyName` varchar(255) NOT NULL,
	`contactName` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(50),
	`country` varchar(100),
	`productCategory` varchar(255),
	`message` text NOT NULL,
	`status` enum('new','contacted','quoted','closed') NOT NULL DEFAULT 'new',
	`source` varchar(50) NOT NULL DEFAULT 'website',
	`isRead` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inquiries_id` PRIMARY KEY(`id`)
);
