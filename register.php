<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $password = $_POST['password'] ?? '';
    $confirm_password = $_POST['confirm_password'] ?? '';

    // Kiểm tra thông tin đầy đủ
    if (empty($username) || empty($email) || empty($phone) || empty($password) || empty($confirm_password)) {
        echo json_encode(['success' => false, 'message' => 'Vui lòng điền đầy đủ các thông tin đăng ký!']);
        exit;
    }

    // Kiểm tra mật khẩu khớp nhau
    if ($password !== $confirm_password) {
        echo json_encode(['success' => false, 'message' => 'Mật khẩu xác nhận không khớp!']);
        exit;
    }

    try {
        // Kiểm tra xem Username hoặc Email đã tồn tại chưa
        $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
        $stmt->execute([$username, $email]);
        if ($stmt->fetch()) {
            echo json_encode(['success' => false, 'message' => 'Tên tài khoản hoặc Email đã được sử dụng!']);
            exit;
        }

        // Thêm tài khoản mới vào CSDL (Mật khẩu lưu dạng text thuần theo cơ cấu sẵn có)
        $stmt = $pdo->prepare("INSERT INTO users (username, password, email, phone) VALUES (?, ?, ?, ?)");
        $stmt->execute([$username, $password, $email, $phone]);

        echo json_encode(['success' => true, 'message' => 'Đăng ký tài khoản thành công!']);
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Lỗi kết nối hoặc xử lý cơ sở dữ liệu: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Phương thức yêu cầu không hợp lệ!']);
}
?>
