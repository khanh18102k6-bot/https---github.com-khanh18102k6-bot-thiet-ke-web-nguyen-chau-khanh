<?php
$host = 'localhost';
$dbname = 'giadungnhanh_db'; // Thay bằng tên CSDL của bạn
$username = 'root';   // Tên user MySQL
$password = '';       // Mật khẩu MySQL

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    // Thiết lập chế độ báo lỗi
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Lỗi kết nối CSDL: " . $e->getMessage());
} 
?>