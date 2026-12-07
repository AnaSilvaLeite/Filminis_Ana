CREATE DATABASE  IF NOT EXISTS `filme_ana` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `filme_ana`;
-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: filme_ana
-- ------------------------------------------------------
-- Server version	8.0.41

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
-- Table structure for table `ator`
--

DROP TABLE IF EXISTS `ator`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ator` (
  `id_ator` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `sobrenome` varchar(255) NOT NULL,
  `foto` varchar(500) DEFAULT NULL,
  `id_genero` int NOT NULL,
  PRIMARY KEY (`id_ator`),
  KEY `id_genero` (`id_genero`),
  CONSTRAINT `ator_ibfk_1` FOREIGN KEY (`id_genero`) REFERENCES `genero` (`id_genero`)
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ator`
--

LOCK TABLES `ator` WRITE;
/*!40000 ALTER TABLE `ator` DISABLE KEYS */;
INSERT INTO `ator` VALUES (1,'Kristen','Stewart','https://upload.wikimedia.org/wikipedia/commons/3/3b/Kristen_Stewart_at_WWD_Style_Awards_2026.jpg',2),(2,'Robert','Pattinson','https://upload.wikimedia.org/wikipedia/commons/8/8c/Robert_Pattinson_at_Berlinale_2025.jpg',1),(3,'Taylor','Lautner','https://upload.wikimedia.org/wikipedia/commons/b/ba/Taylor_Lautner_Comic-Con_2012.jpg',1),(4,'Yōji','Matsuda','https://media.themoviedb.org/t/p/w600_and_h900_face/42WeHwCymsgJh3mLAyknCdRcef8.jpg',1),(5,'Yuriko','Ishida','https://media.themoviedb.org/t/p/w600_and_h900_face/cADoBCi603Chz2IaxcwWT2mNwCf.jpg',2),(6,'Yūko','Tanaka','https://media.themoviedb.org/t/p/w600_and_h900_face/fMonAnp3OQ16FmGy5SGhEJRcuVI.jpg',2),(7,'Bill','Skarsgård','https://media.themoviedb.org/t/p/w600_and_h900_face/yGML6E9OtHQ5PFSvxoIj901tvsL.jpg',1),(8,'Lily-Rose','Depp','https://upload.wikimedia.org/wikipedia/commons/a/a5/Lily-Rose_Depp_Cannes_2023_%28cropped%29.jpg',2),(9,'Nicholas','Hoult','https://upload.wikimedia.org/wikipedia/commons/0/08/Nicholas_Hoult-67849_%28cropped%29.jpg',1),(10,'David','Harbour','https://upload.wikimedia.org/wikipedia/commons/7/7b/David_Harbour_by_Gage_Skidmore_2.jpg',1),(11,'Milla','Jovovich','https://upload.wikimedia.org/wikipedia/commons/3/3c/Milla_Jovovich_by_Gage_Skidmore.jpg',2),(12,'Zoë','Kravitz','https://upload.wikimedia.org/wikipedia/commons/d/d2/Zoe_Kravitz_2020_dvna_studio_2.jpg',2),(13,'Paul','Dano','https://upload.wikimedia.org/wikipedia/commons/b/ba/Paul_Dano-8062_%28cropped%29.jpg',1),(14,'David','Corenswet','https://upload.wikimedia.org/wikipedia/commons/0/01/David_Corenswet_Manila_2025.jpg',1),(15,'Rachel','Brosnahan','https://upload.wikimedia.org/wikipedia/commons/d/dc/Rachel_Brosnahan_Manilla_2025.jpg',2),(16,'Milly','Alcock','https://upload.wikimedia.org/wikipedia/commons/c/c3/Milly_alcock_2026_1.jpg',2),(17,'Michael','B. Jordan','https://upload.wikimedia.org/wikipedia/commons/8/8e/Michael_B_Jordan_-_Sinners.jpg',1),(18,'Hailee','Steinfeld','https://hips.hearstapps.com/hmg-prod/images/hailee-steinfeld-during-the-photocall-for-the-movie-sinners-news-photo-1746018731.pjpeg?crop=0.546xw:0.819xh;0.247xw,0.0408xh&resize=1800:*',2),(19,'Oscar','Isaac','https://hips.hearstapps.com/hmg-prod/images/gettyimages-914705386.jpg?resize=1800:*',1),(20,'Jacob','Elordi','https://upload.wikimedia.org/wikipedia/commons/9/93/JacobElordi-TIFF2025-01_%28cropped_2%29.png',1),(21,'Mia','Goth','https://upload.wikimedia.org/wikipedia/commons/b/b1/Mia_Goth_at_82nd_Venice_International_Film_Festival-1_%28cropped%29.jpg',2),(22,'Jason','Statham','https://upload.wikimedia.org/wikipedia/commons/d/d3/Jason_Statham_2018.jpg',1),(23,'Amy','Smart','https://upload.wikimedia.org/wikipedia/commons/0/02/Amy_Smart.jpg',2),(24,'Nicole','Kidman','https://upload.wikimedia.org/wikipedia/commons/9/9e/MKr384262_Nicole_Kidman_%28Women_In_Motion%2C_Cannes_2025%29.jpg',2),(25,'Ewan','McGregor','https://upload.wikimedia.org/wikipedia/commons/2/24/Ewan_McGregor_in_2022.jpg',1),(26,'Robert','Downey Jr.','https://upload.wikimedia.org/wikipedia/commons/7/78/RobertDowneyJr-byPhilipRomano.jpg',1),(27,'Chris','Evans','https://upload.wikimedia.org/wikipedia/commons/d/d5/Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg',1),(28,'Mark','Ruffalo','https://upload.wikimedia.org/wikipedia/commons/6/61/Mark_Ruffalo_%2836243137665%29_%28cropped%29.jpg',1),(29,'Chris','Hemsworth','https://upload.wikimedia.org/wikipedia/commons/4/4c/Chris_Hemsworth_by_Gage_Skidmore.jpg',1),(30,'Scarlett','Johansson','https://upload.wikimedia.org/wikipedia/commons/a/ad/Scarlett_Johansson-8588.jpg',2),(31,'Matthew','McConaughey','https://upload.wikimedia.org/wikipedia/commons/8/8c/Matthew_McConaughey_at_the_2025_Toronto_Film_Festival_%28Cropped%29.jpg',1),(32,'Anne','Hathaway','https://upload.wikimedia.org/wikipedia/commons/d/da/Anne_Hathaway-_Press_conference_for_the_film_%22The_Devil_Wears_Prada_2%22_-_55194764955_%28cropped%29.jpg',2),(33,'Keanu','Reeves','https://media.themoviedb.org/t/p/w600_and_h900_face/8RZLOyYGsoRe9p44q3xin9QkMHv.jpg',1),(34,'Michael','Nyqvist','https://upload.wikimedia.org/wikipedia/commons/1/14/Michael_Nyqvist_2013.jpg',1),(35,'Chieko','Baishô','https://media.themoviedb.org/t/p/w600_and_h900_face/b8ANR4WfdUZtoU4ktlnMFzbq759.jpg',1),(36,'Takuya','Kimura','https://media.themoviedb.org/t/p/w600_and_h900_face/sswCg8kvFsgSaVJwcIKKe4K7jOe.jpg',1),(37,'Akihiro','Miwa','https://media.themoviedb.org/t/p/w600_and_h900_face/z0G2wYBMxBHOREe99Hd5zmq9EVI.jpg',1),(38,'Tom','Holland','https://upload.wikimedia.org/wikipedia/commons/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg',1),(39,'Zendaya','','https://media.themoviedb.org/t/p/w600_and_h900_face/3WdOloHpjtjL96uVOhFRRCcYSwq.jpg',2),(40,'Benedict','Cumberbatch','https://upload.wikimedia.org/wikipedia/commons/0/0f/Benedict_Cumberbatch_filming_Sherlock_cropped2.jpg',1),(41,'Margot','Robbie','https://upload.wikimedia.org/wikipedia/commons/5/57/SYDNEY%2C_AUSTRALIA_-_JANUARY_23_Margot_Robbie_arrives_at_the_Australian_Premiere_of_%27I%2C_Tonya%27_on_January_23%2C_2018_in_Sydney%2C_Australia_%2828074883999%29_%28cropped_2%29.jpg',2),(42,'Ryan','Gosling','https://upload.wikimedia.org/wikipedia/commons/6/62/GoslingBFI081223_%2822_of_30%29_%2853388157347%29_%28cropped%29.jpg',1),(43,'America','Ferrera','https://upload.wikimedia.org/wikipedia/commons/3/34/America_Ferrera_at_the_2025_Toronto_International_Film_Festival_%28cropped2%29.jpg',2),(44,'Ryan','Reynolds','https://upload.wikimedia.org/wikipedia/commons/7/75/Ryan_Reynolds_by_Gage_Skidmore_4.jpg',1),(45,'Morena','Baccarin','https://upload.wikimedia.org/wikipedia/commons/a/a6/Morena_Baccarin_by_Gage_Skidmore_2.jpg',2),(46,'Timothée','Chalamet','https://upload.wikimedia.org/wikipedia/commons/c/cc/Timoth%C3%A9e_Chalamet_in_2018_%28cropped%29.jpg',1),(47,'Rebecca','Ferguson','https://upload.wikimedia.org/wikipedia/commons/2/2a/Rebecca_Ferguson_at_82nd_Venice_International_Film_Festival-1_%28cropped%29_%28cropped%29.jpg',2),(48,'Laurence','Fishburne','https://upload.wikimedia.org/wikipedia/commons/c/c7/Laurence_Fishburne_at_53rd_Saturn_Awards_2026.jpg',1),(49,'Carrie-Anne','Moss','https://upload.wikimedia.org/wikipedia/commons/1/15/Carrie-Anne_Moss_May_2016.jpg',2),(50,'Arden','Cho','https://media.themoviedb.org/t/p/w600_and_h900_face/uXXUOCkqhfijNZYgmzjnfs7jQMw.jpg',2),(51,'May','Hong','https://media.themoviedb.org/t/p/w600_and_h900_face/md6XxnB2yU4K7qgfpeRPVEnOGyG.jpg',2),(52,'Ji-young','Yoo','https://upload.wikimedia.org/wikipedia/commons/0/02/Ji-young_Yoo_at_WonderCon_in_in_2025.jpg',2),(53,'Jim','Cummings','imagem.jpg',3),(54,'John','Fiedler','imagem.jpg',3),(55,'Nikita','Hopkins','imagem.jpg',3),(56,'Kyle','Stanger','imagem.jpg',3),(57,'Brenda','Blethyn','imagem.jpg',3),(58,'Ginnifer','Goodwin','imagem.jpg',3),(59,'Jason','Bateman','imagem.jpg',3),(60,'Ke','Huy','imagem.jpg',3),(61,'Ana','Elena','imagem.jpg',3),(62,'Brenda','Blethyn,','imagem.jpg',3),(63,'Brenda','Blethyn,','imagem.jpg',3),(64,'Ana','','imagem.jpg',3);
/*!40000 ALTER TABLE `ator` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ator_pais`
--

DROP TABLE IF EXISTS `ator_pais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ator_pais` (
  `id_ator_pais` int NOT NULL AUTO_INCREMENT,
  `id_ator` int NOT NULL,
  `id_pais` int NOT NULL,
  PRIMARY KEY (`id_ator_pais`),
  KEY `id_ator` (`id_ator`),
  KEY `id_pais` (`id_pais`),
  CONSTRAINT `ator_pais_ibfk_1` FOREIGN KEY (`id_ator`) REFERENCES `ator` (`id_ator`),
  CONSTRAINT `ator_pais_ibfk_2` FOREIGN KEY (`id_pais`) REFERENCES `pais` (`id_pais`)
) ENGINE=InnoDB AUTO_INCREMENT=53 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ator_pais`
--

LOCK TABLES `ator_pais` WRITE;
/*!40000 ALTER TABLE `ator_pais` DISABLE KEYS */;
INSERT INTO `ator_pais` VALUES (1,1,1),(2,2,2),(3,3,1),(4,4,3),(5,5,3),(6,6,3),(7,7,14),(8,8,1),(9,9,2),(10,10,1),(11,11,15),(12,12,1),(13,13,1),(14,14,1),(15,15,1),(16,16,16),(17,17,1),(18,18,1),(19,19,17),(20,20,16),(21,21,2),(22,22,2),(23,23,1),(24,24,16),(25,25,2),(26,26,1),(27,27,1),(28,28,1),(29,29,16),(30,30,1),(31,31,1),(32,32,1),(33,33,4),(34,34,14),(35,35,3),(36,36,3),(37,37,3),(38,38,2),(39,39,1),(40,40,2),(41,41,16),(42,42,4),(43,43,1),(44,44,1),(45,45,7),(46,46,1),(47,47,14),(48,48,1),(49,49,1),(50,50,1),(51,51,9),(52,52,1);
/*!40000 ALTER TABLE `ator_pais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categoria`
--

DROP TABLE IF EXISTS `categoria`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categoria` (
  `id_categoria` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  PRIMARY KEY (`id_categoria`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categoria`
--

LOCK TABLES `categoria` WRITE;
/*!40000 ALTER TABLE `categoria` DISABLE KEYS */;
INSERT INTO `categoria` VALUES (1,'Ação'),(2,'Aventura'),(3,'Animação'),(4,'Comédia'),(5,'Crime'),(6,'Drama'),(7,'Fantasia'),(8,'Ficção Científica'),(9,'Gótico'),(10,'Musical'),(11,'Neo-noir'),(12,'Romance'),(13,'Super-herói'),(14,'Suspense'),(15,'Terror'),(16,'Thriller'),(17,'Infantil'),(18,'Aventura, Comédia, Infantil'),(19,'Animação, Aventura, Comédia, Família, Fantasia');
/*!40000 ALTER TABLE `categoria` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `diretor`
--

DROP TABLE IF EXISTS `diretor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `diretor` (
  `id_diretor` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `sobrenome` varchar(255) NOT NULL,
  `foto` varchar(500) DEFAULT NULL,
  `id_genero` int NOT NULL,
  PRIMARY KEY (`id_diretor`),
  KEY `id_genero` (`id_genero`),
  CONSTRAINT `diretor_ibfk_1` FOREIGN KEY (`id_genero`) REFERENCES `genero` (`id_genero`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `diretor`
--

LOCK TABLES `diretor` WRITE;
/*!40000 ALTER TABLE `diretor` DISABLE KEYS */;
INSERT INTO `diretor` VALUES (1,'Catherine','Hardwicke','https://media.themoviedb.org/t/p/w600_and_h900_face/AcuShXY2w2soOxgpMjRjir40rq6.jpg',2),(2,'Hayao','Miyazaki','https://media.themoviedb.org/t/p/w600_and_h900_face/ouhjt9KugzhWtdEyBPipihB3ic8.jpg',1),(3,'Robert','Eggers','https://media.themoviedb.org/t/p/w600_and_h900_face/v9ukVIUGT1vQ3KuPVLSua7FfS9s.jpg',1),(4,'Neil','Marshall','https://media.themoviedb.org/t/p/w600_and_h900_face/kOMOq4OQuwbhWmK76Z4HftiE14q.jpg',1),(5,'Matt','Reeves','https://media.themoviedb.org/t/p/w600_and_h900_face/5rA459xpMt6IeJG7ZqvhLbSozEH.jpg',1),(6,'James','Gunn','https://pt.wikipedia.org/wiki/James_Gunn_(cineasta)#/media/Ficheiro:James_Gunn_headshoot_photo_(cropped).jpg',1),(7,'Ryan','Coogler','https://media.themoviedb.org/t/p/w600_and_h900_face/dux4DCDaL6c639DTXGiV7nm1wcN.jpg',1),(8,'Guillermo','del Toro','https://upload.wikimedia.org/wikipedia/commons/8/8f/Guillermo_Del_Toro_at_53rd_Saturn_Awards_2026-01.jpg',1),(9,'Mark','Neveldine','https://en.wikipedia.org/wiki/Mark_Neveldine#/media/File:Mark_Neveldine_2011.jpg',1),(10,'Brian','Taylor','https://media.themoviedb.org/t/p/w600_and_h900_face/1TXxgF48STiUb3F9cp1L5iEx5Pb.jpg',1),(11,'Baz','Luhrmann','https://upload.wikimedia.org/wikipedia/commons/9/9a/Baz_Luhrmann%2C_%2852123943853%29.jpg',1),(12,'Anthony','Russo','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStp3nCBV7dzKrcCcCb_sGEP5MiX1TWitGWRtyo7_2wbEtIHQFa-TOxDkSMQJZ7wFNP80WZpiSaO-yostp3SdssXHxL-FjC1Daj71-VHGE&s=10',1),(13,'Joe','Russo','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhgzOTpqORqEaNUGnyvXlmIV248V5dn3h29UPUXTS4UI7mXq_hivdj83oEIHdISD-yfMj4ceGqhRW6ZUyD7cOVq6zYfHRU_TWQyzs8TIo&s=10',1),(14,'Christopher','Nolan','https://upload.wikimedia.org/wikipedia/commons/9/95/Christopher_Nolan_Cannes_2018.jpg',1),(15,'Chad','Stahelski','https://upload.wikimedia.org/wikipedia/commons/0/09/Chad_Stahelski.jpg',1),(16,'Jon','Watts','https://upload.wikimedia.org/wikipedia/commons/2/26/Jon_Watts_by_Gage_Skidmore_2.jpg',1),(17,'Greta','Gerwig','https://upload.wikimedia.org/wikipedia/commons/4/48/Greta_Gerwig_at_the_2024_Cannes_Film_Festival_%28cropped%29.jpg',2),(18,'Tim','Miller','https://upload.wikimedia.org/wikipedia/commons/0/0c/Tim_Miller_by_Gage_Skidmore_2.jpg',1),(19,'Denis','Villeneuve','https://upload.wikimedia.org/wikipedia/commons/6/66/Denis_Villeneuve_Cannes_2018.jpg',1),(20,'Lana','Wachowski','https://media.themoviedb.org/t/p/w600_and_h900_face/4nE4ttPQBuw1virOz0LYT08c1Vm.jpg',2),(21,'Lilly ','Wachowski','https://media.themoviedb.org/t/p/w600_and_h900_face/rCScAjSpeKA19BLNR07MqNNeeTT.jpg',2),(22,'Maggie ','Kang','https://upload.wikimedia.org/wikipedia/commons/4/4e/Maggie_Kang_-_Kpop_Demon_Hunters.jpg',1),(23,'Chris  ','Appelhans','https://upload.wikimedia.org/wikipedia/commons/2/29/Chris_Appelhans_-_Kpop_Demon_Hunters.jpg',1),(24,'Frank','Nissen','imagem.jpg',3),(25,'Byron','Howard','imagem.jpg',3),(26,'Rich','Moore','imagem.jpg',3),(27,'ana','','imagem.jpg',3),(28,'Danny','DeVito','imagem.jpg',3);
/*!40000 ALTER TABLE `diretor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `diretor_pais`
--

DROP TABLE IF EXISTS `diretor_pais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `diretor_pais` (
  `id_diretor_pais` int NOT NULL AUTO_INCREMENT,
  `id_pais` int NOT NULL,
  `id_diretor` int NOT NULL,
  PRIMARY KEY (`id_diretor_pais`),
  KEY `id_pais` (`id_pais`),
  KEY `id_diretor` (`id_diretor`),
  CONSTRAINT `diretor_pais_ibfk_1` FOREIGN KEY (`id_pais`) REFERENCES `pais` (`id_pais`),
  CONSTRAINT `diretor_pais_ibfk_2` FOREIGN KEY (`id_diretor`) REFERENCES `diretor` (`id_diretor`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `diretor_pais`
--

LOCK TABLES `diretor_pais` WRITE;
/*!40000 ALTER TABLE `diretor_pais` DISABLE KEYS */;
INSERT INTO `diretor_pais` VALUES (1,1,1),(2,3,2),(3,1,3),(4,2,4),(5,1,5),(6,1,6),(7,1,7),(8,11,8),(9,1,9),(10,1,10),(11,16,11),(12,1,12),(13,1,13),(14,2,14),(15,1,15),(16,1,16),(17,1,17),(18,1,18),(19,4,19),(20,1,20),(21,1,21),(22,9,22),(23,1,23);
/*!40000 ALTER TABLE `diretor_pais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme`
--

DROP TABLE IF EXISTS `filme`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme` (
  `id_filme` int NOT NULL AUTO_INCREMENT,
  `titulo` varchar(255) NOT NULL,
  `id_produtora_principal` int DEFAULT NULL,
  `orcamento` decimal(15,2) DEFAULT NULL,
  `duracao` time DEFAULT NULL,
  `sinopse` longtext,
  `ano` int DEFAULT NULL,
  `poster` varchar(255) DEFAULT NULL,
  `istatus` enum('pendente','aprovado','rejeitado') NOT NULL DEFAULT 'pendente',
  `aprovado_por` int DEFAULT NULL,
  `data_aprovacao` datetime DEFAULT NULL,
  PRIMARY KEY (`id_filme`),
  KEY `id_produtora_principal` (`id_produtora_principal`),
  KEY `fk_filme_aprovador` (`aprovado_por`),
  CONSTRAINT `filme_ibfk_1` FOREIGN KEY (`id_produtora_principal`) REFERENCES `produtora` (`id_produtora`),
  CONSTRAINT `fk_filme_aprovador` FOREIGN KEY (`aprovado_por`) REFERENCES `usuario` (`id_usuario`)
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme`
--

LOCK TABLES `filme` WRITE;
/*!40000 ALTER TABLE `filme` DISABLE KEYS */;
INSERT INTO `filme` VALUES (1,'Crepúsculo',1,37000000.00,'02:02:00','Bella Swan has always been a little bit different. Never one to run with the crowd, Bella never cared about fitting in with the trendy girls at her Phoenix, Arizona high school. When her mother remarries and Bella chooses to live with her father in the rainy little town of Forks, Washington, she doesn\'t expect much of anything to change. But things do change when she meets the mysterious and dazzlingly beautiful Edward Cullen. For Edward is nothing like any boy she\'s ever met. He\'s nothing like anyone she\'s ever met, period. He\'s intelligent and witty, and he seems to see straight into her soul. In no time at all, they are swept up in a passionate and decidedly unorthodox romance - unorthodox because Edward really isn\'t like the other boys. He can run faster than a mountain lion. He can stop a moving car with his bare hands. Oh, and he hasn\'t aged since 1918. Like all vampires, he\'s immortal. That\'s right - vampire. But he doesn\'t have fangs - that\'s just in the movies. And he doesn\'t drink human blood, though Edward and his family are unique among vampires in that lifestyle choice. To Edward, Bella is that thing he has waited 90 years for - a soul mate. But the closer they get, the more Edward must struggle to resist the primal pull of her scent, which could send him into an uncontrollable frenzy. Somehow or other, they will have to manage their unmanageable love. But when unexpected visitors come to town and realize that there is a human among them Edward must fight to save Bella? A modern, visual, and visceral Romeo and Juliet story of the ultimate forbidden love affair - between vampire and mortal.',2008,'https://br.web.img2.acsta.net/medias/nmedia/18/87/02/32/19871201.jpg','aprovado',NULL,NULL),(2,'A Princesa Mononoke',2,20000000.00,'02:13:00','While protecting his village from rampaging boar-god/demon, a confident young warrior, Ashitaka, is stricken by a deadly curse. To save his life, he must journey to the forests of the west. Once there, he\'s embroiled in a fierce campaign that humans were waging on the forest. The ambitious Lady Eboshi and her loyal clan use their guns against the gods of the forest and a brave young woman, Princess Mononoke, who was raised by a wolf-god. Ashitaka sees the good in both sides and tries to stem the flood of blood. This is met by animosity by both sides as they each see him as supporting the enemy.',1997,'https://i0.wp.com/studioghibli.com.br/wp-content/uploads/2025/03/Poster-Princesa-Mononoke-IMAX-scaled.jpeg?resize=1080%2C1525&ssl=1','aprovado',NULL,NULL),(3,'Nosferatu',3,50000000.00,'02:12:00','Wisborg, Germany, 1838. Saddled by his superior with the urgent task of sealing a land deal, newlywed estate agent Thomas Hutter reluctantly abandons his worried wife, Ellen, in hopes of securing his position in the firm. However, the mesmerising sight of lustrous gold is a deadly trap; as the ambitious young realtor arrives at the mysterious Count Orlok\'s isolated castle in the Carpathian Alps, the ghastly embodiment of pure horror begins to haunt Ellen\'s unspoken nocturnal imaginings. With the light succumbing to darkness, who can ease the suffocating stranglehold of ancient evil? After all, few have gazed into the abyss and lived to tell the tale. Can willing sacrifice rid Wisborg of the Nosferatu?',2024,'https://m.media-amazon.com/images/I/715BLU5YPZL.jpg','aprovado',NULL,NULL),(4,'Hellboy',4,50000000.00,'02:01:00','Hellboy is a supernatural being who is the son of a fallen angel. He came to our world in 1944 as a result of a mystical ritual. The Occultists of the Third Reich had long tried to gain an advantage in the war, hoping to attract the ideal soldier to the ranks of the fascist army. Hellboy was exactly the one they needed, but they never managed to make their plans a reality. The demon from hell fell into the hands of Americans and began to serve them, protecting the world from mysterious threats. This time he is sent to England to meet face to face with Merlin\'s wife. Just a battle with the Blood Queen will lead to the end of the world, which the monster tried to avoid all his life',2019,'https://media.themoviedb.org/t/p/w300_and_h450_face/lmh8wXm6f3z7wcRqQ8NSXrB8tMQ.jpg','aprovado',NULL,NULL),(5,'The Batman',5,185000000.00,'02:56:00','Two years of nights have turned Bruce Wayne into a nocturnal animal. But as he continues to find his way as Gotham\'s dark knight, Bruce is forced into a game of cat and mouse with his biggest threat so far, a manic killer known as \'The Riddler\' who is filled with rage and determined to expose the corrupt system whilst picking off all of Gotham\'s key political figures. Working with both established and new allies, Bruce must track down the killer and see him brought to justice, while investigating his father\'s true legacy and questioning the effect that he has had on Gotham so far as \'The Batman.\'',2022,'https://media.themoviedb.org/t/p/w300_and_h450_face/wd7b4Nv9QBHDTIjc2m7sr0IUMoh.jpg','aprovado',NULL,NULL),(6,'Superman',6,225000000.00,'02:30:00','Set within a new DC universe. A few years into his heroics, Superman embarks on a personal quest to understand his Kryptonian heritage and mix it with his upbringing as mild mannered Clark Kent. But things get complicated when ruthless industrialist Lex Luthor frames Superman for an international incident and plans to put himself on top by bringing Superman down. Now with aid from Lois Lane, Jimmy Olsen and the Justice Gang, Superman must embrace his lineage and fully become the hero we deserve in order to stop Luthor\'s plot and save the world.',2025,'https://ingresso-a.akamaihd.net/b2b/production/uploads/articles-content/8923869c-f8a6-4258-ba74-4170bf7fb202.jpg','aprovado',NULL,NULL),(7,'Pecadores',7,90000000.00,'02:17:00','1930s. Brothers \'Smoke\' and \'Stack\' Moore return home to Mississippi after working for the Chicago Mafia. They buy a sawmill and a juke joint and use their experience as gangsters to ensure that their businesses flourish. Things appear to be going well but trouble has just hit town, trouble in supernatural form.',2025,'https://ingresso-a.akamaihd.net/prd/img/movie/pecadores/7f6c9699-002e-43a8-adb3-49d2055014fd.webp','aprovado',NULL,NULL),(8,'Frankenstein',8,120000000.00,'02:30:00','Oscar-winning director Guillermo del Toro adapts Mary Shelley\'s classic tale of Victor Frankenstein, a brilliant but egotistical scientist who brings a creature to life in a monstrous experiment that ultimately leads to the undoing of both the creator and his tragic creation.',2025,'https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2025/08/31180656/frankenstein-2025-poster-691x1024.jpg','aprovado',NULL,NULL),(9,'Adrenalina',9,12000000.00,'01:28:00','Poisoned by the potent and deadly mix of synthetic drugs called \'The Beijing Cocktail\' for getting in the way of the Triads, the tough-as-nails British hitman living in Los Angeles, Chev Chelios, wakes up with a terrible headache. With less than an hour to live, Chev will have to use all the help he can get from his doctor, and use every trick in the book, to consistently keep his heart rate up so that the adrenaline in his bloodstream staves off the effects of the deadly toxin. Now, his heart is pounding faster than any other human being, and as Chelios darts across the city\'s streets in search of an antidote and the arrogant criminal, Ricky Verona, to exact his revenge, he finds himself compelled to pick fights with no-nonsense drug dealers, murderous assassins, and an army of thugs. But, can Chelios stay alive long enough to protect those he loves, and make it through the day?',2006,'https://br.web.img3.acsta.net/medias/nmedia/18/86/97/09/19870658.jpg','aprovado',NULL,NULL),(10,'Moulin Rouge',10,50000000.00,'02:06:00','The year is 1899, and Christian, a young English writer, has come to Paris to follow the Bohemian revolution taking hold of the city\'s drug and prostitute infested underworld. And nowhere is the thrill of the underworld more alive than at the Moulin Rouge, a night club where the rich and poor men alike come to be entertained by the dancers, but things take a wicked turn for Christian as he starts a deadly love affair with the star courtesan of the club, Satine. But her affections are also coveted by the club\'s patron: the Duke. A dangerous love triangle ensues as Satine and Christian attempt to fight all odds to stay together but a force that not even love can conquer is taking its toll on Satine...',2001,'https://uauposters.com.br/media/catalog/product/3/4/346820211103-uau-posters-moulin-rouge-filmes.jpg','aprovado',NULL,NULL),(11,'Vingadores: Ultimato',11,356000000.00,'03:01:00','After the devastating events of Avengers: Infinity War (2018), the universe is in ruins due to the efforts of the Mad Titan, Thanos. With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos\'s actions and undo the chaos to the universe, no matter what consequences may be in store, and no matter who they face...',2019,'https://media.themoviedb.org/t/p/w300_and_h450_face/q6725aR8Zs4IwGMXzZT8aC8lh41.jpg','aprovado',NULL,NULL),(12,'Interestelar',12,165000000.00,'02:49:00','In the near future around the American Midwest, Cooper, an ex-science engineer and pilot, is tied to his farming land with his daughter Murph and son Tom. As devastating sandstorms ravage Earth\'s crops, the people of Earth realize their life here is coming to an end as food begins to run out. Eventually stumbling upon a N.A.S.A. base 6 hours from Cooper\'s home, he is asked to go on a daring mission with a few other scientists into a wormhole because of Cooper\'s scientific intellect and ability to pilot aircraft unlike the other crew members. In order to find a new home while Earth decays, Cooper must decide to either stay, or risk never seeing his children again in order to save the human race by finding another habitable planet.',2014,'https://br.web.img3.acsta.net/pictures/14/10/31/20/39/476171.jpg','aprovado',NULL,NULL),(13,'John Wick',13,20000000.00,'01:41:00','With the untimely death of his beloved wife still bitter in his mouth, John Wick, the expert former assassin, receives one final gift from her--a precious keepsake to help John find a new meaning in life now that she is gone. But when the arrogant Russian mob prince, Iosef Tarasov, and his men pay Wick a rather unwelcome visit to rob him of his prized 1969 Mustang and his wife\'s present, the legendary hitman will be forced to unearth his meticulously concealed identity. Blind with revenge, John will immediately unleash a carefully orchestrated maelstrom of destruction against the sophisticated kingpin, Viggo Tarasov, and his family, who are fully aware of his lethal capacity. Now, only blood can quench the boogeyman\'s thirst for retribution.',2014,'https://media.themoviedb.org/t/p/w300_and_h450_face/lBcQGk1ygGM2wYmpypFrPp0YohN.jpg','aprovado',NULL,NULL),(14,'O Castelo Animado',2,24000000.00,'01:59:00','With her country\'s peace constantly under threat, Sophie, a lively but unloved milliner, catches the attention of an unexpected defender. But as the wide-eyed damsel in distress crosses paths with handsome Howl, a talented young magician with excess emotional baggage, a fit of jealousy turns the hat maker\'s world upside down forever. Now, stained by the indelible mark of the wicked Witch of the Waste, Sophie must move mountains to break the pitiless spell, including facing her fears and the mysterious sorcerer. However, has anyone ever set foot in Howl\'s impenetrable home, a walking wonder powered by a fiery heart, and lived to tell the tale?',2004,'https://i.pinimg.com/474x/ec/f5/96/ecf596b4b836dba11873a07b12381088.jpg','aprovado',NULL,NULL),(15,'Homem-Aranha: Sem Volta Para Casa',11,200000000.00,'02:28:00','Peter Parker\'s secret identity is revealed to the entire world. Desperate for help, Peter turns to Doctor Strange to make the world forget that he is Spider-Man. The spell goes horribly wrong and shatters the multiverse, bringing in monstrous villains that could destroy the world.',2021,'https://cinecriticas.com.br/wp-content/uploads/2021/12/Cine1-12.jpg','aprovado',NULL,NULL),(16,'Barbie',6,145000000.00,'01:54:00','Barbie the Doll lives in bliss in the matriarchal society of Barbieland feeling good about her role in the world in the various iterations of Barbies over the years showing girls that play with her that they can be whatever and whoever they want. On the flip side, Ken, who also lives in Barbieland, is unnoticed except in relation to Barbie, which is however one step above any other doll in Barbieland, such as Allan. One day, Stereotypical Barbie begins to have feelings which she\'s never experienced which leads to her world seemingly falling apart. Weird Barbie determines that there is something happening in the real world with someone playing with her being unhappy leading to Stereotypical Barbie reluctantly heading to the real world to rectify what is happening with that person, she first needing to find this person. Much to Barbie\'s chagrin, the original Ken, Beach Ken, tags along with her to the real world in he needing to survive in her presence. Beyond their mission to find this person, Barbie and Ken will find the real world unlike anything they know in Barbieland, especially in it being a male dominated society. While Barbie still has to find out what\'s going on that made her come to the real world, Ken is finding a newfound control which he wants to bring back to Barbieland. If he is able to do so, the role of Barbie in the real world may be forever changed. On top of everything, executives at Mattel, primarily white men, discover that a \'real life\' Barbie and Ken doll have infiltrated the real world, their mission to capture the pair, but especially Barbie, to put them/her back in their/her place, namely in a manufacturer\'s sealed box.',2023,'https://uauposters.com.br/media/catalog/product/cache/1/thumbnail/800x930/9df78eab33525d08d6e5fb8d27136e95/4/5/454520230615-uau-posters-barbie-2023-filmes-1.jpg','aprovado',NULL,NULL),(17,'Deadpool',10,58000000.00,'01:48:00','This is the origin story of former Special Forces operative turned mercenary Wade Wilson, who after being subjected to a rogue experiment that leaves him with accelerated healing powers, adopts the alter ego Deadpool. Armed with his new abilities and a dark, twisted sense of humor, Deadpool hunts down the man who nearly destroyed his life',2016,'https://media.themoviedb.org/t/p/w300_and_h450_face/tekExNqal2kcHp8BKiHX5jjxK9J.jpg','aprovado',NULL,NULL),(18,'Duna',14,165000000.00,'02:35:00','A mythic and emotionally charged hero\'s journey, \'Dune\' tells the story of Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, who must travel to the most dangerous planet in the universe to ensure the future of his family and his people. As malevolent forces explode into conflict over the planet\'s exclusive supply of the most precious resource in existence-a commodity capable of unlocking humanity\'s greatest potential-only those who can conquer their fear will survive.',2021,'https://media.themoviedb.org/t/p/w300_and_h450_face/uzERcfV2rSHNhW5eViQiO9hNiA7.jpg','aprovado',NULL,NULL),(19,'Matrix',6,63000000.00,'02:16:00','Thomas A. Anderson is a man living two lives. By day he is an average computer programmer and by night a hacker known as Neo. Neo has always questioned his reality, but the truth is far beyond his imagination. Neo finds himself targeted by the police when he is contacted by Morpheus, a legendary computer hacker branded a terrorist by the government. As a rebel against the machines, Neo must confront the agents: super-powerful computer programs devoted to stopping Neo and the entire human rebellion.',1999,'https://media.themoviedb.org/t/p/w300_and_h450_face/lDqMDI3xpbB9UQRyeXfei0MXhqb.jpg','aprovado',NULL,NULL),(20,'KPop Demon Hunters',1,80000000.00,'01:45:00','A world-renowned K-Pop girl group balances their lives in the spotlight with their secret identities as bad-ass demon hunters, set against a colorful backdrop of fashion, food, style, and the most popular music movement of the current generation.',2025,'https://m.media-amazon.com/images/I/81Mtr7elTnL.jpg','aprovado',NULL,NULL),(21,'Toy Story',1,30000000.00,'01:21:00','Um boneco cowboy enfrenta mudanças quando um novo brinquedo chega ao quarto de Andy.',1995,'https://media.themoviedb.org/t/p/w300_and_h450_face/686F0CEPmI4ZXjFbWtIHQOBwnfI.jpg','aprovado',NULL,NULL),(22,'Oppenheimer',1,100000000.00,'03:00:00','A história do físico J. Robert Oppenheimer e seu papel no desenvolvimento da bomba atômica.',2023,'https://media.themoviedb.org/t/p/w300_and_h450_face/dUPQszWoRSE9FucJTbVp2bwEi9G.jpg','aprovado',NULL,NULL),(23,'Titanic',1,200000000.00,'03:14:00','Dois jovens de mundos diferentes se apaixonam durante a viagem do Titanic.',1997,'https://media.themoviedb.org/t/p/w300_and_h450_face/As0zX43h3w6kD2NS4uVHu9HKdEh.jpg','aprovado',NULL,NULL),(24,'Avatar',1,237000000.00,'02:42:00','Um ex-fuzileiro participa de uma missão em Pandora e conhece o povo Na’vi.',2009,'https://media.themoviedb.org/t/p/w300_and_h450_face/lRRMQhlOLM9xgvjKKFndOmptqKR.jpg','aprovado',NULL,NULL),(25,'Shrek',2,60000000.00,'01:30:00','Um ogro parte em uma aventura para recuperar seu pântano e conhece novos amigos.',2001,'https://media.themoviedb.org/t/p/w300_and_h450_face/wxeqfC221YMptRRdzxlijAh7q8l.jpg','aprovado',NULL,NULL),(26,'Procurando Nemo',2,94000000.00,'01:40:00','Um peixe-palhaço atravessa o oceano para encontrar seu filho desaparecido.',2003,'https://media.themoviedb.org/t/p/w300_and_h450_face/djbivExXSZb0sTO8uYaaQC5vMRM.jpg','aprovado',NULL,NULL),(27,'Coco',2,175000000.00,'01:45:00','Um jovem apaixonado por música visita a Terra dos Mortos e descobre segredos da família.',2017,'https://media.themoviedb.org/t/p/w300_and_h450_face/6oNm06TPz2vGiPc2I52oXW3JwPS.jpg','aprovado',NULL,NULL),(28,'Divertida Mente',2,175000000.00,'01:35:00','As emoções de uma menina tentam ajudá-la a lidar com mudanças em sua vida.',2015,'https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg','aprovado',NULL,NULL),(29,'Jurassic Park',1,63000000.00,'02:07:00','Visitantes de um parque de dinossauros enfrentam uma situação perigosa.',1993,'https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg','aprovado',NULL,NULL),(30,'Harry Potter e a Pedra Filosofal',1,125000000.00,'02:32:00','Um garoto descobre que é bruxo e começa seus estudos em uma escola de magia.',2001,'https://media.themoviedb.org/t/p/w300_and_h450_face/4rtsbE9aQ1qw4gv7yYwaNYfWFoS.jpg','aprovado',NULL,NULL),(37,'Aquaman',1,160000000.00,'02:23:00','Arthur Curry descobre sua origem e precisa assumir seu lugar como rei de Atlântida.',2018,'https://image.tmdb.org/t/p/w500/5Kg76ldv7VxeX9YlcQXiowHgdX6.jpg','aprovado',NULL,NULL),(38,'Homem de Ferro 2',1,200000000.00,'02:04:00','Tony Stark enfrenta novos inimigos e as consequências de revelar sua identidade como Homem de Ferro.',2010,'https://image.tmdb.org/t/p/w500/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg','aprovado',NULL,NULL),(39,'Zootopia 2',2,150000000.00,'01:48:00','Os heróis e policiais novatos Judy Hopps e Nick Wilde estão de volta para mais uma aventura extravagante pela grande metrópole animal de Zootopia. Em Zootopia 2, após desvendarem o maior caso da história da cidade, Judy e Nick são surpreendidos por uma ordem do Chefe Bogo: os dois detetives precisarão frequentar o programa de aconselhamento Parceiros em Crise. \n\nA união da dupla é colocada à prova quando surge um mistério ligado a um recém-chegado à cidade: o misterioso e venenoso réptil Gary De’Snake. Para encontrar as soluções para o caso envolvendo a víbora, Judy e Nick devem desvendar novas partes da cidade, sendo testados o tempo todo.',2025,'https://media.themoviedb.org/t/p/w300_and_h450_face/sOgzzmyHJ3uWjEU509AwrcXoE71.jpg','aprovado',NULL,NULL),(40,'A Bela e a Fera',1,160000000.00,'02:09:00','Belle se torna prisioneira de uma fera em um castelo encantado e descobre a humanidade por trás de sua aparência.',2017,'https://media.themoviedb.org/t/p/w300_and_h450_face/8JkXzfzwpZNZV72vSbG5c3Vn6Tt.jpg','aprovado',NULL,NULL),(41,'Coraline',2,60000000.00,'01:40:00','Uma menina encontra uma passagem para uma realidade alternativa que esconde um segredo assustador.',2009,'https://media.themoviedb.org/t/p/w300_and_h450_face/rranXmvqPT4NoXzmxhFtXr9nNYT.jpg','aprovado',NULL,NULL),(42,'Enrolados',2,260000000.00,'01:40:00','Rapunzel deixa a torre onde cresceu e parte em uma aventura para conhecer o mundo exterior.',2010,'https://media.themoviedb.org/t/p/w300_and_h450_face/wZzVkdnc0kw20lSJc13ZmgTPah3.jpg','aprovado',NULL,NULL),(43,'Antártida',1,40000000.00,'01:50:00','Uma equipe enfrenta condições extremas na Antártida enquanto investiga acontecimentos misteriosos em uma região isolada.',2025,'https://media.themoviedb.org/t/p/w300_and_h450_face/1XJSsj9viSxWjuUEhfGb4nkVxAU.jpg','aprovado',NULL,NULL),(44,'Encantada',1,85000000.00,'01:47:00','Uma princesa de um reino de contos de fadas vai parar em Nova York e descobre uma realidade diferente.',2007,'https://media.themoviedb.org/t/p/w300_and_h450_face/dv3I9Zhn6Y1CGDyyrNEX9KFFdXR.jpg','aprovado',NULL,NULL),(45,'Velozes e Furiosos 10',1,340000000.00,'02:21:00','Dom Toretto e sua família enfrentam um inimigo determinado a destruir tudo o que amam.',2023,'https://media.themoviedb.org/t/p/w300_and_h450_face/xNqt1Om0IlUhDOjZRCL5ewoazVV.jpg','aprovado',NULL,NULL),(46,'Branca de Neve',1,270000000.00,'01:49:00','Uma jovem princesa enfrenta uma rainha invejosa e encontra aliados na floresta.',2025,'https://media.themoviedb.org/t/p/w300_and_h450_face/mVCNoUc3d1XRAtxwhTdsTyhnnRO.jpg','aprovado',NULL,NULL),(47,'Cidade Perdida',1,68000000.00,'01:52:00','Uma escritora de romances de aventura é sequestrada e acaba envolvida em uma expedição perigosa.',2022,'https://media.themoviedb.org/t/p/w300_and_h450_face/x6Dn7yh9rfmPVj1jJGwxZGPHq04.jpg','aprovado',NULL,NULL),(48,'F1',1,200000000.00,'02:35:00','Um piloto veterano retorna às pistas para competir ao lado de um jovem talento da Fórmula 1.',2025,'https://media.themoviedb.org/t/p/w300_and_h450_face/fMcY5hpVZQ0cLKHvFM1mo6GrAr0.jpg','aprovado',NULL,NULL),(49,'Homem-Aranha - Um Novo Dia',2,150000000.00,'02:15:00','Peter Parker enfrenta uma nova fase de sua vida como Homem-Aranha.',2026,'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg','aprovado',NULL,NULL),(50,'Diário de Uma Paixão',1,29000000.00,'02:04:00','Um homem relembra a história de amor entre Noah e Allie, marcada por diferenças sociais e desafios.',2004,'https://media.themoviedb.org/t/p/w300_and_h450_face/hO6k34ZNDwWzgcnzFbqYf2Rjg5W.jpg','aprovado',NULL,NULL),(51,'A Fantástica Fábrica de Chocolate',1,150000000.00,'01:55:00','Charlie ganha a oportunidade de visitar a misteriosa fábrica de chocolate de Willy Wonka.',2005,'https://media.themoviedb.org/t/p/w300_and_h450_face/vSl1u0z4TCKL4VPVyr6KDtZibYT.jpg','aprovado',NULL,NULL),(52,'Verity',3,50000000.00,'02:00:00','Uma escritora aceita trabalhar nos livros de uma autora famosa e descobre segredos perturbadores.',2026,'https://media.themoviedb.org/t/p/w300_and_h450_face/6Qf3sylInJeyK0fFTfjprnGIXCF.jpg','aprovado',NULL,NULL),(53,'Gatto',2,100000000.00,'01:40:00','Uma aventura de animação acompanha um gato em uma jornada repleta de descobertas e encontros inesperados.',2027,'https://media.themoviedb.org/t/p/w300_and_h450_face/jPBZQwaKBc49p1RS05z3vIk58SU.jpg','aprovado',NULL,NULL),(54,'Só Por Uma Noite',3,10000000.00,'01:40:00','Uma noite inesperada muda os planos dos personagens e desencadeia uma sequência de acontecimentos.',2025,'https://media.themoviedb.org/t/p/w300_and_h450_face/61fSMjhMoBgoXvKOlz3AvMM6CHT.jpg','aprovado',NULL,NULL),(55,'Wish',2,200000000.00,'01:35:00','Asha faz um pedido às estrelas e descobre o poder de seus desejos para mudar seu reino.',2023,'https://media.themoviedb.org/t/p/w300_and_h450_face/temIXpcua7j5v4FipOxmzTfrB06.jpg','aprovado',NULL,NULL),(57,'Moana',2,150000000.00,'01:47:00','Uma jovem navegadora parte pelo oceano para salvar seu povo e encontra o semideus Maui.',2016,'https://media.themoviedb.org/t/p/w300_and_h450_face/qc2dFKo9q50ljkS06D2c5kmlAtP.jpg','aprovado',NULL,NULL),(58,'Resgate',1,65000000.00,'01:56:00','Um mercenário aceita uma missão perigosa para resgatar o filho sequestrado de um criminoso.',2020,'https://media.themoviedb.org/t/p/w300_and_h450_face/lOAHZU5yKJzyFzNw6m1SCeiYbmY.jpg','aprovado',NULL,NULL),(59,'Patrulha Canina',2,30000000.00,'01:26:00','A Patrulha Canina parte em uma aventura para proteger a cidade e enfrentar novos desafios.',2021,'https://media.themoviedb.org/t/p/w300_and_h450_face/cl3JWmv9HbSx43TDsYyUkABKV3M.jpg','aprovado',NULL,NULL),(60,'O Ursinho Pooh e o Efalante',NULL,20000000.00,'01:08:00','Um estrondo acorda todos os moradores da Floresta dos Cem Acres numa manhã. Assustados, Pooh, Tigrão, Guru e Leitão saem para descobrir o que está acontecendo. Sem conseguir muitas explicações, a turma resolve perguntar ao sabido Coelho o motivo do barulho inesperado. Logo, eles descobrem que o mais provável é que um Efalante tenha provocado o som.\n\nIntrigados com o tal Efalante, todos resolvem ir à caça de um, afinal Pooh e seus amigos nunca viram o animal. O único excluído da expedição é o jovem Guru, por ser muito pequeno. Quando todos partem para a aventura na floresta, o esperto Guru já está chegando próximo à área onde vivem os bichos. Logo, o canguru faz amizade com o Efalante Bolota, causando confusões com seus amigos e com a mãe do novo amigo.',2005,'https://image.tmdb.org/t/p/original/qHSFzewdx2pdX0B9oJWIRgXtG0T.jpg','aprovado',1,'2026-11-03 10:37:15'),(61,'Matilda',NULL,36000000.00,'01:38:00','Matilda Wormwood (Mara Wilson) é uma criança brilhante de apenas seis anos, que cresceu em meio a pais grosseiros e ignorantes. Seu pai Harry (Danny DeVito) trabalha como vendedor de carros, enquanto que sua mãe Zinnia (Rhea Perlman) é dona de casa. Ambos ignoram a filha, a ponto de esquecerem de matriculá-la na escola. Desta forma Matilda fica sempre em casa ou na livraria, onde costuma estimular sua imaginação. Após uma série de estranhos eventos ocorridos em casa, quando Matilda descobre que possui poderes mágicos, Harry resolve enviá-la à escola. \n\nO local é controlado com mão de ferro pela diretora Agatha Trunchbull (Pam Ferris), o que faz com que Matilda apenas se sinta bem ao lado da professora Honey (Embeth Davidtz), que tenta ajudá-la o máximo possível.',1997,'https://image.tmdb.org/t/p/original/anKGylXCQ8NUv41TusuxIxbA06i.jpg','aprovado',1,'2026-11-06 08:32:20');
/*!40000 ALTER TABLE `filme` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme_ator`
--

DROP TABLE IF EXISTS `filme_ator`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme_ator` (
  `id_filme_ator` int NOT NULL AUTO_INCREMENT,
  `id_filme` int NOT NULL,
  `id_ator` int NOT NULL,
  PRIMARY KEY (`id_filme_ator`),
  KEY `id_filme` (`id_filme`),
  KEY `id_ator` (`id_ator`),
  CONSTRAINT `filme_ator_ibfk_1` FOREIGN KEY (`id_filme`) REFERENCES `filme` (`id_filme`),
  CONSTRAINT `filme_ator_ibfk_2` FOREIGN KEY (`id_ator`) REFERENCES `ator` (`id_ator`)
) ENGINE=InnoDB AUTO_INCREMENT=74 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme_ator`
--

LOCK TABLES `filme_ator` WRITE;
/*!40000 ALTER TABLE `filme_ator` DISABLE KEYS */;
INSERT INTO `filme_ator` VALUES (1,1,1),(2,1,2),(3,1,3),(4,2,4),(5,2,5),(6,2,6),(7,3,7),(8,3,8),(9,3,9),(10,4,10),(11,4,11),(12,5,2),(13,5,12),(14,5,13),(15,6,14),(16,6,15),(17,6,16),(18,7,17),(19,7,18),(20,8,19),(21,8,20),(22,8,21),(23,9,22),(24,9,23),(25,10,24),(26,10,25),(27,11,26),(28,11,27),(29,11,28),(30,11,29),(31,11,30),(32,12,31),(33,12,32),(34,13,33),(35,13,34),(36,14,35),(37,14,36),(38,14,37),(39,15,38),(40,15,39),(41,15,40),(42,16,41),(43,16,42),(44,16,43),(45,17,44),(46,17,45),(47,18,46),(48,18,47),(49,18,19),(50,18,39),(51,19,33),(52,19,48),(53,19,49),(54,20,50),(55,20,51),(56,20,52);
/*!40000 ALTER TABLE `filme_ator` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme_categoria`
--

DROP TABLE IF EXISTS `filme_categoria`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme_categoria` (
  `id_filme_categoria` int NOT NULL AUTO_INCREMENT,
  `id_filme` int NOT NULL,
  `id_categoria` int NOT NULL,
  PRIMARY KEY (`id_filme_categoria`),
  KEY `id_filme` (`id_filme`),
  KEY `id_categoria` (`id_categoria`),
  CONSTRAINT `filme_categoria_ibfk_1` FOREIGN KEY (`id_filme`) REFERENCES `filme` (`id_filme`),
  CONSTRAINT `filme_categoria_ibfk_2` FOREIGN KEY (`id_categoria`) REFERENCES `categoria` (`id_categoria`)
) ENGINE=InnoDB AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme_categoria`
--

LOCK TABLES `filme_categoria` WRITE;
/*!40000 ALTER TABLE `filme_categoria` DISABLE KEYS */;
INSERT INTO `filme_categoria` VALUES (1,1,7),(2,1,12),(3,1,6),(4,2,7),(5,2,2),(6,2,3),(7,3,15),(8,3,8),(9,4,7),(10,4,1),(11,4,15),(12,5,1),(13,5,6),(14,5,11),(15,5,13),(16,6,1),(17,6,7),(18,6,13),(19,7,15),(20,7,7),(21,7,6),(22,8,15),(23,8,6),(24,8,8),(25,9,1),(26,9,5),(27,9,16),(28,10,6),(29,10,10),(30,10,12),(31,11,1),(32,11,2),(33,11,7),(34,11,13),(35,12,8),(36,12,2),(37,13,1),(38,13,14),(39,14,7),(40,14,3),(41,15,1),(42,15,2),(43,15,8),(44,15,13),(45,16,4),(46,16,7),(47,17,1),(48,17,4),(49,17,13),(50,18,8),(51,18,2),(52,19,1),(53,19,8),(54,20,3),(55,20,7),(56,20,10),(64,60,19);
/*!40000 ALTER TABLE `filme_categoria` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme_diretor`
--

DROP TABLE IF EXISTS `filme_diretor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme_diretor` (
  `id_filme_diretor` int NOT NULL AUTO_INCREMENT,
  `id_filme` int NOT NULL,
  `id_diretor` int NOT NULL,
  PRIMARY KEY (`id_filme_diretor`),
  KEY `id_filme` (`id_filme`),
  KEY `id_diretor` (`id_diretor`),
  CONSTRAINT `filme_diretor_ibfk_1` FOREIGN KEY (`id_filme`) REFERENCES `filme` (`id_filme`),
  CONSTRAINT `filme_diretor_ibfk_2` FOREIGN KEY (`id_diretor`) REFERENCES `diretor` (`id_diretor`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme_diretor`
--

LOCK TABLES `filme_diretor` WRITE;
/*!40000 ALTER TABLE `filme_diretor` DISABLE KEYS */;
INSERT INTO `filme_diretor` VALUES (1,1,1),(2,2,2),(3,3,3),(4,4,4),(5,5,5),(6,6,6),(7,7,7),(8,8,8),(9,9,9),(10,9,10),(11,10,11),(12,11,12),(13,11,13),(14,12,14),(15,13,15),(16,14,2),(17,15,16),(18,16,17),(19,17,18),(20,18,19),(21,19,20),(22,19,21),(23,20,22),(24,20,23),(27,39,27);
/*!40000 ALTER TABLE `filme_diretor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme_linguagem`
--

DROP TABLE IF EXISTS `filme_linguagem`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme_linguagem` (
  `id_filme_linguagem` int NOT NULL AUTO_INCREMENT,
  `id_filme` int NOT NULL,
  `id_linguagem` int NOT NULL,
  PRIMARY KEY (`id_filme_linguagem`),
  KEY `id_filme` (`id_filme`),
  KEY `id_linguagem` (`id_linguagem`),
  CONSTRAINT `filme_linguagem_ibfk_1` FOREIGN KEY (`id_filme`) REFERENCES `filme` (`id_filme`),
  CONSTRAINT `filme_linguagem_ibfk_2` FOREIGN KEY (`id_linguagem`) REFERENCES `linguagem` (`id_linguagem`)
) ENGINE=InnoDB AUTO_INCREMENT=75 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme_linguagem`
--

LOCK TABLES `filme_linguagem` WRITE;
/*!40000 ALTER TABLE `filme_linguagem` DISABLE KEYS */;
INSERT INTO `filme_linguagem` VALUES (1,1,1),(2,2,2),(3,3,1),(4,4,1),(5,5,1),(6,6,1),(7,7,1),(8,8,1),(9,9,1),(10,10,1),(11,11,1),(12,12,1),(13,13,1),(14,14,2),(15,15,1),(16,16,1),(17,17,1),(18,18,1),(19,18,4),(20,19,1),(21,20,5),(22,1,1),(23,2,2),(24,3,1),(25,3,7),(26,3,8),(27,3,9),(28,3,10),(29,3,11),(30,4,1),(31,4,5),(32,4,6),(33,4,11),(34,5,1),(35,5,5),(36,5,10),(37,5,1),(38,6,1),(39,7,1),(40,7,13),(41,8,1),(42,8,6),(43,8,4),(44,9,1),(45,9,5),(46,9,1),(47,10,1),(48,10,4),(49,10,5),(50,11,1),(51,11,2),(52,11,15),(53,11,11),(54,12,1),(55,13,1),(56,13,11),(57,13,16),(58,14,2),(59,15,1),(60,15,17),(61,16,1),(62,16,5),(63,17,1),(64,18,1),(65,18,18),(66,19,1),(67,20,1),(68,20,14);
/*!40000 ALTER TABLE `filme_linguagem` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme_pais`
--

DROP TABLE IF EXISTS `filme_pais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme_pais` (
  `id_filme_pais` int NOT NULL AUTO_INCREMENT,
  `id_filme` int NOT NULL,
  `id_pais` int NOT NULL,
  PRIMARY KEY (`id_filme_pais`),
  KEY `id_filme` (`id_filme`),
  KEY `id_pais` (`id_pais`),
  CONSTRAINT `filme_pais_ibfk_1` FOREIGN KEY (`id_filme`) REFERENCES `filme` (`id_filme`),
  CONSTRAINT `filme_pais_ibfk_2` FOREIGN KEY (`id_pais`) REFERENCES `pais` (`id_pais`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme_pais`
--

LOCK TABLES `filme_pais` WRITE;
/*!40000 ALTER TABLE `filme_pais` DISABLE KEYS */;
/*!40000 ALTER TABLE `filme_pais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `filme_produtora`
--

DROP TABLE IF EXISTS `filme_produtora`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `filme_produtora` (
  `id_filme_produtora` int NOT NULL AUTO_INCREMENT,
  `id_filme` int NOT NULL,
  `id_produtora` int NOT NULL,
  PRIMARY KEY (`id_filme_produtora`),
  KEY `id_filme` (`id_filme`),
  KEY `id_produtora` (`id_produtora`),
  CONSTRAINT `filme_produtora_ibfk_1` FOREIGN KEY (`id_filme`) REFERENCES `filme` (`id_filme`),
  CONSTRAINT `filme_produtora_ibfk_2` FOREIGN KEY (`id_produtora`) REFERENCES `produtora` (`id_produtora`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filme_produtora`
--

LOCK TABLES `filme_produtora` WRITE;
/*!40000 ALTER TABLE `filme_produtora` DISABLE KEYS */;
INSERT INTO `filme_produtora` VALUES (1,1,1),(2,2,2),(3,3,3),(4,4,4),(5,5,5),(6,6,6),(7,7,7),(8,8,8),(9,9,9),(10,10,10),(11,11,11),(12,12,12),(13,12,6),(14,13,13),(15,14,2),(16,15,11),(17,16,6),(18,17,10),(19,17,11),(20,18,14),(21,19,6),(22,20,15);
/*!40000 ALTER TABLE `filme_produtora` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `genero`
--

DROP TABLE IF EXISTS `genero`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `genero` (
  `id_genero` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  PRIMARY KEY (`id_genero`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `genero`
--

LOCK TABLES `genero` WRITE;
/*!40000 ALTER TABLE `genero` DISABLE KEYS */;
INSERT INTO `genero` VALUES (1,'Masculino'),(2,'Feminino'),(3,'Não-binario');
/*!40000 ALTER TABLE `genero` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `linguagem`
--

DROP TABLE IF EXISTS `linguagem`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `linguagem` (
  `id_linguagem` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  PRIMARY KEY (`id_linguagem`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `linguagem`
--

LOCK TABLES `linguagem` WRITE;
/*!40000 ALTER TABLE `linguagem` DISABLE KEYS */;
INSERT INTO `linguagem` VALUES (1,'Inglês'),(2,'Japonês'),(3,'Português'),(4,'Francês'),(5,'Espanhol'),(6,'Dinamarquês'),(7,'Romeno'),(8,'Romani'),(9,'Russo'),(10,'Latim'),(11,'Alemão'),(12,'Italiano'),(13,'Chines'),(14,'Coreano'),(15,'Xhosa'),(16,'Húngaro'),(17,'Tagalo'),(18,'Mandarim');
/*!40000 ALTER TABLE `linguagem` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pais`
--

DROP TABLE IF EXISTS `pais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pais` (
  `id_pais` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  PRIMARY KEY (`id_pais`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pais`
--

LOCK TABLES `pais` WRITE;
/*!40000 ALTER TABLE `pais` DISABLE KEYS */;
INSERT INTO `pais` VALUES (1,'Estados Unidos'),(2,'Reino Unido'),(3,'Japão'),(4,'Canadá'),(5,'França'),(6,'Alemanha'),(7,'Brasil'),(8,'Nova Zelândia'),(9,'Coreia do Sul'),(10,'Espanha'),(11,'México'),(12,'Chile'),(13,'Italia'),(14,'Suécia'),(15,'Ucrânia'),(16,'Austrália'),(17,'Guatemala');
/*!40000 ALTER TABLE `pais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtora`
--

DROP TABLE IF EXISTS `produtora`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtora` (
  `id_produtora` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  PRIMARY KEY (`id_produtora`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtora`
--

LOCK TABLES `produtora` WRITE;
/*!40000 ALTER TABLE `produtora` DISABLE KEYS */;
INSERT INTO `produtora` VALUES (1,'Summit Entertainment'),(2,'Studio Ghibli'),(3,'Regency Enterprises'),(4,'Millenium Films'),(5,'6th & Idaho'),(6,'Warner Bros.'),(7,'Proximity Media'),(8,'Netflix'),(9,'Lakeshore Entertainment'),(10,'20th Century Fox'),(11,'Marvel Studios'),(12,'Paramount Pictures'),(13,'Thunder Road Pictures'),(14,'Legendary Pictures'),(15,'Sony Pictures Animation'),(16,'Animação'),(17,'Infantil'),(18,'Aventura'),(19,'haethaeth'),(20,'Animação, Aventura, Infantil'),(21,'Jersey Films');
/*!40000 ALTER TABLE `produtora` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtora_pais`
--

DROP TABLE IF EXISTS `produtora_pais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtora_pais` (
  `id_produtora_pais` int NOT NULL AUTO_INCREMENT,
  `id_produtora` int NOT NULL,
  `id_pais` int NOT NULL,
  PRIMARY KEY (`id_produtora_pais`),
  KEY `id_produtora` (`id_produtora`),
  KEY `id_pais` (`id_pais`),
  CONSTRAINT `produtora_pais_ibfk_1` FOREIGN KEY (`id_produtora`) REFERENCES `produtora` (`id_produtora`),
  CONSTRAINT `produtora_pais_ibfk_2` FOREIGN KEY (`id_pais`) REFERENCES `pais` (`id_pais`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtora_pais`
--

LOCK TABLES `produtora_pais` WRITE;
/*!40000 ALTER TABLE `produtora_pais` DISABLE KEYS */;
INSERT INTO `produtora_pais` VALUES (1,1,1),(2,2,3),(3,3,1),(4,4,1),(5,5,1),(6,6,1),(7,7,1),(8,8,1),(9,9,1),(10,10,1),(11,11,1),(12,12,1),(13,13,1),(14,14,1),(15,15,1);
/*!40000 ALTER TABLE `produtora_pais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `sobrenome` varchar(255) DEFAULT NULL,
  `apelido` varchar(100) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `data_nascimento` date DEFAULT NULL,
  `foto` varchar(500) DEFAULT NULL,
  `role` enum('admin','user') NOT NULL DEFAULT 'user',
  `data_criacao` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,'mariany','morais','mari','admin@example.com','8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918','1995-03-18','avatar6.png','admin','2026-09-30 08:47:02'),(2,'mariany','morais','mari','usuario@gmail.com','04f8996da763b7a969b1028ee3007569eaf3a635486ddab211d512c85b9df8fb','1995-03-18','imagem','user','2026-09-30 08:47:02'),(3,'Ana','Leite','analeite','ana@gmail.com','a5a965ad9a654bc5cc086c47196cb0707180de605b762cc097639035cc864d49','2008-01-14',NULL,'user','2026-10-21 08:44:44');
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'filme_ana'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-04 11:27:38
