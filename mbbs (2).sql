-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 27, 2026 at 11:18 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mbbs`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `username`, `password`, `email`, `created_at`) VALUES
(1, 'admin', '$2y$10$u9LNgfOQWUsk2KA.jBmcueggFmBKEh52WAojE92Tt48SkeKUMsLKK', 'admin@mbbsgateway.com', '2026-05-13 09:51:52');

-- --------------------------------------------------------

--
-- Table structure for table `gallery`
--

CREATE TABLE `gallery` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `image_url` text NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gallery`
--

INSERT INTO `gallery` (`id`, `title`, `image_url`, `category`, `created_at`) VALUES
(1, 'Graduation day', 'http://localhost/MBBA/global-mbbs-gateway/admin/uploads/1778670474_gallery-3.jpg', 'General', '2026-05-13 11:07:56'),
(2, 'Classroom', 'http://localhost/MBBA/global-mbbs-gateway/admin/uploads/1778670495_gallery-5.jpg', 'Students', '2026-05-13 11:08:16'),
(3, 'Students studying', 'http://localhost/MBBA/global-mbbs-gateway/admin/uploads/1778670509_gallery-1.jpg', 'Students', '2026-05-13 11:08:31'),
(4, 'Lab work', 'http://localhost/MBBA/global-mbbs-gateway/admin/uploads/1778670563_gallery-2.jpg', 'Students', '2026-05-13 11:09:03'),
(5, 'Clinical training', 'http://localhost/MBBA/global-mbbs-gateway/admin/uploads/1778670554_gallery-4.jpg', 'Students', '2026-05-13 11:09:15'),
(6, 'Travel ready', 'http://localhost/MBBA/global-mbbs-gateway/admin/uploads/1778670576_gallery-6.jpg', 'General', '2026-05-13 11:09:37');

-- --------------------------------------------------------

--
-- Table structure for table `inquiries`
--

CREATE TABLE `inquiries` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `course` varchar(255) NOT NULL,
  `status` enum('new','contacted','resolved') DEFAULT 'new',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `inquiries`
--

INSERT INTO `inquiries` (`id`, `name`, `phone`, `email`, `course`, `status`, `created_at`) VALUES
(1, 'Test User', '1234567890', 'test@example.com', 'MBBS in Russia', 'new', '2026-05-13 11:33:47'),
(2, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'MBBS in Russia', 'contacted', '2026-05-13 11:37:13'),
(3, 'Test User', '9876543210', 'test@example.com', 'City: Mumbai | Target: Russia', 'new', '2026-05-14 05:32:31'),
(5, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'City: dindigul | Target: India', 'contacted', '2026-05-14 06:25:07'),
(6, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'Andijan State Medical University', 'new', '2026-05-15 10:02:28'),
(7, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'Andijan State Medical University', 'new', '2026-05-15 10:04:50'),
(8, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'City: dindigul | Target: Andijan State Medical University', 'new', '2026-05-15 10:05:25'),
(9, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'Fergana Medical Institute of Public Health', 'new', '2026-05-15 10:07:52'),
(10, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'Andijan State Medical University', 'new', '2026-05-15 10:08:45'),
(11, 'yuvaraja', '+919585059823', 'yuvar1018@gmail.com', 'City: dindigul | Target: Andijan State Medical University', 'new', '2026-05-15 10:25:16');

-- --------------------------------------------------------

--
-- Table structure for table `universities`
--

CREATE TABLE `universities` (
  `id` int(11) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `country` varchar(100) NOT NULL,
  `duration` varchar(50) DEFAULT NULL,
  `fee` varchar(100) DEFAULT NULL,
  `ranking` varchar(255) DEFAULT NULL,
  `students` varchar(255) DEFAULT NULL,
  `image_url` text DEFAULT NULL,
  `pdf_url` text DEFAULT NULL,
  `is_nmc_approved` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `universities`
--

INSERT INTO `universities` (`id`, `slug`, `name`, `description`, `country`, `duration`, `fee`, `ranking`, `students`, `image_url`, `pdf_url`, `is_nmc_approved`, `created_at`) VALUES
(7, 'bukhara-state-medical-institute', 'Bukhara State Medical Institute', '', 'Uzbekistan', '6 Years', '₹21 L (Total)', 'Top 5 in Uzbekistan', '1000+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&amp;w=800', 'http://127.0.0.1/MBBA/global-mbbs-gateway/admin/uploads/1778748319_Navoi State University Fees 2026.pdf', 1, '2026-05-14 06:41:38'),
(8, 'namangan-state', 'Namangan State University', NULL, 'Uzbekistan', '6 Years', '₹19 L (Total)', 'Growing Medical Hub', '500+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800', '', 1, '2026-05-14 06:41:38'),
(9, 'samarkand-state', 'Samarkand State Medical University', NULL, 'Uzbekistan', '6 Years', '₹24 L (Total)', 'Oldest & Most Prestigious', '2000+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800', '', 1, '2026-05-14 06:41:38'),
(10, 'andijan-state-medical-university', 'Andijan State Medical University', '', 'Uzbekistan', '6 Years', '₹22 L (Total)', 'Excellence in Clinical Base', '1200+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&amp;w=800', 'http://127.0.0.1/MBBA/global-mbbs-gateway/admin/uploads/1778751662_andijan-final.pdf', 1, '2026-05-14 06:41:38'),
(11, 'navoi-state', 'Navoi State University Medical Faculty', NULL, 'Uzbekistan', '6 Years', '₹20 L (Total)', 'Modern Industrial City Hub', '400+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800', '', 1, '2026-05-14 06:41:38'),
(12, 'fergana-medical', 'Fergana Medical Institute of Public Health', NULL, 'Uzbekistan', '6 Years', '₹23 L (Total)', 'Top Choice for Public Health', '800+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800', '', 1, '2026-05-14 06:41:38'),
(13, 'gulistan-state-university', 'Gulistan State University', '', 'Uzbekistan', '6 Years', '₹18 L (Total)', 'Most Affordable in Uzbekistan', '300+ Indian Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&amp;w=800', 'http://127.0.0.1/MBBA/global-mbbs-gateway/admin/uploads/1778747761_namangan-final.pdf', 1, '2026-05-14 06:41:38'),
(14, 'georgia-state-medical-university', 'Georgia State Medical University', NULL, 'Georgia', '6 Years', 'Contact for Fees', 'Top University', 'Many Students', 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800', NULL, 1, '2026-05-15 10:29:06');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `gallery`
--
ALTER TABLE `gallery`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `inquiries`
--
ALTER TABLE `inquiries`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `universities`
--
ALTER TABLE `universities`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `gallery`
--
ALTER TABLE `gallery`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `inquiries`
--
ALTER TABLE `inquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `universities`
--
ALTER TABLE `universities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
