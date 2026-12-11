CREATE TABLE `confession_responses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`choice` enum('yes','maybe','no') NOT NULL,
	`senderName` varchar(120),
	`message` text,
	`wantsReply` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `confession_responses_id` PRIMARY KEY(`id`)
);
