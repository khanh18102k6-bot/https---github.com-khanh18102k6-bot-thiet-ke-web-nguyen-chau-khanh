// Chọn các form
const formLogin = document.querySelector('#form_login');
const formRegister = document.querySelector('#form_register');

// Form Đăng Nhập Inputs
const loginUsernameInput = document.querySelector('#login_username');
const loginPasswordInput = document.querySelector('#login_password');

// Form Đăng Ký Inputs
const registerUsernameInput = document.querySelector('#register_username');
const registerEmailInput = document.querySelector('#register_email');
const registerPhoneInput = document.querySelector('#register_phone');
const registerPasswordInput = document.querySelector('#register_password');
const registerConfirmPasswordInput = document.querySelector('#register_confirm_password');

// Nút chuyển đổi form
const toRegisterBtn = document.querySelector('#to_register');
const toLoginBtn = document.querySelector('#to_login');

// Toggle chuyển đổi form Đăng nhập / Đăng ký
if (toRegisterBtn && toLoginBtn && formLogin && formRegister) {
    toRegisterBtn.addEventListener('click', function (e) {
        e.preventDefault();
        formLogin.classList.add('hidden');
        formRegister.classList.remove('hidden');
        clearAllErrors();
    });

    toLoginBtn.addEventListener('click', function (e) {
        e.preventDefault();
        formRegister.classList.add('hidden');
        formLogin.classList.remove('hidden');
        clearAllErrors();
    });
}

// Hàm hiển thị lỗi
function showError(input, message) {
    const parent = input.parentElement;
    parent.classList.add('error');
    const small = parent.querySelector('small');
    if (small) {
        small.innerHTML = message;
    }
}

// Hàm xóa lỗi
function showSuccess(input) {
    const parent = input.parentElement;
    parent.classList.remove('error');
    const small = parent.querySelector('small');
    if (small) {
        small.innerHTML = '';
    }
}

// Hàm xóa sạch tất cả các lỗi hiển thị trên form
function clearAllErrors() {
    document.querySelectorAll('.form-control').forEach(control => {
        control.classList.remove('error');
        const small = control.querySelector('small');
        if (small) {
            small.innerHTML = '';
        }
    });
}

// Hàm kiểm tra các ô nhập liệu trống
function checkEmpty(inputs) {
    let hasEmpty = false;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'Trường này không được để trống!');
            hasEmpty = true;
        } else {
            showSuccess(input);
        }
    });
    return hasEmpty;
}

// Logic gửi Đăng nhập
if (formLogin) {
    formLogin.addEventListener('submit', function (e) {
        e.preventDefault();

        // 1. Kiểm tra trống
        const isAnyEmpty = checkEmpty([loginUsernameInput, loginPasswordInput]);
        if (isAnyEmpty) return;

        // 2. Chuẩn bị gửi dữ liệu
        const formData = new FormData();
        formData.append('username', loginUsernameInput.value.trim());
        formData.append('password', loginPasswordInput.value);

        fetch('login.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Đăng nhập thành công -> Lưu username và về trang chủ
                localStorage.setItem('loggedInUser', data.username);
                alert('Đăng nhập thành công!');
                window.location.href = 'viduj.html';
            } else {
                alert(data.message);
                showError(loginPasswordInput, data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Đã xảy ra lỗi kết nối với máy chủ!');
        });
    });
}

// Logic gửi Đăng ký
if (formRegister) {
    formRegister.addEventListener('submit', function (e) {
        e.preventDefault();

        // 1. Kiểm tra trống
        const isAnyEmpty = checkEmpty([
            registerUsernameInput,
            registerEmailInput,
            registerPhoneInput,
            registerPasswordInput,
            registerConfirmPasswordInput
        ]);
        if (isAnyEmpty) return;

        // 2. Validate độ dài username (ít nhất 3 ký tự)
        if (registerUsernameInput.value.trim().length < 3) {
            showError(registerUsernameInput, 'Tên tài khoản phải có ít nhất 3 ký tự!');
            return;
        }

        // 3. Validate độ dài mật khẩu (ít nhất 6 ký tự để đảm bảo mật)
        if (registerPasswordInput.value.length < 6) {
            showError(registerPasswordInput, 'Mật khẩu phải có ít nhất 6 ký tự!');
            return;
        }

        // 4. Kiểm tra mật khẩu khớp nhau
        if (registerPasswordInput.value !== registerConfirmPasswordInput.value) {
            showError(registerConfirmPasswordInput, 'Mật khẩu xác nhận không trùng khớp!');
            return;
        }

        // 5. Chuẩn bị gửi dữ liệu đăng ký
        const formData = new FormData();
        formData.append('username', registerUsernameInput.value.trim());
        formData.append('email', registerEmailInput.value.trim());
        formData.append('phone', registerPhoneInput.value.trim());
        formData.append('password', registerPasswordInput.value);
        formData.append('confirm_password', registerConfirmPasswordInput.value);

        fetch('register.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                // Đăng ký thành công -> Quay về form đăng nhập
                formRegister.classList.add('hidden');
                formLogin.classList.remove('hidden');
                formRegister.reset();
                clearAllErrors();
            } else {
                alert(data.message);
                if (data.message.includes('Tên tài khoản')) {
                    showError(registerUsernameInput, data.message);
                } else if (data.message.includes('Email')) {
                    showError(registerEmailInput, data.message);
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Đã xảy ra lỗi kết nối với máy chủ!');
        });
    });
}