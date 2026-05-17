<?php 
  // Headers
  header('Access-Control-Allow-Origin: *');
  header('Content-Type: application/json');
  header('Access-Control-Allow-Methods: POST');
  header('Access-Control-Allow-Headers: Access-Control-Allow-Headers,Content-Type,Access-Control-Allow-Methods, Authorization, X-Requested-With');

  include_once '../config/database.php';
  include_once '../models/cliente.php';

  // Instantiate DB & connect
  $database = new Database();
  $db = $database->connect();

  // Instantiate cliente object
  $cliente = new cliente($db);
  
  // Get raw posted data
  $data = json_decode(file_get_contents("php://input"));

  foreach($data as $c)
  {
        $cliente->nombre = $c->nombre;
        $cliente->direccion = $c->direccion;
        $cliente->telefono = $c->telefono;
        $cliente->edad = $c->edad;
        $cliente->fecha_creacion = $c->fecha_creacion;
        $cliente->mail = $c->mail;
        $cliente->create();
  }
  

  // mensaje de salida
  echo json_encode(
      array('message' => 'La Lista de cliente fue agregada correctamente')
    );
  