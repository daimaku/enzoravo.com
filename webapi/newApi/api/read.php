<?php
    header("Access-Control-Allow-Origin: *");
    header("Content-Type: application/json; charset=UTF-8");
    
    include_once '../config/database.php';
    include_once '../class/pelicula.php';

    $database = new Database();
    $db = $database->getConnection();

    $items = new pelicula($db);

    $stmt = $items->getPeliculas();
    $itemCount = $stmt->rowCount();

    if($itemCount > 0){
        
        $peliculaArr = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)){
            extract($row);
            $pelicula_item = array(
                "id_pelicula" => $id_pelicula,
                "titulo" => $titulo,
                "censura" => $censura,
                "ano" => $ano,
                "duracion" => $duracion,
                "calidad" => $calidad
            );
            array_push($peliculaArr, $pelicula_item);
        }
        echo json_encode($peliculaArr);
        http_response_code(200);
    }

    else{
        http_response_code(404);
        echo json_encode(
            array("message" => "No record found.")
        );
    }
?>