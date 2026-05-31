// HÀM KHỞI TẠO TIẾNG VIỆT CÓ DẤU CHO HEADER VÀ CHECK ĐĂNG NHẬP
function initializeHeader() {
  const accountEl = document.querySelector('.right .login .account');
  const giohangEl = document.querySelector('.right .cart .giohang');

  // 1. Chuyển đổi "tai khoan" và "gio hang" sang Tiếng Việt có dấu đầy đủ trong HTML
  if (accountEl) {
    if (accountEl.innerHTML.trim() === 'tai khoan') {
      accountEl.innerHTML = 'Tài khoản';
    }
  }
  if (giohangEl) {
    // Nếu có chứa (span số lượng sản phẩm), ta giữ lại span và đổi phần chữ còn lại
    if (giohangEl.innerHTML.includes('gio hang')) {
      const spanCount = giohangEl.querySelector('span');
      if (spanCount) {
        // Ví dụ: gio hang (<span id="text13">0</span>) -> Giỏ hàng (<span id="text13">0</span>)
        giohangEl.innerHTML = giohangEl.innerHTML.replace('gio hang', 'Giỏ hàng');
      } else {
        giohangEl.innerHTML = 'Giỏ hàng';
      }
    }
  }

  // 2. Kiểm tra phiên đăng nhập từ localStorage
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser && accountEl) {
    // Thay đổi chữ Tài khoản thành Username kèm nút Đăng xuất nhỏ
    accountEl.innerHTML = `${loggedInUser} <span style="font-size: 11px; color: #ff3333; margin-left: 6px; cursor: pointer; text-decoration: underline;" id="logout_btn">(Đăng xuất)</span>`;
    
    // Nếu là thẻ a, hủy href trỏ đi
    if (accountEl.tagName === 'A') {
      accountEl.removeAttribute('href');
      accountEl.style.cursor = 'default';
    }

    const logoutBtn = document.getElementById('logout_btn');
    if (logoutBtn) {
      logoutBtn.style.cursor = 'pointer';
      logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        if (confirm('Bạn có chắc chắn muốn đăng xuất tài khoản?')) {
          localStorage.removeItem('loggedInUser');
          window.location.reload();
        }
      });
    }
  }
}

// Chạy khởi tạo Header khi tải xong nội dung trang
document.addEventListener('DOMContentLoaded', initializeHeader);


// XỬ LÝ GIỎ HÀNG (Sử dụng Event Delegation và truy vấn động phần tử để tránh lỗi null DOM)
function cart() {
  // Lắng nghe sự kiện click trên toàn bộ body đối với nút "Mua Nhanh" (Mua ngay)
  document.body.addEventListener("click", function(e) {
    const muadiBtn = e.target.closest(".muadi");
    if (!muadiBtn) return;

    e.preventDefault();

    // Tìm phần tử li.list1 tương ứng với sản phẩm
    const productLi = muadiBtn.closest("li.list1");
    if (!productLi) return;

    const box = productLi.querySelector(".box");
    if (!box) return;

    const images = box.querySelector(".inner-images1");
    const imgEl = images ? images.querySelector("img") : null;
    const innerimages = imgEl ? imgEl.src : "";
    
    const chuEl = box.querySelector(".chu");
    const chu = chuEl ? chuEl.innerHTML.trim() : "";
    
    const priceEl = box.querySelector(".price");
    const price = priceEl ? priceEl.innerHTML : "";

    addcart(innerimages, chu, price);
    total();

    // Tự động mở sidebar giỏ hàng ngay lập tức để người dùng thấy trực quan
    const okse = document.querySelector(".okse");
    if (okse) {
      okse.style.width = '100%';
      const container7 = okse.querySelector(".container7");
      if (container7) {
        container7.style.opacity = '1';
        container7.style.right = '0px';
      }
    }
  });
}

// HÀM THÊM SẢN PHẨM
function addcart(innerimages, chu, price) {
  const container = document.querySelector("tbody");
  if (!container) return;
  let coincident = container.querySelectorAll("tr");

  for (var i = 0; i < coincident.length; i++) {
    let td = coincident[i].querySelector("td");
    if (!td) continue;

    let box = td.querySelector(".inner-box5");
    if (!box) continue;

    let text12El = box.querySelector(".haha");
    if (!text12El) continue;
    let text12 = text12El.innerHTML.trim();

    if (text12 === chu) {
      let gia1El = td.querySelector(".gia1");
      if (gia1El) {
        let gia1 = gia1El.innerHTML;
        let omay = parseInt(gia1.replace(/[^0-9]/g, ''));
        gia1El.innerHTML = ` x ${++omay}`;
      }

      let currentCount = parseInt(coincident[i].getAttribute("data-count")) || 0;
      coincident[i].setAttribute("data-count", currentCount + 1);
      return;
    }
  }

  var ol = `<td><a href="#"><img src='${innerimages}' alt=""></a><div class="inner-box5"> <p class="haha">${chu}</p> <span id="money">${price}</span><span class="gia1"> x 1</span><span class="delete">xóa</span> </div></td>`;
  var create = document.createElement("tr");
  create.innerHTML = ol;
  create.setAttribute("data-count", 1);
  container.append(create);
}

