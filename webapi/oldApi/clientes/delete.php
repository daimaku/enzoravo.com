<?php 
  // Headers
  header('Access-Control-Allow-Origin: *');
  header('Content-Type: application/json');
  header('Access-Control-Allow-Methods: DELETE');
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

  // Delete post
  if($cliente->delete()) {
    echo json_encode($cliente);
  } else {
    echo json_encode(
      array('message' => 'Cliente no pudo ser Borrado')
    );
  }