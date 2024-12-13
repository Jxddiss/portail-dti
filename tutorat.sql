-- phpMyAdmin SQL Dump
-- version 4.5.4.1
-- http://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: Dec 13, 2024 at 02:31 AM
-- Server version: 8.3.0
-- PHP Version: 7.2.7

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `tutorat`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Subject` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Datetime` datetime(6) NOT NULL,
  `Duration` int NOT NULL,
  `Status` int NOT NULL,
  `TutorId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `TutoredId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`Id`, `Subject`, `Description`, `Datetime`, `Duration`, `Status`, `TutorId`, `TutoredId`) VALUES
('0b411b46-1965-4be6-bd10-b0a82c8ffdec', 'Bedsoin d\'aide en informatique web 3', NULL, '2024-12-12 19:27:57.001000', 60, 1, '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', 'ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4');

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Datetime` datetime(6) DEFAULT NULL,
  `Edited` tinyint(1) NOT NULL,
  `AppointmentId` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `UserId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`Id`, `Content`, `Datetime`, `Edited`, `AppointmentId`, `UserId`) VALUES
('48ca8ed9-a8eb-42d8-8394-2352d6a5e2e2', 'D\'accord', '2024-12-12 23:19:34.430978', 0, '0b411b46-1965-4be6-bd10-b0a82c8ffdec', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251'),
('7631bbe5-5e63-40bc-947d-6ed1270ade63', 'Je serai en retard', '2024-12-12 19:26:50.788218', 0, '0b411b46-1965-4be6-bd10-b0a82c8ffdec', 'ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4');

-- --------------------------------------------------------

--
-- Table structure for table `files`
--

CREATE TABLE `files` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Name` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Src` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Date` datetime(6) NOT NULL,
  `AppointmentId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `files`
--

INSERT INTO `files` (`Id`, `Name`, `Src`, `Date`, `AppointmentId`) VALUES
('4ad5d30f-1c5a-4449-8615-3c0e66206055', 'zoro.jpg', 'https://artsync-minio.5lbdho.easypanel.host/tutorat/20699acd-490a-416a-9e8c-02f1f9fbf13a?638696284366203636', '2024-12-12 19:27:16.620527', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('8938d67c-e1fa-4f82-af0a-109760929378', 'zoro-pfp.jpg', 'https://artsync-minio.5lbdho.easypanel.host/tutorat/cbcc43d3-89a2-44d5-8670-35e9991905bc?638696284369758148', '2024-12-12 19:27:16.975825', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('8bf4a7ca-ec61-4be4-80eb-e6d5fafdbc1a', 'zoro-pfp.gif', 'https://artsync-minio.5lbdho.easypanel.host/tutorat/77d66051-1f20-4227-8b08-f04ddf0cd114?638696284368458063', '2024-12-12 19:27:16.845832', '0b411b46-1965-4be6-bd10-b0a82c8ffdec');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `SenderId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Datetime` datetime(6) NOT NULL,
  `Type` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `AppointmentId` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`Id`, `Content`, `SenderId`, `Datetime`, `Type`, `AppointmentId`) VALUES
('1ed1bf19-f430-4708-9a93-7655dba70de9', 'Yoo', 'ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4', '2024-12-12 23:19:50.779835', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('37ed81e6-d4cc-43ae-9f74-0ed394a5c750', 'Bonjour', 'ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4', '2024-12-12 19:29:11.579018', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('5a49d0c8-2c07-4414-ab8b-7614850dd62c', 'Yooo', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '2024-12-12 23:20:12.198577', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('7dc6aa61-29d0-4aed-9317-c07035f05121', 'Salut', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '2024-12-12 19:29:05.793317', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('a381eb94-5533-4ca0-9667-b7d6af2c5dfd', 'Bonjour', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '2024-12-12 19:30:54.646271', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('bd477135-4c40-4fdf-b25f-dd3f64214fcd', 'Allo', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '2024-12-12 20:05:33.984964', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec'),
('cb0c341b-18a1-4574-9702-67e4e02383f3', 'ss', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '2024-12-12 23:18:31.730145', 'text', '0b411b46-1965-4be6-bd10-b0a82c8ffdec');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`Id`) VALUES
('3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29'),
('5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec'),
('5c4afbdc-147a-4d48-87f3-2bf5b0dc9829'),
('8f3e59c1-6672-42e6-a9fd-2c9ef3f58251'),
('9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4'),
('ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb'),
('ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4'),
('af9c47db-267c-4efb-b7fc-5ebfb6a6eac5'),
('b913ccf7-3d94-4f94-b3b2-8e928f5c66df'),
('b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc'),
('c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29'),
('c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3'),
('d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4'),
('d3f1c36e-0b75-4f54-901e-cf239ba877e7'),
('da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8'),
('e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9'),
('ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef'),
('ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7'),
('fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_Appointments_TutoredId` (`TutoredId`),
  ADD KEY `IX_Appointments_TutorId` (`TutorId`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_Comments_UserId` (`UserId`);

--
-- Indexes for table `files`
--
ALTER TABLE `files`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_Files_AppointmentId` (`AppointmentId`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_Messages_SenderId` (`SenderId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `IX_Users_Id` (`Id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `FK_Appointments_Users_TutoredId` FOREIGN KEY (`TutoredId`) REFERENCES `users` (`Id`) ON DELETE RESTRICT,
  ADD CONSTRAINT `FK_Appointments_Users_TutorId` FOREIGN KEY (`TutorId`) REFERENCES `users` (`Id`) ON DELETE RESTRICT;

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `FK_Comments_Users_UserId` FOREIGN KEY (`UserId`) REFERENCES `users` (`Id`);

--
-- Constraints for table `files`
--
ALTER TABLE `files`
  ADD CONSTRAINT `FK_Files_Appointments_AppointmentId` FOREIGN KEY (`AppointmentId`) REFERENCES `appointments` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `FK_Messages_Users_SenderId` FOREIGN KEY (`SenderId`) REFERENCES `users` (`Id`) ON DELETE CASCADE;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
