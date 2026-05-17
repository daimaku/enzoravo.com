<?php 
  class cliente {
    // DB stuff
    private $conn;
    private $table = 'clientes';

    // Post Properties
    public $cliente_id;
    public $nombre;
    public $direccion;
    public $telefono;
    public $edad;
    public $fecha_creacion;
    public $mail;

    // Constructor with DB
    public function __construct($db) {
      $this->conn = $db;
    }

    // Get Posts
    public function readAll() {
      // Create query
      $query = 'SELECT * FROM ' . $this->table . ' ORDER BY cliente_id ASC';
      
      // Prepare statement
      $stmt = $this->conn->prepare($query);

      // Execute query
      $stmt->execute();

      return $stmt;
    }

    // Get Single Post
    public function read_single() {
          // Create query
          $query = 'SELECT * FROM ' . $this->table . ' WHERE cliente_id = ?';

          // Prepare statement
          $stmt = $this->conn->prepare($query);

          // Bind ID
          $stmt->bindParam(1, $this->cliente_id);

          // Execute query
          $stmt->execute();

          $row = $stmt->fetch(PDO::FETCH_ASSOC);

          // Set properties
          $this->nombre = $row['nombre'];
          $this->direccion = $row['direccion'];
          $this->telefono = $row['telefono'];
          $this->edad = $row['edad'];
          $this->fecha_creacion = $row['fecha_creacion'];
          $this->mail = $row['mail'];
    }

    // Create Post
    public function create() {
          // Create query
          $query = 'INSERT INTO ' . $this->table . ' SET nombre = :nombre, direccion = :direccion, telefono = :telefono, edad = :edad, fecha_creacion = :fecha_creacion, mail = :mail';

          // Prepare statement
          $stmt = $this->conn->prepare($query);

          // Clean data
          $this->nombre = htmlspecialchars(strip_tags($this->nombre));
          $this->direccion = htmlspecialchars(strip_tags($this->direccion));
          $this->telefono = htmlspecialchars(strip_tags($this->telefono));
          $this->edad = htmlspecialchars(strip_tags($this->edad));
          $this->fecha_creacion = htmlspecialchars(strip_tags($this->fecha_creacion));
          $this->mail = htmlspecialchars(strip_tags($this->mail));

          // Bind data
          $stmt->bindParam(':nombre', $this->nombre);
          $stmt->bindParam(':direccion', $this->direccion);
          $stmt->bindParam(':telefono', $this->telefono);
          $stmt->bindParam(':edad', $this->edad);
          $stmt->bindParam(':fecha_creacion', $this->fecha_creacion);
          $stmt->bindParam(':mail', $this->mail);

          // Execute query
          if($stmt->execute()) {
            return true;
      }

      // Print error if something goes wrong
      printf("Error: %s.\n", $stmt->error);

      return false;
    }

    // Update Post
    public function update() {
          // Create query
          $query = 'UPDATE ' . $this->table . '
                                SET nombre = :nombre, direccion = :direccion, telefono = :telefono, edad = :edad, fecha_creacion = :fecha_creacion, mail = :mail
                                WHERE cliente_id = :cliente_id';

          // Prepare statement
          $stmt = $this->conn->prepare($query);

          // Clean data
          $this->nombre = htmlspecialchars(strip_tags($this->nombre));
          $this->direccion = htmlspecialchars(strip_tags($this->direccion));
          $this->telefono = htmlspecialchars(strip_tags($this->telefono));
          $this->edad = htmlspecialchars(strip_tags($this->edad));
          $this->fecha_creacion = htmlspecialchars(strip_tags($this->fecha_creacion));
          $this->mail = htmlspecialchars(strip_tags($this->mail));
          $this->cliente_id = htmlspecialchars(strip_tags($this->cliente_id));

          // Bind data
          $stmt->bindParam(':nombre', $this->nombre);
          $stmt->bindParam(':direccion', $this->direccion);
          $stmt->bindParam(':telefono', $this->telefono);
          $stmt->bindParam(':edad', $this->edad);
          $stmt->bindParam(':fecha_creacion', $this->fecha_creacion);
          $stmt->bindParam(':mail', $this->mail);
          $stmt->bindParam(':cliente_id', $this->cliente_id);

          // Execute query
          if($stmt->execute()) {
            return true;
          }

          // Print error if something goes wrong
          printf("Error: %s.\n", $stmt->error);

          return false;
    }

    // Delete Post
    public function delete() {
          // Create query
          $query = 'DELETE FROM ' . $this->table . ' WHERE cliente_id = :cliente_id';

          // Prepare statement
          $stmt = $this->conn->prepare($query);

          // Clean data
          $this->cliente_id = htmlspecialchars(strip_tags($this->cliente_id));

          // Bind data
          $stmt->bindParam(':cliente_id', $this->cliente_id);

          // Execute query
          if($stmt->execute()) {
            return true;
          }

          // Print error if something goes wrong
          printf("Error: %s.\n", $stmt->error);

          return false;
    }
    
  }