// HÀM TÍNH TỔNG SẢN PHẨM
function total() {
  const container = document.querySelector("tbody");
  if (!container) return;
  var tr = container.querySelectorAll("tr");
  var tong = 0;

  tr.forEach((item, index) => {
    var td = item.querySelector("td");
    if (!td) return;

    var innerbox = td.querySelector(".inner-box5");
    if (!innerbox) return;

    var money1El = innerbox.querySelector("#money");
    if (!money1El) return;

    var money1 = money1El.innerHTML;
    var tatoo = parseInt(money1.replace(/[^0-9]/g, ''));
    
    let omay = parseInt(item.getAttribute("data-count")) || 0;
    
    tong += tatoo * omay;
  });

  const priceEl = document.querySelector("#price");
  if (priceEl) {
    priceEl.innerHTML = `${tong.toLocaleString('de-DE')}₫`;
  }
  delete1();
  updateCartCount();
}

// HÀM XÓA SẢN PHẨM
function delete1() {
  const container = document.querySelector("tbody");
  if (!container) return;
  const box7 = container.querySelectorAll("tr");
  box7.forEach((item, index) => {
    const td = item.querySelector("td");
    if (!td) return;

    const innerbox = td.querySelector(".inner-box5");
    if (!innerbox) return;

    const remo = innerbox.querySelector(".delete");
    if (!remo) return;

    remo.onclick = function (e) {
      let dele = e.target;
      const tr = dele.parentElement.parentElement.parentElement;
      if (tr) {
        tr.remove();
        total();
      }
    };
  });
}

// Cập nhật số lượng sản phẩm trong giỏ hàng
function updateCartCount() {
  const container = document.querySelector("tbody");
  if (!container) return;
  var totalItemCount = 0;
  var tr = container.querySelectorAll("tr");
  tr.forEach(item => {
    totalItemCount += parseInt(item.getAttribute("data-count")) || 0;
  });

  const cartStaticCount = document.querySelector(".container7 .static .box5 .text #text");
  if (cartStaticCount) {
    cartStaticCount.innerHTML = totalItemCount;
  }
  
  const text13El = document.getElementById("text13");
  if (text13El) {
    text13El.innerHTML = totalItemCount;
  }
}

cart();
total();

// Kích hoạt mở/đóng Cart Sidebar
let menu = document.querySelector(".cart");
if (menu) {
  menu.addEventListener("click", () => {
    const okse = document.querySelector(".okse");
    if (okse) {
      okse.style.width = '100%';
      const container7 = okse.querySelector(".container7");
      if (container7) {
        container7.style.opacity = '1';
        container7.style.right = '0px';
      }
    }
  });
}

const close1 = document.querySelector(".close");
if (close1) {
  close1.addEventListener("click", () => {
    const okse = document.querySelector(".okse");
    if (okse) {
      okse.style.width = '0';
      const container7 = okse.querySelector(".container7");
      if (container7) {
        container7.style.opacity = '0';
        container7.style.right = '-600px';
      }
    }
  });
}

