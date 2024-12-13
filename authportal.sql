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
-- Database: `authportal`
--

-- --------------------------------------------------------

--
-- Table structure for table `aspnetroleclaims`
--

CREATE TABLE `aspnetroleclaims` (
  `Id` int NOT NULL,
  `RoleId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ClaimType` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `ClaimValue` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `aspnetroles`
--

CREATE TABLE `aspnetroles` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Name` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NormalizedName` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ConcurrencyStamp` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `aspnetroles`
--

INSERT INTO `aspnetroles` (`Id`, `Name`, `NormalizedName`, `ConcurrencyStamp`) VALUES
('237cab65-9373-4eb7-a58e-e1e6c8b0ddd6', 'Enseignant', 'ENSEIGNANT', NULL),
('423fa422-9bb0-4089-aebd-7d8e93d09937', 'Admin', 'ADMIN', NULL),
('59faa7c5-4b32-4f95-aa07-749f3a4fb8be', 'Etudiant', 'ETUDIANT', NULL),
('6c733f45-06d7-4566-86d7-1d1a9f281857', 'ResponsableTuteur', 'RESPONSABLETUTEUR', NULL),
('830069c5-427e-4fe4-9b94-8cc983620442', 'Tuteur', 'TUTEUR', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `aspnetuserclaims`
--

CREATE TABLE `aspnetuserclaims` (
  `Id` int NOT NULL,
  `UserId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ClaimType` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `ClaimValue` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `aspnetuserlogins`
--

CREATE TABLE `aspnetuserlogins` (
  `LoginProvider` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ProviderKey` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ProviderDisplayName` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `UserId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `aspnetuserroles`
--

CREATE TABLE `aspnetuserroles` (
  `UserId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `RoleId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `aspnetuserroles`
--

INSERT INTO `aspnetuserroles` (`UserId`, `RoleId`) VALUES
('5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', '237cab65-9373-4eb7-a58e-e1e6c8b0ddd6'),
('9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4', '237cab65-9373-4eb7-a58e-e1e6c8b0ddd6'),
('af9c47db-267c-4efb-b7fc-5ebfb6a6eac5', '237cab65-9373-4eb7-a58e-e1e6c8b0ddd6'),
('c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3', '237cab65-9373-4eb7-a58e-e1e6c8b0ddd6'),
('da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8', '237cab65-9373-4eb7-a58e-e1e6c8b0ddd6'),
('ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7', '237cab65-9373-4eb7-a58e-e1e6c8b0ddd6'),
('d3f1c36e-0b75-4f54-901e-cf239ba877e7', '423fa422-9bb0-4089-aebd-7d8e93d09937'),
('044b76ac-114f-40c2-bc10-4e1dc82a1b5b', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('20edfe38-6322-45f7-9b3c-2c8ee85df218', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('251e229a-094c-43f2-a54d-fdbc78c776a0', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('291d14ae-d580-4a70-b525-788b05ee590c', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('40274cf9-4273-436f-9af6-022b77aa4c08', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('40dbede2-b7d4-4970-bc46-5635bbcffaa7', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('5991bbd9-610a-49e2-880c-58677c3a1d9a', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('5c4afbdc-147a-4d48-87f3-2bf5b0dc9829', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('605dee3b-0237-4ba8-8f86-3711bac6e309', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('65a48b56-e74f-4403-bcb2-bf59f5ff7727', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('80314f08-e4c4-4eb0-9fc6-8209592dc5cb', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('931ea74e-d9ee-4aca-83fb-af9e0d4481ab', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('ae7c55d9-59bc-4fc6-93ee-5251606b8585', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('b913ccf7-3d94-4f94-b3b2-8e928f5c66df', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('bc85986a-4801-413e-923d-df55c972baf3', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('f90a0ce6-c88e-4246-a4ed-62002b8ccc2c', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc', '59faa7c5-4b32-4f95-aa07-749f3a4fb8be'),
('da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8', '6c733f45-06d7-4566-86d7-1d1a9f281857'),
('5c4afbdc-147a-4d48-87f3-2bf5b0dc9829', '830069c5-427e-4fe4-9b94-8cc983620442'),
('8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '830069c5-427e-4fe4-9b94-8cc983620442'),
('ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb', '830069c5-427e-4fe4-9b94-8cc983620442'),
('c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29', '830069c5-427e-4fe4-9b94-8cc983620442'),
('d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4', '830069c5-427e-4fe4-9b94-8cc983620442'),
('ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef', '830069c5-427e-4fe4-9b94-8cc983620442'),
('fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc', '830069c5-427e-4fe4-9b94-8cc983620442');

-- --------------------------------------------------------

--
-- Table structure for table `aspnetusers`
--

CREATE TABLE `aspnetusers` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Avatar` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Prénom` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Nom` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `UserName` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NormalizedUserName` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Email` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NormalizedEmail` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `EmailConfirmed` tinyint(1) NOT NULL,
  `PasswordHash` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `SecurityStamp` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `ConcurrencyStamp` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `PhoneNumber` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `PhoneNumberConfirmed` tinyint(1) NOT NULL,
  `TwoFactorEnabled` tinyint(1) NOT NULL,
  `LockoutEnd` datetime(6) DEFAULT NULL,
  `LockoutEnabled` tinyint(1) NOT NULL,
  `AccessFailedCount` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `aspnetusers`
--

INSERT INTO `aspnetusers` (`Id`, `Avatar`, `Prénom`, `Nom`, `UserName`, `NormalizedUserName`, `Email`, `NormalizedEmail`, `EmailConfirmed`, `PasswordHash`, `SecurityStamp`, `ConcurrencyStamp`, `PhoneNumber`, `PhoneNumberConfirmed`, `TwoFactorEnabled`, `LockoutEnd`, `LockoutEnabled`, `AccessFailedCount`) VALUES
('044b76ac-114f-40c2-bc10-4e1dc82a1b5b', 'https://robohash.org/Jamil', 'Jamil', 'Fayad', 'jfayad', 'JFAYAD', '133217899@example.com', '133217899@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEPdaZk77XI+xrMUNDphtVxoyXfNj/PDkewG3OlKKqtanz2iHA+ChHoczLDe+P7GJKw==', 'VMBKCKSOIV6KW4AONMV5QDN6IEUHCZ4Q', '4c77fe29-b053-4ec9-a8df-5c8c24d4df59', NULL, 0, 0, NULL, 1, 0),
('20edfe38-6322-45f7-9b3c-2c8ee85df218', 'https://robohash.org/Judithe', 'Judithe', 'Pomerleau', 'jpomerleau', 'JPOMERLEAU', '1343235454@example.com', '1343235454@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEG/iILO9fNRY0J1kbGYrjhZ6ntcWfZuhZadENh+dxsgBmKw7fPEo7kSR5fYDBSxSbw==', 'KHLYJ4UV2BDR6QE2WUZI32TBADMKJZU3', '61c56a27-a276-4587-9650-5b99dcd8917f', NULL, 0, 0, NULL, 1, 0),
('251e229a-094c-43f2-a54d-fdbc78c776a0', 'https://robohash.org/Michael', 'Michael', 'Brown', 'mbrown0', 'MBROWN0', '2235454@example.com', '2235454@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEJ93QywoqcjXVCcMfxn+ZmEPaQnzPX08C309KQYt6+GO4yZiWjDVHV5qiNZOq/GNmg==', 'CY2IDF4QACDX6ZT7YCDNPPYBBSPL6D72', '42b1e8ae-ac8b-4599-86e9-fd80a74bf5fa', NULL, 0, 0, NULL, 1, 0),
('291d14ae-d580-4a70-b525-788b05ee590c', 'https://robohash.org/Lara', 'Lara', 'Swift', 'lswift', 'LSWIFT', '1456235454@example.com', '1456235454@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEMqM5D605zPQBCDScFo+uWGjxB84sGOEFjPm1yGKIToSxl72hQzc5GrYtrGbRq24ng==', 'BOXRYOL4JBWWW2VQGSXDXI4QAERUVWXR', '496879ce-59ba-480a-8240-3ab3989415a0', NULL, 0, 0, NULL, 1, 0),
('3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29', 'https://robohash.org/Teddy Cabrel', 'Teddy Cabrel', 'Ekeu Mbouatchi', 'tekeu', 'TEKEU', '2135894@example.com', '2135894@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEPUFWTIGHZ/WkP4ebMwc3hXu5nxMmXQ9OCkVQQWUuwjZLtyGbwMbwfFCtJga6hO+uQ==', 'PGI7Y7UUVBXXKGBA5THUFYFFQRBHKCL3', '2e378f5b-5b55-4625-860d-e46c71325308', NULL, 0, 0, NULL, 1, 0),
('40274cf9-4273-436f-9af6-022b77aa4c08', 'https://robohash.org/Wilson', 'Wilson', 'Johnson', 'wjohnson', 'WJOHNSON', '23517785898@example.com', '23517785898@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEG9BQXN9VxFsxdgGBNCv1e4Vn+0a68mC++JViBa05qNiTkif16BS59HQ/xbaY7fgKQ==', 'EEH37NY3BMPOO2M7XXYE56F6YQENPO3A', 'c387b384-b8bd-48fb-b86d-fb5fad22227d', NULL, 0, 0, NULL, 1, 0),
('40dbede2-b7d4-4970-bc46-5635bbcffaa7', 'https://robohash.org/Laura', 'Laura', 'Davis', 'ldavis', 'LDAVIS', '21358287@example.com', '21358287@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEIvhrP6Kom7BzTysITVM+bhjK84F2B0N2nGjDYTXDhpQXCU/fJPinPAM1z5jqyKiOA==', 'GKNO3WK6GBDXZOBWAEXCOSM2I7YPAJHH', '4d427823-f711-4e33-a72d-ce04f07aec67', NULL, 0, 0, NULL, 1, 0),
('5991bbd9-610a-49e2-880c-58677c3a1d9a', 'https://robohash.org/Martin', 'Martin', 'Jean', 'mjean', 'MJEAN', '2135899@example.com', '2135899@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEL/FSXuJdI2qknGdDi/wN4vXh4M9+B5cbdSaJvx4lBRYl7lD1Cwho85KrWZ6ML/PHA==', 'L25ALSV3YMXGQ4DGHYMFFGMHPDXBNUD7', 'c93e6e37-ee6e-421a-b73b-4e283ae20a36', NULL, 0, 0, NULL, 1, 0),
('5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec', 'https://robohash.org/Daniel', 'Daniel', 'Garcia', 'dgarcia', 'DGARCIA', 'garciad@example.com', 'GARCIAD@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEP1ll8z4cmqqYlLYx2U3usRGkUjAzrI9yNknQhVVT+O5D6igkDTLbSP13thDRbMXHQ==', 'YTEFLAFWE2QVTFZZJLBHDL7PWY32GCU7', '8382a73c-2ea4-4147-b66d-3001238d1c9a', NULL, 0, 0, NULL, 1, 0),
('5c4afbdc-147a-4d48-87f3-2bf5b0dc9829', 'https://robohash.org/Ali', 'Ali', 'Benkarrouch', 'abenkarrouch', 'ABENKARROUCH', '2234797@example.com', '2234797@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEJNqfbnKQJtTxV4w/m3If0C2Xia8YVUmowDTmUbgZpSYHUOGsaNySzYLL5adeO4G2A==', 'FWNMXEYIB5BFPGDXGKJOPL7ZLTZ7BLB7', 'c125d946-a36b-4eb3-a36d-689acaa8a5af', NULL, 0, 0, NULL, 1, 0),
('605dee3b-0237-4ba8-8f86-3711bac6e309', 'https://robohash.org/Jacob', 'Jacob', 'Romarin', 'jromarin', 'JROMARIN', '13785899@example.com', '13785899@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEEMp7Rcivbz4osu0j6O94lElMp7pKeb5Df+dvCS1Rr29CIh4RbpuMek8Hbi6D3UUJg==', 'N6QCSZKMROCCBBA652MLQE6S6RBQLK2M', '404add72-c281-4be1-9c28-8accc9318e5c', NULL, 0, 0, NULL, 1, 0),
('65a48b56-e74f-4403-bcb2-bf59f5ff7727', 'https://robohash.org/Wilson', 'Wilson', 'Jean', 'wjean', 'WJEAN', '235135898@example.com', '235135898@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEM1qE+xe9tf50evGZN4DrsodWXmV6/D7/al9RsFVN8qONqkQ/eIW2fA6zxIvPCbqAQ==', 'VKWU65O27LD37MMEBZUXWSDMD5ZWOBCC', '968febcf-559a-419e-b4aa-e6169ecd60b0', NULL, 0, 0, NULL, 1, 0),
('80314f08-e4c4-4eb0-9fc6-8209592dc5cb', 'https://robohash.org/Michael', 'Michael', 'Brandon', 'mbrandon', 'MBRANDON', '122235454@example.com', '122235454@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAENp4AWNoQrNHLzZGdiQLOQMxJ4ao0yNP3ZJ2MSsy77TWse444uciF/Wt++Gm97qcRA==', 'QPCL35Q7ORUXAXP6NAEWKAXZBLL7WVMW', 'b1c95189-5c68-4298-9138-0ce06e7da01f', NULL, 0, 0, NULL, 1, 0),
('8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', 'https://artsync-minio.5lbdho.easypanel.host/authportal/8f3e59c1-6672-42e6-a9fd-2c9ef3f58251-avatar?638693672528406440', 'Nicholson', 'Rainville Jacques', 'nrainvillejacques', 'NRAINVILLEJACQUES', '1875595@example.com', '1875595@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEKvCxS0bfe5aaKv/xW85m/4ptFy7wHMuVfwruihgNBpJRKhmTTUHbMnBZzkwW2GP8A==', '3Q5MOYZA2YCOCZ6YVR2R2RRFGRUQD4AR', '35db2fdf-5423-434e-b5ae-7690c0ee2bab', NULL, 0, 0, NULL, 1, 0),
('931ea74e-d9ee-4aca-83fb-af9e0d4481ab', 'https://robohash.org/Sarah', 'Sarah', 'Davis', 'sdavis', 'SDAVIS', '213545287@example.com', '213545287@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAECOjf5TNI3EKHlISbw/IXNDEaa5zvPsP90/yxU4nPQXtOzNfm6B/yEuyU8iu7pYpkg==', 'S2KMQ4IAAIZCNBZBQEEEQI44FGA6DZNZ', '7160b938-2684-4c99-8ed5-3cd4bb528875', NULL, 0, 0, NULL, 1, 0),
('9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4', 'https://artsync-minio.5lbdho.easypanel.host/authportal/9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4-avatar?638696277201034458', 'Karen', 'Wong', 'kwong', 'KWONG', 'wongk@example.com', 'WONGK@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEEoJ1QNL1u+F7GaZJiN+ECbaHu4n3imWnq2t0yi1W8eTSlDXnXyqyY/7e1pIf6+NSQ==', 'TNGVBE4BSWHS2O2NM4HMHCNOFUC2D3EP', '9bb0324f-2f92-4a36-9a6f-4472070f2985', NULL, 0, 0, NULL, 1, 0),
('ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb', 'https://robohash.org/Liam', 'Liam', 'Wilson', 'lwilson', 'LWILSON', 'lwilson@example.com', 'LWILSON@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEF3kanjBN2mCe+5vIu2mh0p897HaPzOKsTQLgRMFx4aiubjeHJgLeVvcvrE+xuBg6w==', 'HY4ZHHH3U6GOGJYUZVDZWKKFANOA5NTH', '725cc9c5-ba9e-4457-bfdb-81317e3711bd', NULL, 0, 0, NULL, 1, 0),
('ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4', 'https://robohash.org/Philippe', 'Philippe', 'Lafrance', 'plafrance1', 'PLAFRANCE1', '1690775@example.com', '1690775@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEF4lVqMmkp30OCPby5hVOVf+UXA306Sbz3T6K6Ti+dlCuQSr/ZP75LOrGNzperIrXg==', '3QARBR35UMYMH2XJELRZUFW5LELJFBZD', '06c36ec6-c4f6-43e4-9648-8abd088b33f7', NULL, 0, 0, NULL, 1, 0),
('ae7c55d9-59bc-4fc6-93ee-5251606b8585', 'https://robohash.org/David', 'David', 'Wilson', 'dwilson', 'DWILSON', '2135898@example.com', '2135898@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEOzz3ZOS+Uh4JeVIAB4rfanV0FRFOB24AaEH2bhE1YVBdE3dRrCtpDuP6zCt5de3BA==', 'RXGNFZGDJQHV3EQCFZXSNHFIH7YIER5Q', 'e19b0e6f-cca2-498e-adb7-ce1941fbfe83', NULL, 0, 0, NULL, 1, 0),
('af9c47db-267c-4efb-b7fc-5ebfb6a6eac5', 'https://robohash.org/Sophie', 'Sophie', 'LeBlanc', 'sleblanc', 'SLEBLANC', 'leblancs@example.com', 'LEBLANCS@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEA54HeTzu6159qXrSE954gN3zGQsiMIQkK9MGOhsEuD3j1RjFDWcNhHPEU/weAkpbQ==', 'OVD2CE5CZPBMIX2FVJXX7OTHBSZDDVUR', '3fcbf504-5076-4008-8de6-93aa54eb6014', NULL, 0, 0, NULL, 1, 0),
('b913ccf7-3d94-4f94-b3b2-8e928f5c66df', 'https://robohash.org/Minh', 'Minh', 'Nguyen', 'mnguyen', 'MNGUYEN', '1245789@example.com', '1245789@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEBGwyCRNVp1htZKYw0RS26ZirPNxwKtMfJ+7+yqe9FoM/o2S6dpLaIqRDimNkQX3uw==', 'SU6RVWVK6QFO6UHVRX7OSDM7YO65WSUZ', 'fce5fa47-9b64-4249-9c7c-dc94409b4c55', NULL, 0, 0, NULL, 1, 0),
('b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc', 'https://robohash.org/Michael', 'Michael', 'Brown', 'mbrown', 'MBROWN', 'mbrown@example.com', 'MBROWN@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEBhWmq2kFDBch/qtYoLqU1ruEAhzWoJEISl7U8xyAHS7huVyfbReLfygZWWGT6ng9A==', 'FFUSCWYXURV6LBNPMEQ7JEZYRQA7HQSQ', '4ca5af31-0278-44b5-8ea2-8af78ee06b81', NULL, 0, 0, NULL, 1, 0),
('bc85986a-4801-413e-923d-df55c972baf3', 'https://robohash.org/Marie', 'Marie', 'Jean', 'mjean0', 'MJEAN0', '1325899@example.com', '1325899@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEFjZsyqeaf5o8qFm8rRJqBy9ze1fLbAcaDzEkYyzbbUEEkJc7en8ThTfbpfyD/pRWw==', '2KQ3YN6HD5JQFXMOZ4TINJLQWLO72PG7', 'e699495d-a054-49e8-b5a9-137b166b45af', NULL, 0, 0, NULL, 1, 0),
('c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29', 'https://robohash.org/Angela', 'Angela', 'Rocha', 'arocha', 'AROCHA', 'arocha@example.com', 'AROCHA@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEITj6N8dMBa7GbrNnz57rXBU6jmjOr1fPEZO8UYETl5klQoSBl6v9wD7JXyn0etzRQ==', 'TI4FY2JZRMSX4XV4Y5KPZK6HWDDLMOC4', '77c8ad08-a76e-4df6-b124-a6941740b61f', NULL, 0, 0, NULL, 1, 0),
('c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3', 'https://robohash.org/James', 'James', 'Robinson', 'jrobinson', 'JROBINSON', 'robinsonj@example.com', 'ROBINSONJ@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEB+qS7lLCb3tP5dp/0D8IUPFtay1uciTrYU52LgrvB04pP6i6ctR/CSh53+AZy4duw==', '7P73FXCCI6RVWDOL6OER3K2SJKPHHPIO', '8aaf7901-cfca-4d8f-9bb4-a1bf68bd6747', NULL, 0, 0, NULL, 1, 0),
('d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4', 'https://robohash.org/Jessica', 'Jessica', 'Smith', 'jsmith', 'JSMITH', 'jsmith@example.com', 'JSMITH@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEIa64N6P28im0frw8qgSWju+zNLqxghm9z+c4Fv/N3oUOGu1CF5KAk9E2/5OrcZMDw==', 'EGPPBQ5QIOM4PXXYT6V3SYE4GAUSOKL6', '9aee347b-3d9e-4cd8-a8a8-817c3c61db4a', NULL, 0, 0, NULL, 1, 0),
('d3f1c36e-0b75-4f54-901e-cf239ba877e7', 'https://robohash.org/Ali', 'Ali', 'Ben', 'admin', 'ADMIN', 'admin@example.com', 'ADMIN@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAENgi11nvNqCwSjfW/92wn0DgwH261QP2wn+GMxZrylsuYZSHKzQn4MFH7vr9g8XNsQ==', 'QWVJJM7MIRBI3EHABGHMNSI6VASHVKM5', '842e8110-4995-4ecb-b984-07fe05ff9d1d', NULL, 0, 0, NULL, 1, 0),
('da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8', 'https://robohash.org/Patrick', 'Patrick', 'Lafrance', 'plafrance', 'PLAFRANCE', 'plafrance@example.com', 'PLAFRANCE@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEOn4vKfv6UtDN8LqNNa2RUlANWJNL+MjVI6on8JgbDGvXPaBcJwhVfs1xQKwuFv+8A==', '6XWXCVSBQFJAXEIOOMIGOG6GZ5QIVGG4', '08c1b52b-8e78-4499-a84f-4ec84cf7068a', NULL, 0, 0, NULL, 1, 0),
('e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9', 'https://robohash.org/Karan', 'Karan', 'Patel', 'kpatel', 'KPATEL', 'kpatel@example.com', 'KPATEL@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEK7zUNwNpbHsq4LpM82vlB6V7H7gYRPvDUF3Y9V80tT0qdRLdagpPtqzX7YU4/S4oQ==', 'BBY4IWPCVWDDJC7VHBCZDCFMTJ2DLIQK', 'e0d36cf4-e7a3-4360-9fb7-66736f8644ee', NULL, 0, 0, NULL, 1, 0),
('ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef', 'https://robohash.org/John', 'John', 'Doe', 'jdoe', 'JDOE', 'jdoe@example.com', 'JDOE@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEKy7IH9MBYe2o7CU7PA/3P7jDvKeFYMMWvFoJ7ecRALsJ2rAiFhHJqUQ07y5+POwqg==', 'S73KL2H3M74TPKKZZTZNCAGJTEQ33UJP', '64946e51-e3d7-406d-9551-49f60d21328a', NULL, 0, 0, NULL, 1, 0),
('ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7', 'https://robohash.org/Dini', 'Dini', 'Ahamada', 'dahamada', 'DAHAMADA', 'dahamada@example.com', 'DAHAMADA@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEAPB/l7CLozz6uELv93emp8B7iQGZivzYC0o+tuXZ3hp4AXzMl2NUqt17FlKe/leZQ==', 'JMLKG3FZ7UDORBP7BY7NKHHM6RHQC2KR', '9ea74bab-c795-48f0-92eb-1852e5f0e566', NULL, 0, 0, NULL, 1, 0),
('f90a0ce6-c88e-4246-a4ed-62002b8ccc2c', 'https://robohash.org/Charles-Henri', 'Charles-Henri', 'Champagne', 'cchampagne', 'CCHAMPAGNE', '2085175898@example.com', '2085175898@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEGIaMM7T/AF32c0Sd9rWdRBJgPwNLdWauWzBoFQycaPP/pP8U9BRY2r5on3HngEhNQ==', 'EKPLYTPHCDVBGC5EQ5SNXUAK2GDPSXCB', '3fb25399-6e2b-45bb-a8a2-e0a96445ba84', NULL, 0, 0, NULL, 1, 0),
('fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc', 'https://robohash.org/Anna', 'Anna', 'Martinez', 'amartinez', 'AMARTINEZ', 'amartinez@example.com', 'AMARTINEZ@EXAMPLE.COM', 1, 'AQAAAAIAAYagAAAAEJ9WriuamNebndkyON/NA3g9rih5vq+yOa2YJpvLP6WJUljBLj7k3ZGg2J/HuMi/+g==', 'SMNFGXEE7IRK6GXXANZQ6OLMX2JJ4HTQ', '2e9e23c2-c2fa-4ede-81f9-34e9581e55e3', NULL, 0, 0, NULL, 1, 0);

-- --------------------------------------------------------

--
-- Table structure for table `aspnetusertokens`
--

CREATE TABLE `aspnetusertokens` (
  `UserId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `LoginProvider` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Value` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `aspnetusertokens`
--

INSERT INTO `aspnetusertokens` (`UserId`, `LoginProvider`, `Name`, `Value`) VALUES
('8f3e59c1-6672-42e6-a9fd-2c9ef3f58251', '[AspNetUserStore]', 'AuthenticatorKey', 'DKVC7PJ4CLJUQJXR4MKOXUSQGLHS74N7'),
('9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4', '[AspNetUserStore]', 'AuthenticatorKey', 'VN5FE6HNN3MURMTAL5VQ2O7YS3KN7AC4');

-- --------------------------------------------------------

--
-- Table structure for table `openiddictapplications`
--

CREATE TABLE `openiddictapplications` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ApplicationType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ClientId` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ClientSecret` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `ClientType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ConcurrencyToken` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ConsentType` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `DisplayName` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `DisplayNames` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `JsonWebKeySet` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Permissions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `PostLogoutRedirectUris` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Properties` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `RedirectUris` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Requirements` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Settings` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `openiddictapplications`
--

INSERT INTO `openiddictapplications` (`Id`, `ApplicationType`, `ClientId`, `ClientSecret`, `ClientType`, `ConcurrencyToken`, `ConsentType`, `DisplayName`, `DisplayNames`, `JsonWebKeySet`, `Permissions`, `PostLogoutRedirectUris`, `Properties`, `RedirectUris`, `Requirements`, `Settings`) VALUES
('2748e060-f33b-429e-a43d-0ab52f7248f9', NULL, 'client-blazor', NULL, 'public', 'c28b294b-3358-4691-9b10-5952bbe47a85', 'implicit', 'Blazor client application', NULL, NULL, '["ept:authorization","ept:logout","ept:token","gt:authorization_code","gt:refresh_token","rst:code","scp:email","scp:profile","scp:roles"]', '["https://localhost:7131/signout-callback-oidc"]', NULL, '["https://localhost:7131/signin-oidc"]', '["ft:pkce"]', NULL),
('53d0c002-92c6-41df-8604-14173e6e4dae', NULL, 'client-mvc', NULL, 'public', '0c354fe2-da34-4c71-aa74-364562abd6f1', 'implicit', 'MVC client application', NULL, NULL, '["ept:authorization","ept:logout","ept:token","gt:authorization_code","gt:refresh_token","rst:code","scp:email","scp:profile","scp:roles"]', '["https://localhost:7002/callback/logout/local"]', NULL, '["https://localhost:7002/callback/login/local"]', '["ft:pkce"]', NULL),
('67cd1d64-614d-44ca-8985-1ddae9cb9e43', NULL, 'apitutorat', 'AQAAAAEAACcQAAAAEGJ9sxqaMUHT6oygakuyGy/PyhmkOiGzl2dSTyp9tJ1c29qz6SR290TDwOsmNTfxUg==', 'confidential', '0cfca8b5-2721-4ea7-89ba-79e85c0cfb86', 'explicit', 'Tutorat API', NULL, NULL, '["ept:authorization","ept:logout","ept:token","gt:authorization_code","rst:code","scp:email","scp:profile","scp:roles","scp:apitutorat"]', '["https://localhost:7241/ressources"]', NULL, '["https://localhost:7241/swagger/oauth2-redirect.html"]', NULL, NULL),
('93cf49f7-f0aa-43ad-9de8-9e971bb15b4f', NULL, 'client-react', NULL, 'public', '42804e9b-50ff-4b1b-b1a4-71894446265a', 'implicit', 'React client application', NULL, NULL, '["ept:authorization","ept:logout","ept:token","gt:authorization_code","gt:refresh_token","rst:code","scp:email","scp:profile","scp:roles","scp:apitutorat"]', '["https://localhost:3000/"]', NULL, '["https://localhost:3000/"]', '["ft:pkce"]', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `openiddictauthorizations`
--

CREATE TABLE `openiddictauthorizations` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ApplicationId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ConcurrencyToken` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `CreationDate` datetime(6) DEFAULT NULL,
  `Properties` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Scopes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Subject` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `openiddictscopes`
--

CREATE TABLE `openiddictscopes` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ConcurrencyToken` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Descriptions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `DisplayName` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `DisplayNames` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Properties` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Resources` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `openiddictscopes`
--

INSERT INTO `openiddictscopes` (`Id`, `ConcurrencyToken`, `Description`, `Descriptions`, `DisplayName`, `DisplayNames`, `Name`, `Properties`, `Resources`) VALUES
('548d2704-7542-4498-8003-292a5a61f0b5', '001d99d8-1c82-431d-b77d-aadfff1174fd', NULL, NULL, 'Api Tutorat scope', NULL, 'apitutorat', NULL, '["apitutorat"]');

-- --------------------------------------------------------

--
-- Table structure for table `openiddicttokens`
--

CREATE TABLE `openiddicttokens` (
  `Id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `ApplicationId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `AuthorizationId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `ConcurrencyToken` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `CreationDate` datetime(6) DEFAULT NULL,
  `ExpirationDate` datetime(6) DEFAULT NULL,
  `Payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `Properties` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `RedemptionDate` datetime(6) DEFAULT NULL,
  `ReferenceId` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Subject` varchar(400) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `aspnetroleclaims`
--
ALTER TABLE `aspnetroleclaims`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_AspNetRoleClaims_RoleId` (`RoleId`);

--
-- Indexes for table `aspnetroles`
--
ALTER TABLE `aspnetroles`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `RoleNameIndex` (`NormalizedName`);

--
-- Indexes for table `aspnetuserclaims`
--
ALTER TABLE `aspnetuserclaims`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_AspNetUserClaims_UserId` (`UserId`);

--
-- Indexes for table `aspnetuserlogins`
--
ALTER TABLE `aspnetuserlogins`
  ADD PRIMARY KEY (`LoginProvider`,`ProviderKey`),
  ADD KEY `IX_AspNetUserLogins_UserId` (`UserId`);

--
-- Indexes for table `aspnetuserroles`
--
ALTER TABLE `aspnetuserroles`
  ADD PRIMARY KEY (`UserId`,`RoleId`),
  ADD KEY `IX_AspNetUserRoles_RoleId` (`RoleId`);

--
-- Indexes for table `aspnetusers`
--
ALTER TABLE `aspnetusers`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `UserNameIndex` (`NormalizedUserName`),
  ADD KEY `EmailIndex` (`NormalizedEmail`);

--
-- Indexes for table `aspnetusertokens`
--
ALTER TABLE `aspnetusertokens`
  ADD PRIMARY KEY (`UserId`,`LoginProvider`,`Name`);

--
-- Indexes for table `openiddictapplications`
--
ALTER TABLE `openiddictapplications`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `IX_OpenIddictApplications_ClientId` (`ClientId`);

--
-- Indexes for table `openiddictauthorizations`
--
ALTER TABLE `openiddictauthorizations`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_OpenIddictAuthorizations_ApplicationId_Status_Subject_Type` (`ApplicationId`,`Status`,`Subject`,`Type`);

--
-- Indexes for table `openiddictscopes`
--
ALTER TABLE `openiddictscopes`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `IX_OpenIddictScopes_Name` (`Name`);

--
-- Indexes for table `openiddicttokens`
--
ALTER TABLE `openiddicttokens`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `IX_OpenIddictTokens_ReferenceId` (`ReferenceId`),
  ADD KEY `IX_OpenIddictTokens_ApplicationId_Status_Subject_Type` (`ApplicationId`,`Status`,`Subject`,`Type`),
  ADD KEY `IX_OpenIddictTokens_AuthorizationId` (`AuthorizationId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `aspnetroleclaims`
--
ALTER TABLE `aspnetroleclaims`
  MODIFY `Id` int NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `aspnetuserclaims`
--
ALTER TABLE `aspnetuserclaims`
  MODIFY `Id` int NOT NULL AUTO_INCREMENT;
--
-- Constraints for dumped tables
--

--
-- Constraints for table `aspnetroleclaims`
--
ALTER TABLE `aspnetroleclaims`
  ADD CONSTRAINT `FK_AspNetRoleClaims_AspNetRoles_RoleId` FOREIGN KEY (`RoleId`) REFERENCES `aspnetroles` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetuserclaims`
--
ALTER TABLE `aspnetuserclaims`
  ADD CONSTRAINT `FK_AspNetUserClaims_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetuserlogins`
--
ALTER TABLE `aspnetuserlogins`
  ADD CONSTRAINT `FK_AspNetUserLogins_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetuserroles`
--
ALTER TABLE `aspnetuserroles`
  ADD CONSTRAINT `FK_AspNetUserRoles_AspNetRoles_RoleId` FOREIGN KEY (`RoleId`) REFERENCES `aspnetroles` (`Id`) ON DELETE CASCADE,
  ADD CONSTRAINT `FK_AspNetUserRoles_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetusertokens`
--
ALTER TABLE `aspnetusertokens`
  ADD CONSTRAINT `FK_AspNetUserTokens_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `openiddictauthorizations`
--
ALTER TABLE `openiddictauthorizations`
  ADD CONSTRAINT `FK_OpenIddictAuthorizations_OpenIddictApplications_ApplicationId` FOREIGN KEY (`ApplicationId`) REFERENCES `openiddictapplications` (`Id`);

--
-- Constraints for table `openiddicttokens`
--
ALTER TABLE `openiddicttokens`
  ADD CONSTRAINT `FK_OpenIddictTokens_OpenIddictApplications_ApplicationId` FOREIGN KEY (`ApplicationId`) REFERENCES `openiddictapplications` (`Id`),
  ADD CONSTRAINT `FK_OpenIddictTokens_OpenIddictAuthorizations_AuthorizationId` FOREIGN KEY (`AuthorizationId`) REFERENCES `openiddictauthorizations` (`Id`);

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
