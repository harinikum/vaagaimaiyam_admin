<?php
session_start();
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
$authenticated = isset($_SESSION['user']);
header('Content-Type: application/json');
echo json_encode(['authenticated' => $authenticated]);
?>
