<?php 
  // Headers
  header('Access-Control-Allow-Origin: *');
  header('Content-Type: application/json');
  header('Access-Control-Allow-Methods: PUT');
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

  // Set ID to update
  $cliente->cliente_id = $data->cliente_id;

  $cliente->nombre = $data->nombre;
  $cliente->direccion = $data->direccion;
  $cliente->telefono = $data->telefono;
  $cliente->edad = $data->edad;
  $cliente->fecha_creacion = $data->fecha_creacion;
  $cliente->mail = $data->mail;

  // Update post
  if($cliente->update()) {
    echo json_encode($cliente);
  } else {
    echo json_encode(
      array('message' => 'No se pudo actualizar el cliente')
    );
  }