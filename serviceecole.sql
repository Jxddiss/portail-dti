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
-- Database: `serviceecole`
--

-- --------------------------------------------------------

--
-- Table structure for table `classes`
--

CREATE TABLE `classes` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CoursId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ProfesseurId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Groupe` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Session` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `StudentIds` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `RemiseIds` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `classes`
--

INSERT INTO `classes` (`Id`, `CoursId`, `ProfesseurId`, `Groupe`, `Session`, `StudentIds`, `RemiseIds`) VALUES
('0c482c3d-daae-474c-85ec-f13b7276a50f', '1ff46612-8328-4364-a203-bed9507d44ed', '5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', '7', 'Hiver 2025', '["8f3e59c1-6672-42e6-a9fd-2c9ef3f58251","3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29"]', '[]'),
('1c566474-e820-44ea-8e23-d663d162159d', '577c8933-5b79-423f-96bf-be11824dc920', '5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', '6', 'Automne 2024', '["8f3e59c1-6672-42e6-a9fd-2c9ef3f58251","044b76ac-114f-40c2-bc10-4e1dc82a1b5b","291d14ae-d580-4a70-b525-788b05ee590c","f90a0ce6-c88e-4246-a4ed-62002b8ccc2c"]', '[]'),
('3816047c-58f3-4163-899d-ab9034c04e61', 'f0810a92-a487-4f3d-8b6d-ab53e0e089dd', '9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4', '5', 'Hiver 2025', '["8f3e59c1-6672-42e6-a9fd-2c9ef3f58251","5c4afbdc-147a-4d48-87f3-2bf5b0dc9829","044b76ac-114f-40c2-bc10-4e1dc82a1b5b","291d14ae-d580-4a70-b525-788b05ee590c","f90a0ce6-c88e-4246-a4ed-62002b8ccc2c"]', '[]'),
('434ac635-cf6b-49e6-8954-cc569175c907', 'dd683eef-47c9-4354-9f72-8a5660d70339', 'da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8', '1', 'Hiver 2024', '[]', '[]'),
('5c184283-1386-4d6d-91be-8b5be0870cd7', 'e2b36479-2c15-45da-a431-d88aaf888856', 'ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7', '2', 'Automne 2024', '[]', '[]'),
('7bafb548-93de-48d6-a838-dfb31284fbbc', 'fd3d72dd-02a4-43f5-9ec2-cc1d589cbbe1', 'c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3', '4', 'Automne 2024', '[]', '[]'),
('8168d47d-5416-40a8-bedb-1f4185fe82ba', '5cda3073-4260-4a1f-a93d-0ef18ba4b84c', '5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', '9', 'Hiver 2025', '[]', '[]'),
('9d51ecb7-95b6-4054-981a-a0234353b1c4', 'd94a3ed2-aed9-4fc1-868e-453cfe0892a8', '5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', '8', 'Hiver 2025', '[]', '[]'),
('e7ae1043-75ac-4485-90ce-73deb913cefa', 'aec16f33-7ff0-479a-9de0-561f86649930', 'af9c47db-267c-4efb-b7fc-5ebfb6a6eac5', '3', 'Hiver 2025', '[]', '[]');

-- --------------------------------------------------------

--
-- Table structure for table `cours`
--

CREATE TABLE `cours` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Title` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `CourseCode` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `cours`
--

INSERT INTO `cours` (`Id`, `Title`, `CourseCode`) VALUES
('1ff46612-8328-4364-a203-bed9507d44ed', 'Objets connectés', '420-G74-RO'),
('577c8933-5b79-423f-96bf-be11824dc920', 'Applications Web 3', '420-G63-RO'),
('5cda3073-4260-4a1f-a93d-0ef18ba4b84c', 'Psychologie et communication professionnelle', '350-143-RO'),
('aec16f33-7ff0-479a-9de0-561f86649930', 'Services d\'échange de données', '420-G66-RO'),
('d94a3ed2-aed9-4fc1-868e-453cfe0892a8', 'Soutien informatique logiciel', '420-G34-RO'),
('dd683eef-47c9-4354-9f72-8a5660d70339', 'Applications natives 3', '420-G55-RO'),
('e2b36479-2c15-45da-a431-d88aaf888856', 'Applications de jeux ou simulations', '420-G56-RO'),
('f0810a92-a487-4f3d-8b6d-ab53e0e089dd', 'Sécurité informatique pour logiciels', '420-G54-RO'),
('fd3d72dd-02a4-43f5-9ec2-cc1d589cbbe1', 'Évaluation de composants logiciels et matériels', '420-G43-RO ');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `AuthServerId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`Id`, `AuthServerId`) VALUES
('3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29', '3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29'),
('5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', '5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec'),
('5c4afbdc-147a-4d48-87f3-2bf5b0dc9829', '5c4afbdc-147a-4d48-87f3-2bf5b0dc9829'),
('8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '8f3e59c1-6672-42e6-a9fd-2c9ef3f58251'),
('9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4', '9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4'),
('ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb', 'ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb'),
('ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4', 'ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4'),
('af9c47db-267c-4efb-b7fc-5ebfb6a6eac5', 'af9c47db-267c-4efb-b7fc-5ebfb6a6eac5'),
('b913ccf7-3d94-4f94-b3b2-8e928f5c66df', 'b913ccf7-3d94-4f94-b3b2-8e928f5c66df'),
('b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc', 'b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc'),
('c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29', 'c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29'),
('c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3', 'c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3'),
('d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4', 'd20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4'),
('d3f1c36e-0b75-4f54-901e-cf239ba877e7', 'd3f1c36e-0b75-4f54-901e-cf239ba877e7'),
('da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8', 'da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8'),
('e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9', 'e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9'),
('ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef', 'ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef'),
('ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7', 'ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7'),
('fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc', 'fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `classes`
--
ALTER TABLE `classes`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_Classes_CoursId` (`CoursId`),
  ADD KEY `IX_Classes_ProfesseurId` (`ProfesseurId`);

--
-- Indexes for table `cours`
--
ALTER TABLE `cours`
  ADD PRIMARY KEY (`Id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `IX_Users_AuthServerId` (`AuthServerId`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `classes`
--
ALTER TABLE `classes`
  ADD CONSTRAINT `FK_Classes_Cours_CoursId` FOREIGN KEY (`CoursId`) REFERENCES `cours` (`Id`) ON DELETE CASCADE,
  ADD CONSTRAINT `FK_Classes_Users_ProfesseurId` FOREIGN KEY (`ProfesseurId`) REFERENCES `users` (`Id`) ON DELETE CASCADE;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