// ==========================================================================
// DỮ LIỆU SẢN PHẨM DỰ PHÒNG + CHUẨN HÓA DANH MỤC
// ==========================================================================
const CATALOG_PRODUCTS = {
  "me-be": [
    { title: "Bộ đồ chơi tô tượng cho bé đa dạng mẫu mã, thỏa sức sáng tạo", price: "31.900₫", img: "acset/images/do-me-11.jpeg", hoverImg: "acset/images/do-me-01.jpeg", page: "do-me&be.html" },
    { title: "Lego Robot kỹ thuật xây dựng thông minh, giá tốt", price: "78,500₫", img: "acset/images/do-me-12.jpeg", hoverImg: "acset/images/do-me-02.jpeg", page: "do-me&be.html" },
    { title: "Đồ chơi đập chuột mini đa năng cho bé vui chơi, thư giãn", price: "22,300₫", img: "acset/images/do-me-13.jpeg", hoverImg: "acset/images/do-me-03.jpeg", page: "do-me&be.html" },
    { title: "[30] Khay làm thỏ 4 ngăn 5618", price: "12,300₫", img: "acset/images/do-me-04.jpeg", hoverImg: "acset/images/do-me-14.jpeg", page: "do-me&be.html" },
    { title: "[6] Sét 5 đĩa tròn thái 2 màu 2T5 1304", price: "112,000₫", img: "acset/images/do-me-05.jpeg", hoverImg: "acset/images/do-me-15.jpeg", page: "do-me&be.html" },
    { title: "[48] Máy xay hạt mịn cối xanh", price: "99,900₫", img: "acset/images/do-me-06.jpeg", hoverImg: "acset/images/do-me-16.jpeg", page: "do-me&be.html" },
    { title: "[28] Hộp Bút Màu Nước 48 Món", price: "12,000₫", img: "acset/images/do-me-07.jpg", hoverImg: "acset/images/do-me-17.jpg", page: "do-me&be.html" },
    { title: "[5] Bàn Trẻ Em Lớn 1830", price: "39,500₫", img: "acset/images/do-me-08.png", hoverImg: "acset/images/do-me-18.jpg", page: "do-me&be.html" },
    { title: "[10] Bàn Học Nhựa Ngồi Bệt 1833", price: "18,100₫", img: "acset/images/do-me-21.jpg", hoverImg: "acset/images/do-me-31.jpg", page: "do-me&be.html" },
    { title: "[200] Bàn chải đánh răng Khủng Long cho bé", price: "12,100₫", img: "acset/images/do-me-22.jpeg", hoverImg: "acset/images/do-me-32.jpeg", page: "do-me&be.html" },
    { title: "[252] Hộp đất nặn tự khô 12 màu", price: "48,100₫", img: "acset/images/do-me-23.jpeg", hoverImg: "acset/images/do-me-33.jpeg", page: "do-me&be.html" },
    { title: "[45] Ca Ủ Cháo hoạt hình 530ml", price: "54,400₫", img: "acset/images/do-me-24.jpeg", hoverImg: "acset/images/do-me-34.jpeg", page: "do-me&be.html" },
    { title: "[28] Thảm Xốp Trải Sàn Gấp Gọn", price: "80,600₫", img: "acset/images/do-me-25.jpg", hoverImg: "acset/images/do-me-35.jpeg", page: "do-me&be.html" },
    { title: "[48] Ca Ủ Cháo TEDEMEI", price: "59,400₫", img: "acset/images/do-me-26.jpeg", hoverImg: "acset/images/do-me-36.jpeg", page: "do-me&be.html" },
    { title: "[150] Bộ bút màu vẽ tranh Art Set cho bé", price: "86,000₫", img: "acset/images/do-me-27.png", hoverImg: "acset/images/do-me-37.jpeg", page: "do-me&be.html" }
  ],
  "cong-nghe": [
    { title: "Quạt để bàn USB đế tròn, quạt tích điện mini giá rẻ", price: "46,900₫", img: "acset/images/dcn-01.jpeg", hoverImg: "acset/images/dcn-11.jpeg", page: "do-congnghe.html" },
    { title: "Quạt tích điện mini để bàn hình thoi cao cấp, giá tốt", price: "82,000₫", img: "acset/images/dcn-02.jpeg", hoverImg: "acset/images/dcn-12.jpeg", page: "do-congnghe.html" },
    { title: "Quạt tích điện đế kẹp mini kèm Pin thay thế chính hãng, giá tốt", price: "71,900₫", img: "acset/images/dcn-03.jpeg", hoverImg: "acset/images/dcn-13.jpeg", page: "do-congnghe.html" },
    { title: "Quạt mini để bàn USB chính hãng, quạt nhỏ để bàn giá tốt", price: "31,000₫", img: "acset/images/dcn-04.jpeg", hoverImg: "acset/images/dcn-14.jpeg", page: "do-congnghe.html" },
    { title: "Quạt tích điện mini có đèn chính hãng, giá rẻ", price: "53,200₫", img: "acset/images/dcn-05.jpeg", hoverImg: "acset/images/dcn-15.jpeg", page: "do-congnghe.html" },
    { title: "Đồ chơi cho bé, máy thổi bong bóng cầm tay hình Rồng", price: "123,700₫", img: "acset/images/dcn-06.jpeg", hoverImg: "acset/images/dcn-16.jpeg", page: "do-congnghe.html" },
    { title: "Máy thổi bong bóng có âm thanh kèm tiếng pháo", price: "35,680₫", img: "acset/images/dcn-07.jpeg", hoverImg: "acset/images/dcn-17.jpeg", page: "do-congnghe.html" },
    { title: "Súng Massge Mini cầm tay chính hãng, máy Massage Gun giá tốt", price: "49,680₫", img: "acset/images/dcn-08.jpeg", hoverImg: "acset/images/dcn-18.jpeg", page: "do-congnghe.html" },
    { title: "[40] Quạt Tích Điện Super GẤP GỌN (LOẠI 1)", price: "39,400₫", img: "acset/images/dcn26.jpg", hoverImg: "acset/images/dcn36.jpeg", page: "do-congnghe.html" },
    { title: "[200] Giá Đỡ Điện Thoại Để Bàn HÌNH THÚ Ngộ Nghĩnh", price: "18,100₫", img: "acset/images/dcn25.jpeg", hoverImg: "acset/images/dcn35.jpeg", page: "do-congnghe.html" },
    { title: "[60] Giá Kẹp Cố Định Điện Thoại", price: "8,100₫", img: "acset/images/dcn24.jpg", hoverImg: "acset/images/dcn34.jpg", page: "do-congnghe.html" },
    { title: "[120] Quạt Mini Đeo Cổ NHIỀU MÀU (Mẫu mới)", price: "41,100₫", img: "acset/images/dcn23.jpeg", hoverImg: "acset/images/dcn33.jpeg", page: "do-congnghe.html" },
    { title: "[20] Đèn Ngủ Pha Lê Kính", price: "66,100₫", img: "acset/images/dcn22.jpeg", hoverImg: "acset/images/dcn32.jpg", page: "do-congnghe.html" },
    { title: "[168] Quạt Cầm Tay hình Gấu", price: "33,100₫", img: "acset/images/dcn21.jpeg", hoverImg: "acset/images/dcn31.jpeg", page: "do-congnghe.html" },
    { title: "Quạt hộp mini tích điện có đèn để bàn", price: "58,000₫", img: "acset/images/dcn27.jpeg", hoverImg: "acset/images/dcn37.jpeg", page: "do-congnghe.html" }
  ],
  "dien-may": [
    { title: "Khăn lau đa năng mềm mịn nhiều màu", price: "26,000₫", img: "acset/images/dodm11.jpeg", hoverImg: "acset/images/dodm11.jpeg", page: "do-detmay.html" },
    { title: "Khăn tắm san hô khổ lớn thấm hút nhanh", price: "39,000₫", img: "acset/images/dodm12.jpeg", hoverImg: "acset/images/dodm12.jpeg", page: "do-detmay.html" },
    { title: "Khăn lau tay treo bếp họa tiết trái cây", price: "9,900₫", img: "acset/images/dodm13.jpeg", hoverImg: "acset/images/dodm13.jpeg", page: "do-detmay.html" },
    { title: "Khăn mặt lông cừu mềm mịn cao cấp", price: "12,500₫", img: "acset/images/dodm14.jpeg", hoverImg: "acset/images/dodm14.jpeg", page: "do-detmay.html" },
    { title: "Set 5 khăn mặt Muji mềm mại tiện dụng", price: "45,000₫", img: "acset/images/dodm15.jpeg", hoverImg: "acset/images/dodm15.jpeg", page: "do-detmay.html" },
    { title: "Thảm lau chân nổi hoa chống trượt", price: "38,000₫", img: "acset/images/dodm16.jpeg", hoverImg: "acset/images/dodm16.jpeg", page: "do-detmay.html" },
    { title: "Tạp dề chống thấm hoạt hình dễ thương", price: "29,000₫", img: "acset/images/dodm17.jpeg", hoverImg: "acset/images/dodm17.jpeg", page: "do-detmay.html" },
    { title: "Vỏ gối hoạt hình mềm mịn cho gia đình", price: "35,000₫", img: "acset/images/dodm18.jpeg", hoverImg: "acset/images/dodm18.jpeg", page: "do-detmay.html" },
    { title: "Khay chia ngăn tiện dụng họa tiết trái tim", price: "24,000₫", img: "acset/images/dodm19.jpeg", hoverImg: "acset/images/dodm19.jpeg", page: "do-detmay.html" },
    { title: "Khăn lau Muji gói nhiều màu mềm mại", price: "42,000₫", img: "acset/images/dodm20.jpeg", hoverImg: "acset/images/dodm20.jpeg", page: "do-detmay.html" }
  ],
  "dien-nuoc": [
    { title: "Ổ cắm điện 1m8 chống giật đa năng, tích hợp cổng USB tiện lợi", price: "42,400₫", img: "acset/images/ddn-01.jpeg", hoverImg: "acset/images/ddn-11.jpeg", page: "do-diennuoc.html" },
    { title: "[2500] Miếng Dính Đôi Dán Tường", price: "1,600₫", img: "acset/images/ddn-02.jpg", hoverImg: "acset/images/ddn-12.jpeg", page: "do-diennuoc.html" },
    { title: "[300] Băng Keo 2 Mặt Siêu Dính - Ngắn 3M", price: "8,600₫", img: "acset/images/ddn-03.jpg", hoverImg: "acset/images/ddn-13.jpg", page: "do-diennuoc.html" },
    { title: "[100] Ổ Điện dài có cổng USB", price: "31,000₫", img: "acset/images/ddn-04.jpeg", hoverImg: "acset/images/ddn-14.jpeg", page: "do-diennuoc.html" },
    { title: "[300] Đầu Lọc Nước Tại Vòi", price: "8,100₫", img: "acset/images/ddn-05.jpeg", hoverImg: "acset/images/ddn-15.jpeg", page: "do-diennuoc.html" },
    { title: "[250-200] Vòi Tăng Áp 3 Chế Độ DÀI", price: "13,700₫", img: "acset/images/ddn-06.jpg", hoverImg: "acset/images/ddn-16.jpg", page: "do-diennuoc.html" },
    { title: "[100] Thanh Xốp Chặn Cửa", price: "7,900₫", img: "acset/images/ddn-07.jpg", hoverImg: "acset/images/ddn-17.jpeg", page: "do-diennuoc.html" },
    { title: "[130] Băng Keo 2 Mặt Siêu Dính - Dài 5M", price: "16,800₫", img: "acset/images/ddn-08.jpg", hoverImg: "acset/images/ddn-18.jpg", page: "do-diennuoc.html" }
  ],
  "binh-nuoc": [
    { title: "[50] Bình giữ nhiệt gắn Tag nhiều màu 420ml", price: "96,700₫", img: "acset/images/binhnuoc01.jpeg", hoverImg: "acset/images/binhnuoc11.jpeg", page: "binhnuoc.html" },
    { title: "[50] Bình giữ nhiệt CHIBI 420ml", price: "78,500₫", img: "acset/images/binhnuoc02.jpeg", hoverImg: "acset/images/binhnuoc12.jpeg", page: "binhnuoc.html" },
    { title: "[48] Ly sứ Camelia 580ml", price: "29,300₫", img: "acset/images/binhnuoc03.jpeg", hoverImg: "acset/images/binhnuoc13.jpeg", page: "binhnuoc.html" },
    { title: "[12] Hộp 6 ly thuỷ tinh kẻ caro ZB-1-3", price: "12,300₫", img: "acset/images/binhnuoc04.jpeg", hoverImg: "acset/images/binhnuoc14.jpeg", page: "binhnuoc.html" },
    { title: "Bình nước nhựa hình xe ô tô cho bé xinh xắn, có dây đeo tiện lợi", price: "112,000₫", img: "acset/images/binhnuoc05.jpeg", hoverImg: "acset/images/binhnuoc15.jpeg", page: "binhnuoc.html" },
    { title: "Ly thuỷ tinh pha màu có tay cầm, chữ nổi độc đáo, giá tốt", price: "99,900₫", img: "acset/images/binhnuoc06.jpeg", hoverImg: "acset/images/binhnuoc16.jpeg", page: "binhnuoc.html" },
    { title: "Ly giữ nhiệt hình nắp thú có nút đậy chống bụi cao cấp, giá tốt", price: "12,000₫", img: "acset/images/binhnuoc07.jpeg", hoverImg: "acset/images/binhnuoc17.jpeg", page: "binhnuoc.html" },
    { title: "Bình giữ nhiệt ORIGINAL Inox SUS316 cao cấp, giá tốt", price: "39,500₫", img: "acset/images/binhnuoc08.jpeg", hoverImg: "acset/images/binhnuoc07.jpeg", page: "binhnuoc.html" },
    { title: "Bình giữ nhiệt Double Wall 750ml chính hãng, giá tốt", price: "39,500₫", img: "acset/images/binhnuoc09.jpeg", hoverImg: "acset/images/binhnuoc19.jpeg", page: "binhnuoc.html" },
    { title: "Bình giữ nhiệt SPORT Lùn 900ml cao cấp, đa dạng màu sắc", price: "18,100₫", img: "acset/images/binhnuoc10.jpeg", hoverImg: "acset/images/binhnuoc01.jpeg", page: "binhnuoc.html" }
  ]
};

