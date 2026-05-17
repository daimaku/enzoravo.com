<?php 
    class Database {
        private $host = "localhost";
        private $database_name = "enzoravo_peliculas";
        private $username = "enzoravo_pelicula";
        private $password = "Z-IE3i!kfCjQ";

        public $conn;

        public function getConnection(){
            $this->conn = null;
            try{
                $this->conn = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->database_name, $this->username, $this->password);
                $this->conn->exec("set names utf8");
            }catch(PDOException $exception){
                echo "Database could not be connected: " . $exception->getMessage();
            }
            return $this->conn;
        }
    }  
?>