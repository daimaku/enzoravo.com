<?php
    class pelicula{

        // Connection
        private $conn;

        // Table
        private $db_table = "peliculas";

        // Columns
        public $id_pelicula;
        public $titulo;
        public $censura;
        public $ano;
        public $duracion;
        public $calidad;

        // Db connection
        public function __construct($db){
            $this->conn = $db;
        }

        // GET ALL
        public function getPeliculas(){
            $sqlQuery = "SELECT id_pelicula, titulo, censura, ano, duracion, calidad FROM " . $this->db_table . "";
            $stmt = $this->conn->prepare($sqlQuery);
            $stmt->execute();
            return $stmt;
        }

        // CREATE
        public function createPeliculas(){
            $sqlQuery = "INSERT INTO
                        ". $this->db_table ."
                    SET
                        titulo = :titulo, 
                        censura = :censura, 
                        ano = :ano, 
                        duracion = :duracion, 
                        calidad = :calidad";
        
            $stmt = $this->conn->prepare($sqlQuery);
        
            // sanitize
            $this->titulo=htmlspecialchars(strip_tags($this->titulo));
            $this->censura=htmlspecialchars(strip_tags($this->censura));
            $this->ano=htmlspecialchars(strip_tags($this->ano));
            $this->duracion=htmlspecialchars(strip_tags($this->duracion));
            $this->calidad=htmlspecialchars(strip_tags($this->calidad));
        
            // bind data
            $stmt->bindParam(":titulo", $this->titulo);
            $stmt->bindParam(":censura", $this->censura);
            $stmt->bindParam(":ano", $this->ano);
            $stmt->bindParam(":duracion", $this->duracion);
            $stmt->bindParam(":calidad", $this->calidad);
        
            if($stmt->execute()){
               //lo busco para retornar la entidad junto con el codigo que se creo
               $this->getPeliculabyTitle();
               return $this;
            }
            //no pude grabar, regreso null            
            return null;
        }

        // get single movie by id_pelicula
        public function getSinglePelicula(){
            $sqlQuery = "SELECT
                        id_pelicula, 
                        titulo, 
                        censura, 
                        ano, 
                        duracion, 
                        calidad
                      FROM
                        ". $this->db_table ."
                    WHERE 
                       id_pelicula = ". $this->id_pelicula;

            $stmt = $this->conn->prepare($sqlQuery);

            $stmt->execute();

            $dataRow = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $this->id_pelicula = $dataRow['id_pelicula'];
            $this->titulo = $dataRow['titulo'];
            $this->censura = $dataRow['censura'];
            $this->ano = $dataRow['ano'];
            $this->duracion = $dataRow['duracion'];
            $this->calidad = $dataRow['calidad'];
        }        

        // get single movie by title
        public function getPeliculabyTitle(){
            $sqlQuery = "SELECT
                        id_pelicula, 
                        titulo, 
                        censura, 
                        ano, 
                        duracion, 
                        calidad
                      FROM
                        ". $this->db_table ."
                    WHERE 
                       titulo = '".$this->titulo."' 
                    LIMIT 0,1";

            $stmt = $this->conn->prepare($sqlQuery);

            $stmt->execute();

            $dataRow = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $this->id_pelicula = $dataRow['id_pelicula'];
            $this->titulo = $dataRow['titulo'];
            $this->censura = $dataRow['censura'];
            $this->ano = $dataRow['ano'];
            $this->duracion = $dataRow['duracion'];
            $this->calidad = $dataRow['calidad'];
        }       

        // UPDATE by id_pelicula
        public function updatePelicula(){
            $sqlQuery = "UPDATE
                        ". $this->db_table ."
                    SET
                        titulo = :titulo, 
                        censura = :censura, 
                        ano = :ano, 
                        duracion = :duracion, 
                        calidad = :calidad
                    WHERE 
                        id_pelicula =". $this->id_pelicula ;
        
            $stmt = $this->conn->prepare($sqlQuery);
        
            $this->titulo=htmlspecialchars(strip_tags($this->titulo));
            $this->censura=htmlspecialchars(strip_tags($this->censura));
            $this->ano=htmlspecialchars(strip_tags($this->ano));
            $this->duracion=htmlspecialchars(strip_tags($this->duracion));
            $this->calidad=htmlspecialchars(strip_tags($this->calidad));
        
            // bind data
            $stmt->bindParam(":titulo", $this->titulo);
            $stmt->bindParam(":censura", $this->censura);
            $stmt->bindParam(":ano", $this->ano);
            $stmt->bindParam(":duracion", $this->duracion);
            $stmt->bindParam(":calidad", $this->calidad);
        
            if($stmt->execute()){
               return $this;
            }
            return null;
        }

        // DELETE by id_pelicula
        function deletePelicula(){
            $sqlQuery = "DELETE FROM " . $this->db_table . " WHERE id_pelicula = ?";
            $stmt = $this->conn->prepare($sqlQuery);
        
            $this->pelicula_guid=htmlspecialchars(strip_tags($this->id_pelicula));
        
            $stmt->bindParam(1, $this->id_pelicula);
        
            if($stmt->execute()){
                return true;
            }
            return false;
        }

    }
?>