function escapeHTML(value) {
  return String(value || '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function getCatalogProducts() {
  return Object.values(CATALOG_PRODUCTS).flat();
}

function getCurrentDomProducts() {
  return Array.from(document.querySelectorAll('li.list1')).map(item => {
    const titleEl = item.querySelector('.chu');
    const priceEl = item.querySelector('.price');
    const imgEl = item.querySelector('.inner-images1 img, .images1 img, img');
    if (!titleEl || !priceEl || !imgEl) return null;

    return {
      title: titleEl.textContent.trim(),
      price: priceEl.textContent.trim(),
      img: imgEl.getAttribute('src'),
      page: window.location.pathname.split('/').pop() || 'viduj.html'
    };
  }).filter(Boolean);
}

function getProductsDatabase() {
  const products = [
    ...getCatalogProducts(),
    ...(Array.isArray(window.PRODUCTS_DB) ? window.PRODUCTS_DB : []),
    ...getCurrentDomProducts()
  ];
  const seen = new Set();

  return products.filter(product => {
    if (!product || !product.title || !product.price || !product.img) return false;
    const key = `${removeVietnameseTones(product.title)}|${product.img}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function renderProductCard(product) {
  const hoverImg = product.hoverImg || product.img;
  return `
    <li class="list1">
      <div class="box">
        <div class="images1">
          <a class="inner-images1" href="${escapeHTML(product.page)}"><img src="${escapeHTML(product.img)}" alt="${escapeHTML(product.title)}"></a>
        </div>
        <div class="images">
          <a class="inner-images" href="${escapeHTML(product.page)}"><img src="${escapeHTML(hoverImg)}" alt="${escapeHTML(product.title)}"></a>
        </div>
        <a class="chu" href="${escapeHTML(product.page)}">${escapeHTML(product.title)}</a>
        <div class="price">${escapeHTML(product.price)}</div>
      </div>
      <div class="mua">
        <div class="icon"><i class="fa-solid fa-cart-shopping"></i></div>
        <div class="muadi">Mua Nhanh</div>
      </div>
    </li>
  `;
}

function renderCategoryPageProducts() {
  const pageName = decodeURIComponent(window.location.pathname.split('/').pop() || '').toLowerCase();
  const categoryByPage = {
    'do-me&be.html': 'me-be',
    'do-congnghe.html': 'cong-nghe',
    'do-detmay.html': 'dien-may',
    'do-diennuoc.html': 'dien-nuoc'
  };
  const categoryKey = categoryByPage[pageName];
  if (!categoryKey || !CATALOG_PRODUCTS[categoryKey]) return;

  const productGrid = document.querySelector('.sision-two .inner-wrap');
  if (!productGrid) return;

  productGrid.innerHTML = CATALOG_PRODUCTS[categoryKey].map(renderProductCard).join('');
}

function renameTextInPage(fromText, toText) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    if (!node.nodeValue || !node.nodeValue.toLowerCase().includes(fromText.toLowerCase())) return;
    node.nodeValue = node.nodeValue
      .replaceAll('ĐỒ ĐIỆN MÁY', 'ĐỒ DỆT MAY')
      .replaceAll('Đồ Điện Máy', 'Đồ Dệt May')
      .replaceAll('Đồ điện máy', 'Đồ dệt may')
      .replaceAll(fromText, toText);
  });
}

function repairCatalogPage() {
  renderCategoryPageProducts();
  renameTextInPage('Đồ điện máy', 'Đồ dệt may');
}

// 2. HÀM LOẠI BỎ DẤU TIẾNG VIỆT ĐỂ SO SÁNH KHÔNG CÓ DẤU
function removeVietnameseTones(str) {
  if (!str) return '';
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
  str = str.replace(/đ/g, "d");
  str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
  str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
  str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
  str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
  str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
  str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
  str = str.replace(/Đ/g, "D");
  str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
  return str.toLowerCase().trim();
}

const SEARCH_STOP_WORDS = new Set([
  'va', 'voi', 'cho', 'cua', 'co', 'cac', 'mot', 'nhieu', 'kem', 'loai',
  'hang', 'chinh', 'gia', 'tot', 're', 'cao', 'cap', 'mau', 'moi', 'da',
  'nang', 'dung', 'san', 'pham', 'bh', 'loi', 'nsx', 'nxs'
]);

function normalizeSearchText(value) {
  return removeVietnameseTones(value)
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getSearchTokens(value) {
  return normalizeSearchText(value)
    .split(' ')
    .filter(word => word && word.length > 1 && !SEARCH_STOP_WORDS.has(word));
}

function getLevenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = new Array(b.length + 1);

  for (let i = 1; i <= a.length; i++) {
    current[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }
    for (let j = 0; j <= b.length; j++) previous[j] = current[j];
  }

  return previous[b.length];
}

function getTokenMatchScore(queryToken, titleToken) {
  if (queryToken === titleToken) return 1;
  if (titleToken.startsWith(queryToken) || queryToken.startsWith(titleToken)) return 0.92;
  if (queryToken.length >= 3 && titleToken.includes(queryToken)) return 0.82;
  if (titleToken.length >= 3 && queryToken.includes(titleToken)) return 0.76;

  const maxLength = Math.max(queryToken.length, titleToken.length);
  if (maxLength < 4) return 0;

  const distance = getLevenshteinDistance(queryToken, titleToken);
  const similarity = 1 - (distance / maxLength);
  return similarity >= 0.72 ? similarity : 0;
}

function getTokenOrderBonus(queryTokens, titleTokens) {
  let searchFrom = 0;
  let inOrderCount = 0;

  queryTokens.forEach(queryToken => {
    const foundIndex = titleTokens.findIndex((titleToken, index) => (
      index >= searchFrom && getTokenMatchScore(queryToken, titleToken) >= 0.76
    ));

    if (foundIndex !== -1) {
      inOrderCount++;
      searchFrom = foundIndex + 1;
    }
  });

  return queryTokens.length ? inOrderCount / queryTokens.length : 0;
}

// 3. THUẬT TOÁN ĐÁNH GIÁ ĐỘ TƯƠNG ĐỒNG TÌM KIẾM GẦN NGHĨA (FUZZY SCORING)
function getSearchScore(query, title) {
  const normQuery = normalizeSearchText(query);
  const normTitle = normalizeSearchText(title);
  
  if (!normQuery) return 0;
  
  // Ưu tiên tuyệt đối cho khớp chính xác hoặc khớp nguyên cụm.
  if (normTitle === normQuery) return 10000;
  if (normTitle.startsWith(normQuery)) return 9000 - (normTitle.length - normQuery.length);
  
  if (normTitle.includes(normQuery)) {
    return 8000 + (normQuery.length / normTitle.length) * 500;
  }
  
  const queryWords = getSearchTokens(normQuery);
  const titleWords = getSearchTokens(normTitle);
  
  if (queryWords.length === 0) return 0;
  
  const matchScores = queryWords.map(queryWord => {
    return Math.max(...titleWords.map(titleWord => getTokenMatchScore(queryWord, titleWord)), 0);
  });
  const matchedWords = matchScores.filter(score => score >= 0.76).length;
  const coverage = matchedWords / queryWords.length;
  
  // Với câu tìm ngắn, yêu cầu khớp đủ từ để tránh trả kết quả sai vì trùng từ chung.
  if (queryWords.length <= 2 && coverage < 1) return 0;
  if (queryWords.length > 2 && coverage < 0.75) return 0;
  
  const averageMatch = matchScores.reduce((sum, score) => sum + score, 0) / queryWords.length;
  const orderBonus = getTokenOrderBonus(queryWords, titleWords);
  const lengthPenalty = Math.min(normTitle.length / Math.max(normQuery.length, 1), 8) * 8;

  return (coverage * 600) + (averageMatch * 300) + (orderBonus * 120) - lengthPenalty;
}

// 4. KHỞI TẠO POPUP KẾT QUẢ TÌM KIẾM
function ensureSearchOverlayExists() {
  if (document.querySelector('.search-results-overlay')) return;
  
  const overlay = document.createElement('div');
  overlay.className = 'search-results-overlay';
  overlay.innerHTML = `
    <div class="search-popup-container">
      <div class="search-popup-header">
        <div class="search-popup-title" id="search-title-text">Kết quả tìm kiếm</div>
        <button class="search-popup-close" id="close-search-popup">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="search-results-grid" id="search-results-grid"></div>
    </div>
  `;
  document.body.appendChild(overlay);
  
  // Đóng bằng nút
  document.getElementById('close-search-popup').addEventListener('click', () => {
    overlay.classList.remove('active');
  });
  
  // Đóng khi bấm ra ngoài container
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });

  // Đóng bằng phím ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      overlay.classList.remove('active');
    }
  });
}

// 5. THỰC THI CHỨC NĂNG TÌM KIẾM GẦN NGHĨA TOÀN TRANG
function executeSearch(query) {
  if (!query || !query.trim()) return;
  ensureSearchOverlayExists();
  
  const cleanQuery = query.trim();
  const resultsGrid = document.getElementById('search-results-grid');
  const titleText = document.getElementById('search-title-text');
  const overlay = document.querySelector('.search-results-overlay');
  
  titleText.textContent = `Kết quả tìm kiếm cho: "${cleanQuery}"`;
  
  // Tính điểm và sắp xếp theo độ tương đồng giảm dần
  const scoredProducts = getProductsDatabase().map(prod => {
    return {
      ...prod,
      score: getSearchScore(cleanQuery, prod.title)
    };
  })
  .filter(prod => prod.score > 0)
  .sort((a, b) => b.score - a.score);
  
  resultsGrid.innerHTML = '';
  
  if (scoredProducts.length === 0) {
    resultsGrid.innerHTML = `
      <div class="search-no-results">
        <i class="fa-solid fa-magnifying-glass"></i>
        Không tìm thấy sản phẩm nào phù hợp với từ khóa "${escapeHTML(cleanQuery)}".
      </div>
    `;
  } else {
    scoredProducts.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'search-product-card';
      card.innerHTML = `
        <div class="search-product-img-wrap">
          <a href="${escapeHTML(prod.page)}"><img src="${escapeHTML(prod.img)}" alt="${escapeHTML(prod.title)}"></a>
        </div>
        <a href="${escapeHTML(prod.page)}" class="search-product-title">${escapeHTML(prod.title)}</a>
        <div class="search-product-bottom">
          <div class="search-product-price">${prod.price}</div>
          <button class="search-product-buy" data-title="${escapeHTML(prod.title)}" data-price="${escapeHTML(prod.price)}" data-img="${escapeHTML(prod.img)}">
            <i class="fa-solid fa-cart-shopping"></i> Mua Nhanh
          </button>
        </div>
      `;
      resultsGrid.appendChild(card);
    });
    
    // Gắn sự kiện "Mua Nhanh" ngay trong bảng kết quả tìm kiếm!
    resultsGrid.querySelectorAll('.search-product-buy').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const title = this.getAttribute('data-title');
        const price = this.getAttribute('data-price');
        const img = this.getAttribute('data-img');
        
        // Thêm vào giỏ và mở cart sidebar
        if (typeof addcart === 'function' && typeof total === 'function') {
          addcart(img, title, price);
          total();
          
          overlay.classList.remove('active');
          const okse = document.querySelector(".okse");
          if (okse) {
            okse.style.width = '100%';
            const container7 = okse.querySelector(".container7");
            if (container7) {
              container7.style.opacity = '1';
              container7.style.right = '0px';
            }
          }
        }
      });
    });
  }
  
  overlay.classList.add('active');
}

// 6. XỬ LÝ SỰ KIỆN GÕ PHÍM VÀ HIỂN THỊ SUGGESTION DROPDOWN DƯỚI INPUT
function handleSearchInputs() {
  const searchContainers = document.querySelectorAll('.timkiem');
  
  searchContainers.forEach(container => {
    const input = container.querySelector('input');
    const icon = container.querySelector('i');
    
    if (!input) return;
    
    // Tạo dropdown suggestion nếu chưa có
    let dropdown = container.querySelector('.search-suggestions-dropdown');
    if (!dropdown) {
      dropdown = document.createElement('div');
      dropdown.className = 'search-suggestions-dropdown';
      container.appendChild(dropdown);
    }
    
    // Sự kiện nhập liệu để hiển thị gợi ý tức thì
    input.addEventListener('input', function() {
      const query = this.value;
      if (!query || !query.trim()) {
        dropdown.classList.remove('active');
        return;
      }
      
      // Lấy 5 sản phẩm có điểm cao nhất làm gợi ý
      const suggestions = getProductsDatabase().map(prod => {
        return {
          ...prod,
          score: getSearchScore(query, prod.title)
        };
      })
      .filter(prod => prod.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
      
      if (suggestions.length === 0) {
        dropdown.classList.remove('active');
        return;
      }
      
      dropdown.innerHTML = '';
      suggestions.forEach(prod => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.innerHTML = `
          <img src="${escapeHTML(prod.img)}" alt="${escapeHTML(prod.title)}">
          <div class="suggestion-info">
            <span class="suggestion-title">${escapeHTML(prod.title)}</span>
            <span class="suggestion-price">${escapeHTML(prod.price)}</span>
          </div>
        `;
        item.addEventListener('click', () => {
          input.value = prod.title;
          dropdown.classList.remove('active');
          executeSearch(prod.title);
        });
        dropdown.appendChild(item);
      });
      
      dropdown.classList.add('active');
    });
    
    // Sự kiện bấm vào icon kính lúp
    if (icon) {
      icon.addEventListener('click', () => {
        executeSearch(input.value);
        dropdown.classList.remove('active');
      });
    }
    
    // Sự kiện bấm phím Enter
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeSearch(input.value);
        dropdown.classList.remove('active');
      }
    });
    
    // Đóng dropdown khi click ngoài
    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  });
}

// 7. THÊM 3 MỤC POP-UP CHĂM SÓC KHÁCH HÀNG TĨNH (HVSHOP.VN STYLE)
function addCustomerCarePopups() {
  if (document.querySelector('.floating-customer-care')) return;
  
  const widget = document.createElement('div');
  widget.className = 'floating-customer-care';
  widget.innerHTML = `
    <div class="care-item care-phone" title="Hotline chăm sóc khách hàng: 0945303206">
      <i class="fa-solid fa-phone"></i>
    </div>
    <div class="care-item care-messenger" title="Chăm sóc qua Facebook Messenger">
      <i class="fa-brands fa-facebook-messenger"></i>
    </div>
    <div class="care-item care-zalo" title="Chăm sóc qua Zalo">
      <svg viewBox="0 0 24 24" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 5.58 2 10c0 2.5 1.5 4.7 3.8 6.04L5 19.5c-.1.3.1.6.4.5l3.8-1.5c.9.3 1.8.4 2.8.4 5.52 0 10-3.58 10-8s-4.48-8-10-8z" fill="white"/>
        <text x="12" y="13.5" font-family="Arial, sans-serif" font-size="6.5" font-weight="900" fill="#0068ff" text-anchor="middle">Zalo</text>
      </svg>
    </div>
  `;
  document.body.appendChild(widget);
}

// Khởi chạy các tính năng sau khi DOM sẵn sàng.
function initializeSiteFeatures() {
  repairCatalogPage();
  handleSearchInputs();
  addCustomerCarePopups();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeSiteFeatures);
} else {
  initializeSiteFeatures();
}
