<?php
    header("Access-Control-Allow-Origin: *");
    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Methods: POST");
    header("Access-Control-Max-Age: 3600");
    header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
    
    include_once '../config/database.php';
    include_once '../class/pelicula.php';
    
    $database = new Database();
    $db = $database->getConnection();
    
    $item = new pelicula($db);
    
    $data = json_decode(file_get_contents("php://input"));
    
    $item->id_pelicula = $data->id_pelicula;
    
    // pelicula values
    $item->titulo = $data->titulo;
    $item->censura = $data->censura;
    $item->ano = $data->ano;
    $item->duracion = $data->duracion;
    $item->calidad = $data->calidad;
    
    echo json_encode($item->updatePelicula());
?>