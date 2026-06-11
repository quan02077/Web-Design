let productsDatabase = [
    {
        id: 1,
        brand: "Nike",
        name: "Nike Air Max Plus VII 'Kylian Mbappé'",
        category: "Sneakers",
        gender: "Nam",
        price: 5279000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNam/airMaxKM.png",
        thumbnails: ["hinhAnh/giayNam/airMaxKM.png"]
    },
    {
        id: 2,
        brand: "Nike",
        name: "Nike Air Max Plus",
        category: "Sneakers",
        gender: "Nam",
        price: 2169000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/airMaxPlus.png",
        thumbnails: ["hinhAnh/giayNam/airMaxPlus.png"]
    },
    {
        id: 3,
        brand: "Nike",
        name: "Nike Astrograbber SE",
        category: "Classic",
        gender: "Nam",
        price: 3829000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/astrograbber.png",
        thumbnails: ["hinhAnh/giayNam/astrograbber.png"]
    },
    {
        id: 5,
        brand: "Onitsuka Tiger",
        name: "Serrano",
        category: "Sneakers",
        gender: "Nữ",
        price: 2945000,
        oldPrice: 0,
        badge: "Sale Off",
        img: "hinhAnh/giayNu/otSerrano.png",
        thumbnails: ["hinhAnh/giayNu/otSerrano.png"]
    },
    {
        id: 6,
        brand: "Adidas",
        name: "Dép Lightshift",
        category: "Dép",
        gender: "Nữ",
        price: 750000,
        oldPrice: 950000,
        badge: "Sale Off",
        img: "hinhAnh/giayNu/lightshift.png",
        thumbnails: ["hinhAnh/giayNu/lightshift.png"]
    },
    {
        id: 7,
        brand: "Adidas",
        name: "Adidas Adizero EVO SL",
        category: "Running",
        gender: "Nam",
        price: 4000000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNam/zerosl.png",
        thumbnails: ["hinhAnh/giayNam/zerosl.png"]
    },
    {
        id: 8,
        brand: "Birkenstock",
        name: "Birkenstock Arizona",
        category: "Dép",
        gender: "Nam",
        price: 3390000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/arizona.png",
        thumbnails: ["hinhAnh/giayNam/arizona.png"]
    },
    {
        id: 9,
        brand: "Nike",
        name: "Nike Cortez Leather",
        category: "Classic",
        gender: "Nữ",
        price: 2499000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNu/cotez-w.png",
        thumbnails: ["hinhAnh/giayNu/cotez-w.png"]
    },
    {
        id: 11,
        brand: "Nike",
        name: "Nike Air Jordan 1 Low",
        category: "Sneakers",
        gender: "Nữ",
        price: 2999000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNu/aj1-w.png",
        thumbnails: ["hinhAnh/giayNu/aj1-w.png"]
    },
    {
        id: 31,
        brand: "Adidas",
        name: "Adidas Superstar Women",
        category: "Sneakers",
        gender: "Nữ",
        price: 2600000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNu/adi2-w.png",
        thumbnails: ["hinhAnh/giayNu/adi2-w.png"]
    },
    {
        id: 40,
        brand: "Adidas",
        name: "Adidas Superstar Men",
        category: "Sneakers",
        gender: "Nam",
        price: 2600000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/adi1.png",
        thumbnails: ["hinhAnh/giayNam/adi1.png"]
    },
    {
        id: 58,
        brand: "Puma",
        name: "Puma Deviate Nitro Women",
        category: "Running",
        gender: "Nữ",
        price: 3500000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNu/pm1-w.jpg",
        thumbnails: ["hinhAnh/giayNu/pm1-w.jpg"]
    },
    {
        id: 59,
        brand: "Puma",
        name: "Puma Suede Classic Women",
        category: "Classic",
        gender: "Nữ",
        price: 2200000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNu/pm2-w.jpg",
        thumbnails: ["hinhAnh/giayNu/pm2-w.jpg"]
    },
    {
        id: 66,
        brand: "Puma",
        name: "Puma RS-X Triple Black",
        category: "Sneakers",
        gender: "Nam",
        price: 2800000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/pm3.jpg",
        thumbnails: ["hinhAnh/giayNam/pm3.jpg"]
    },
    {
        id: 70,
        brand: "Puma",
        name: "Puma Roma Black Men",
        category: "Classic",
        gender: "Nam",
        price: 1800000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/pm6.jpg",
        thumbnails: ["hinhAnh/giayNam/pm6.jpg"]
    },
    {
        id: 73,
        brand: "New Balance",
        name: "New Balance 9060 Black Women",
        category: "Sneakers",
        gender: "Nữ",
        price: 3500000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNu/nb1-w.jpg",
        thumbnails: ["hinhAnh/giayNu/nb1-w.jpg"]
    },
    {
        id: 81,
        brand: "New Balance",
        name: "New Balance 1906R White Silver",
        category: "Running",
        gender: "Nam",
        price: 3600000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNam/nb1.jpg",
        thumbnails: ["hinhAnh/giayNam/nb1.jpg"]
    },
    {
        id: 118,
        brand: "Converse",
        name: "Converse Chuck 70 High Black",
        category: "Classic",
        gender: "Nam",
        price: 2200000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/cv1.png",
        thumbnails: ["hinhAnh/giayNam/cv1.png"]
    },
    {
        id: 119,
        brand: "Converse",
        name: "Converse Chuck 70 Low Black",
        category: "Classic",
        gender: "Nam",
        price: 2000000,
        oldPrice: 0,
        badge: "",
        img: "hinhAnh/giayNam/cv2.png",
        thumbnails: ["hinhAnh/giayNam/cv2.png"]
    },
    {
        id: 128,
        brand: "Converse",
        name: "Converse Run Star Hike High",
        category: "Sneakers",
        gender: "Nữ",
        price: 2800000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNu/cv1-w.png",
        thumbnails: ["hinhAnh/giayNu/cv1-w.png"]
    }
];

productsDatabase = [
    {
        id: 1,
        brand: "Nike",
        name: "Nike Pegasus 42",
        category: "Running",
        gender: "Nam",
        price: 3890000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNam/pega42.png",
        thumbnails: ["hinhAnh/giayNam/pega42.png"]
    },
    {
        id: 2,
        brand: "Nike",
        name: "Nike Air Max Plus",
        category: "Sneakers",
        gender: "Nam",
        price: 2169000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/airMaxPlus.png",
        thumbnails: ["hinhAnh/giayNam/airMaxPlus.png"]
    },
    {
        id: 3,
        brand: "Adidas",
        name: "Adidas Samba Grey",
        category: "Classic",
        gender: "Nữ",
        price: 3200000,
        oldPrice: 0,
        badge: "New Arrival",
        img: "hinhAnh/giayNu/adi3-w.png",
        thumbnails: ["hinhAnh/giayNu/adi3-w.png"]
    },
    {
        id: 4,
        brand: "Puma",
        name: "Puma Suede Classic",
        category: "Classic",
        gender: "Nữ",
        price: 2200000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNu/pm2-w.jpg",
        thumbnails: ["hinhAnh/giayNu/pm2-w.jpg"]
    },
    {
        id: 5,
        brand: "Birkenstock",
        name: "Birkenstock Arizona",
        category: "Dép",
        gender: "Nam",
        price: 3390000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/arizona.png",
        thumbnails: ["hinhAnh/giayNam/arizona.png"]
    },
    {
        id: 6,
        brand: "Nike",
        name: "Nike Air Force 1 '07",
        category: "Classic",
        gender: "Nữ",
        price: 2499000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNu/af1-w.png",
        thumbnails: ["hinhAnh/giayNu/af1-w.png"]
    },
    {
        id: 7,
        brand: "Adidas",
        name: "Adidas Superstar Men",
        category: "Sneakers",
        gender: "Nam",
        price: 2600000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/adi1.png",
        thumbnails: ["hinhAnh/giayNam/adi1.png"]
    },
    {
        id: 8,
        brand: "Puma",
        name: "Puma RS-X Triple Black",
        category: "Sneakers",
        gender: "Nam",
        price: 2800000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/pm3.jpg",
        thumbnails: ["hinhAnh/giayNam/pm3.jpg"]
    },
    {
        id: 9,
        brand: "Nike",
        name: "Nike Killshot 2",
        category: "Classic",
        gender: "Nam",
        price: 2779000,
        oldPrice: 0,
        badge: "Best Seller",
        img: "hinhAnh/giayNam/killshot2.png",
        thumbnails: ["hinhAnh/giayNam/killshot2.png"]
    },
    {
        id: 10,
        brand: "Onitsuka Tiger",
        name: "Onitsuka Tiger Serrano",
        category: "Sneakers",
        gender: "Nữ",
        price: 2945000,
        oldPrice: 0,
        badge: "Sale Off",
        img: "hinhAnh/giayNu/otSerrano.png",
        thumbnails: ["hinhAnh/giayNu/otSerrano.png"]
    }
];

function performSearch(event) {
    if (event.key === 'Enter') {
        let query = event.target.value.trim();
        if (!query) return;

        let grid = document.getElementById("productGrid");
        if (grid) {
            renderCatalogPage();
        } else {
            localStorage.setItem("pendingCatalogSearch", query);
            window.location.href = "catalog.html";
        }
    }
}


function doLogin() {
    let user = document.getElementById('username');
    let pass = document.getElementById('password');
    let role = document.getElementById('roleSelection');
    if (user && pass && (user.value.trim() === '' || pass.value.trim() === '')) {
        alert("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!");
        return;
    }
    localStorage.setItem("loggedInUser", user.value.trim());
    if (role) {
        localStorage.setItem("loggedInRole", role.value);
    }
    alert("Đăng nhập thành công! Đang chuyển hướng...");
    window.location.href = "homePage.html";
}

function showLoggedInUser() {
    let savedUser = localStorage.getItem("loggedInUser");
    let userText = document.getElementById("userAccountText");
    if (savedUser && userText) {
        userText.innerText = savedUser;
    }
    updateRoleDisplay();
    setupAccountLogout();
}

function setupAccountLogout() {
    let accountLink = document.getElementById("userAccountLink");
    if (!accountLink) return;

    accountLink.onclick = function (event) {
        let savedUser = localStorage.getItem("loggedInUser");
        if (!savedUser) return;

        event.preventDefault();
        let ok = confirm("Bạn có muốn đăng xuất không?");
        if (ok) {
            localStorage.removeItem("loggedInUser");
            localStorage.removeItem("loggedInRole");
            localStorage.removeItem("registeredRole");
            window.location.href = "login.html";
        }
    };
}

function updateRoleDisplay() {
    let role = localStorage.getItem("loggedInRole") || localStorage.getItem("registeredRole");
    document.querySelectorAll("#QL_btn").forEach(link => {
        let box = link.closest(".tienich");
        if (role === "Khách hàng") {
            if (box) box.style.display = "none";
            else link.style.display = "none";
        } else {
            if (box) box.style.display = "";
            else link.style.display = "";
        }
    });
}

function doRegister() {
    let email = document.getElementById('registerEmail');
    let user = document.getElementById('registerUsername');
    let pass = document.getElementById('registerPassword');
    let confirmPass = document.getElementById('registerConfirmPassword');
    let area = document.getElementById('registerArea');
    let role = document.getElementById('registerRole');
    let result = document.getElementById('registerResult');

    if (!email || !user || !pass || !confirmPass || !area || !role) {
        alert("Không tìm thấy form đăng ký!");
        return;
    }

    if (email.value.trim() === '' || user.value.trim() === '' || pass.value.trim() === '' || confirmPass.value.trim() === '' || area.value === '' || role.value === '') {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (!email.value.includes("@")) {
        alert("Email chưa đúng định dạng!");
        return;
    }

    if (pass.value.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự!");
        return;
    }

    if (pass.value !== confirmPass.value) {
        alert("Mật khẩu không khớp!");
        return;
    }

    let gender = document.querySelector("input[name='registerGender']:checked").value;
    let purpose = document.querySelector("input[name='registerPurpose']:checked").value;
    let brands = Array.from(document.querySelectorAll(".register-brand:checked")).map(item => item.value);
    let types = Array.from(document.querySelectorAll(".register-type:checked")).map(item => item.value);

    if (brands.length === 0 || types.length === 0) {
        alert("Vui lòng chọn ít nhất một thương hiệu và một loại giày quan tâm!");
        return;
    }

    localStorage.setItem("registeredUser", user.value.trim());
    localStorage.setItem("registeredRole", role.value);
    localStorage.setItem("loggedInUser", user.value.trim());
    localStorage.setItem("loggedInRole", role.value);
    updateRoleDisplay();

    if (result) {
        result.classList.remove("d-none");
        result.innerHTML = `
            <p class="fw-bold mb-2">Đăng ký thành công!</p>
            <div class="table-responsive">
                <table class="table table-bordered table-sm bg-white mb-0">
                    <tbody>
                        <tr><th>Tài khoản</th><td>${user.value}</td></tr>
                        <tr><th>Email</th><td>${email.value}</td></tr>
                        <tr><th>Khu vực</th><td>${area.value}</td></tr>
                        <tr><th>Vai trò</th><td>${role.value}</td></tr>
                        <tr><th>Giới tính</th><td>${gender}</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }
}

function doForgot() {
    let user = document.getElementById('forgotUsername');
    let newPassword = document.getElementById('forgotNewPassword');
    let confirmPassword = document.getElementById('forgotConfirmPassword');

    if (!user || !newPassword || !confirmPassword) {
        alert("Không tìm thấy form đổi mật khẩu!");
        return;
    }

    if (user.value.trim() === '' || newPassword.value.trim() === '' || confirmPassword.value.trim() === '') {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (newPassword.value.length < 6) {
        alert("Mật khẩu mới phải có ít nhất 6 ký tự!");
        return;
    }

    if (newPassword.value !== confirmPassword.value) {
        alert("Xác nhận mật khẩu không khớp!");
        return;
    }

    localStorage.setItem("changedPasswordUser", user.value.trim());
    alert("Đổi mật khẩu thành công! Vui lòng đăng nhập lại.");
    window.location.href = "login.html";
}


function switchAdminTab(tabId) {
    document.querySelectorAll(".adm-tab").forEach(t => t.classList.remove("active"));
    document.getElementById("adm-tab-" + tabId).classList.add("active");

    document.querySelectorAll(".adm-panel").forEach(p => p.classList.remove("active"));
    document.getElementById("adm-panel-" + tabId).classList.add("active");

    if (tabId === "edit" || tabId === "delete") {
        renderAdminList(tabId);
    }
}

function updateOrderStatus(select) {
    let row = select.closest("tr");
    if (!row) return;

    let badge = row.querySelector(".order-status-badge");
    if (!badge) return;

    let status = select.value;
    badge.innerText = status;
    badge.className = "badge order-status-badge";

    if (status === "Chờ xử lý") {
        badge.classList.add("bg-warning", "text-dark");
    } else if (status === "Đang giao") {
        badge.classList.add("bg-primary");
    } else if (status === "Hoàn thành") {
        badge.classList.add("bg-success");
    } else if (status === "Đã hủy") {
        badge.classList.add("bg-danger");
    }

    alert("Đã cập nhật trạng thái đơn hàng!");
}


function renderAdminList(mode) {
    let container = document.getElementById(mode + "List");
    if (!container) return;

    let html = "";
    let items = productsDatabase;

    items.forEach(p => {
        let btn = mode === "edit"
            ? `<button class="btn btn-primary btn-sm" onclick="openEditForm(${p.id})">Sửa</button>`
            : `<button class="adm-del-btn" onclick="deleteProduct(${p.id})">Xóa</button>`;

        html += `
            <div class="adm-product-row">
                <img src="${p.img}" class="adm-product-img">
                <div style="flex:1;">
                    <div class="adm-row-name">${p.name}</div>
                    <div class="adm-row-sub">${p.brand} | ${p.category} | ${p.gender}</div>
                    <div class="adm-row-price">${p.price.toLocaleString("vi-VN")}₫</div>
                </div>
                <div>${btn}</div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function filterAdminList(mode) {
    let search = document.getElementById(mode + "Search").value.toLowerCase();
    let container = document.getElementById(mode + "List");
    if (!container) return;

    let html = "";
    productsDatabase.filter(p => p.name.toLowerCase().includes(search)).forEach(p => {
        let btn = mode === "edit"
            ? `<button class="btn btn-primary btn-sm" onclick="openEditForm(${p.id})">Sửa</button>`
            : `<button class="adm-del-btn" onclick="deleteProduct(${p.id})">Xóa</button>`;

        html += `
            <div class="adm-product-row">
                <img src="${p.img}" class="adm-product-img">
                <div style="flex:1;">
                    <div class="adm-row-name">${p.name}</div>
                    <div class="adm-row-sub">${p.brand} | ${p.category} | ${p.gender}</div>
                    <div class="adm-row-price">${p.price.toLocaleString("vi-VN")}₫</div>
                </div>
                <div>${btn}</div>
            </div>
        `;
    });
    container.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
    let adminUserLabel = document.getElementById("adminUserLabel");
    if (adminUserLabel) {
        adminUserLabel.innerText = "Chào mừng, Quản trị viên";
    }
});

let currentEditProductId = null;

let reviewsJson = [
    { name: "Nguyễn Văn A", rating: 5, content: "Giày đẹp, đúng size, giao hàng nhanh." },
    { name: "Trần Thị B", rating: 4, content: "Form giày ổn, màu ngoài giống hình." },
    { name: "Lê Minh C", rating: 5, content: "Mang êm, phù hợp đi học và đi chơi." }
];

function formatVnd(number) {
    return number.toLocaleString("vi-VN") + "₫";
}

function readVnd(text) {
    return Number(String(text).replace(/[^\d]/g, "")) || 0;
}

function selectSize(button) {
    document.querySelectorAll(".size-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
}

function selectColor(button) {
    document.querySelectorAll(".color-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
}

function addCurrentProductToCart() {
    let size = document.querySelector(".size-btn.active");
    let color = document.querySelector(".color-btn.active");
    let qty = document.getElementById("productQty");

    let sizeText = size ? size.innerText : "chưa chọn size";
    let colorText = color ? color.innerText : "chưa chọn màu";
    let qtyText = qty ? qty.value : "1";

    alert("Đã thêm vào giỏ hàng: " + sizeText + ", màu " + colorText + ", số lượng " + qtyText + ".");
}

function changeCartQty(button, amount) {
    let row = button.closest("tr");
    let qtyInput = row.querySelector("input");
    let qty = Number(qtyInput.value) + amount;
    if (qty < 1) qty = 1;

    qtyInput.value = qty;

    let unitPrice = readVnd(row.children[1].innerText);
    row.children[3].innerText = formatVnd(unitPrice * qty);
    updateCartSummary();
}

function removeCartItem(button) {
    button.closest("tr").remove();
    updateCartSummary();
}

function updateCartSummary() {
    let subtotalBox = document.getElementById("cartSubtotal");
    if (!subtotalBox) return;

    let rows = document.querySelectorAll("table tbody tr");
    let count = 0;
    let subtotal = 0;

    rows.forEach(row => {
        let qtyInput = row.querySelector("input");
        let qty = qtyInput ? Number(qtyInput.value) : 0;
        count += qty;
        subtotal += readVnd(row.children[3].innerText);
    });

    let discount = count > 0 ? 500000 : 0;
    let total = Math.max(subtotal - discount, 0);

    document.getElementById("cartCountBadge").innerText = count + " Sản phẩm";
    document.getElementById("cartSubtotalLabel").innerText = "Tạm tính (" + count + " sản phẩm)";
    subtotalBox.innerText = formatVnd(subtotal);
    document.getElementById("cartDiscount").innerText = "- " + formatVnd(discount);
    document.getElementById("cartTotal").innerText = formatVnd(total);
}

function renderCheckoutItems() {
    let box = document.getElementById("checkoutItems");
    if (!box) return;

    box.innerHTML = `
        <div class="d-flex justify-content-between mb-2">
            <span>Nike Pegasus 42 x1</span>
            <strong>3.890.000₫</strong>
        </div>
        <div class="d-flex justify-content-between mb-2">
            <span>Nike Air Max Plus x1</span>
            <strong>2.169.000₫</strong>
        </div>
        <div class="d-flex justify-content-between mb-2">
            <span>Adidas Superstar Women x1</span>
            <strong>2.600.000₫</strong>
        </div>
        <hr>
        <div class="d-flex justify-content-between text-danger">
            <span class="fw-bold">Tổng cộng</span>
            <strong>8.159.000₫</strong>
        </div>
    `;
}

function processCheckout(event) {
    event.preventDefault();
    alert("Đặt hàng thành công! Cảm ơn bạn đã mua hàng tại BASAU.");
    event.target.reset();
    return false;
}

function renderReviews() {
    let list = document.getElementById("reviewList");
    if (!list) return;

    let total = 0;
    let html = "";

    reviewsJson.forEach(review => {
        total += review.rating;
        html += `
            <div class="col-md-6">
                <div class="p-3 border rounded h-100 bg-white">
                    <div class="fw-bold">${review.name}</div>
                    <div class="text-warning mb-2">${"★".repeat(review.rating)}</div>
                    <p class="mb-0">${review.content}</p>
                </div>
            </div>
        `;
    });

    document.getElementById("reviewCount").innerText = reviewsJson.length;
    document.getElementById("reviewAverage").innerText = (total / reviewsJson.length).toFixed(1);
    list.innerHTML = html;
}

function getCatalogInfo() {
    let file = location.pathname.split("/").pop();
    let info = {
        title: "Tất cả sản phẩm",
        breadcrumb: "Tất cả thương hiệu",
        filter: () => true,
        brand: "all"
    };

    let brandPages = {
        "nike_product.html": "Nike",
        "adidas_product.html": "Adidas",
        "newbalance_product.html": "New Balance",
        "onitsuka_product.html": "Onitsuka Tiger",
        "puma_product.html": "Puma",
        "birkenstock_product.html": "Birkenstock",
        "converse_product.html": "Converse"
    };

    if (brandPages[file]) {
        let brand = brandPages[file];
        info.title = "Sản phẩm " + brand;
        info.breadcrumb = brand;
        info.brand = brand;
        info.filter = product => product.brand === brand;
    }

    if (file === "catalog_nam.html") {
        info.title = "Giày nam";
        info.breadcrumb = "Nam";
        info.filter = product => product.gender === "Nam";
    }

    if (file === "catalog_nu.html") {
        info.title = "Giày nữ";
        info.breadcrumb = "Nữ";
        info.filter = product => product.gender !== "Nam";
    }

    if (file === "catalog_sale.html" || file === "flashSale.html") {
        info.title = "Sale Off";
        info.breadcrumb = "Sale Off";
        info.filter = product => product.badge === "Sale Off";
    }

    if (file === "catalog_new.html") {
        info.title = "New Arrival";
        info.breadcrumb = "New Arrival";
        info.filter = product => product.badge === "New Arrival";
    }

    if (file === "catalog_bestseller.html") {
        info.title = "Best Seller";
        info.breadcrumb = "Best Seller";
        info.filter = product => product.badge === "Best Seller";
    }

    if (file === "catalog_sneakers.html") {
        info.title = "Sneakers";
        info.breadcrumb = "Sneakers";
        info.filter = product => product.category === "Sneakers";
    }

    if (file === "catalog_running.html") {
        info.title = "Giày chạy bộ";
        info.breadcrumb = "Giày chạy bộ";
        info.filter = product => product.category === "Running";
    }

    if (file === "catalog_classic.html") {
        info.title = "Giày cổ điển";
        info.breadcrumb = "Giày cổ điển";
        info.filter = product => product.category === "Classic";
    }

    if (file === "catalog_dep.html") {
        info.title = "Dép";
        info.breadcrumb = "Dép";
        info.filter = product => product.category !== "Sneakers" && product.category !== "Running" && product.category !== "Classic";
    }

    return info;
}

function getCheckedFilterValues(values) {
    return Array.from(document.querySelectorAll(".filter-check input:checked"))
        .map(input => input.value)
        .filter(value => values.includes(value));
}

function productMatchesCheckedFilters(product) {
    let genderFilters = getCheckedFilterValues(["Nam", "Nữ"]);
    let categoryFilters = getCheckedFilterValues(["Sneakers", "Running", "Classic", "Dép"]);
    let statusFilters = getCheckedFilterValues(["Best Seller", "New Arrival", "Sale Off"]);
    let priceFilters = getCheckedFilterValues(["under2m", "2m-4m", "over4m"]);

    if (genderFilters.length > 0) {
        let gender = product.gender === "Nam" ? "Nam" : "Nữ";
        if (!genderFilters.includes(gender)) return false;
    }

    if (categoryFilters.length > 0) {
        let category = ["Sneakers", "Running", "Classic"].includes(product.category) ? product.category : "Dép";
        if (!categoryFilters.includes(category)) return false;
    }

    if (statusFilters.length > 0 && !statusFilters.includes(product.badge)) {
        return false;
    }

    if (priceFilters.length > 0) {
        let priceOk = priceFilters.some(filter => {
            if (filter === "under2m") return product.price < 2000000;
            if (filter === "2m-4m") return product.price >= 2000000 && product.price <= 4000000;
            if (filter === "over4m") return product.price > 4000000;
            return false;
        });
        if (!priceOk) return false;
    }

    return true;
}

function sortCatalogItems(items) {
    let sortSelect = document.getElementById("sortSelect");
    let sortValue = sortSelect ? sortSelect.value : "featured";
    let sortedItems = [...items];

    if (sortValue === "price-asc") {
        sortedItems.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "price-desc") {
        sortedItems.sort((a, b) => b.price - a.price);
    }

    return sortedItems;
}

function setupCatalogControls() {
    let pendingSearch = localStorage.getItem("pendingCatalogSearch");
    if (pendingSearch) {
        document.querySelectorAll(".custom-search").forEach(input => {
            input.value = pendingSearch;
        });
        localStorage.removeItem("pendingCatalogSearch");
    }

    document.querySelectorAll(".filter-check input").forEach(input => {
        input.onchange = renderCatalogPage;
    });

    let sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
        sortSelect.onchange = renderCatalogPage;
    }

    document.querySelectorAll(".custom-search").forEach(input => {
        input.oninput = () => {
            if (document.getElementById("productGrid")) {
                renderCatalogPage();
            }
        };
    });

    let clearBtn = document.querySelector(".clear-btn");
    if (clearBtn) {
        clearBtn.onclick = () => {
            document.querySelectorAll(".filter-check input").forEach(input => {
                input.checked = false;
            });
            if (sortSelect) sortSelect.value = "featured";
            document.querySelectorAll(".custom-search").forEach(input => {
                input.value = "";
            });
            renderCatalogPage();
        };
    }
}

function renderCatalogPage() {
    let grid = document.getElementById("productGrid");
    if (!grid) return;

    let info = getCatalogInfo();
    let searchInput = document.querySelector(".custom-search");
    let searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let items = productsDatabase
        .filter(info.filter)
        .filter(productMatchesCheckedFilters)
        .filter(product => {
            if (!searchText) return true;
            let text = (product.name + " " + product.brand + " " + product.category + " " + product.gender).toLowerCase();
            return text.includes(searchText);
        });
    items = sortCatalogItems(items);
    let pageTitle = document.getElementById("pageTitle");
    let resultCount = document.getElementById("resultCount");
    let breadcrumb = document.getElementById("breadcrumbCurrent");

    if (pageTitle) pageTitle.innerText = searchText ? 'Tìm kiếm: "' + searchInput.value.trim() + '"' : info.title;
    if (resultCount) resultCount.innerText = "(" + items.length + " sản phẩm)";
    if (breadcrumb) breadcrumb.innerText = info.breadcrumb;

    document.querySelectorAll(".brand-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.brand === info.brand);
    });

    if (items.length === 0) {
        grid.innerHTML = `<div class="text-secondary fs-5">Chưa có sản phẩm phù hợp.</div>`;
        return;
    }

    grid.innerHTML = items.map(product => `
        <a href="productDetail.html" class="text-decoration-none text-dark catalog-card-link">
            <div class="product-card border p-3 rounded shadow-sm text-center" style="height: 100%; transition: all 0.3s ease;">
                <div style="height: 180px; display: flex; align-items: center; justify-content: center; overflow: hidden; margin-bottom: 15px;">
                    <img src="${product.img}" class="img-fluid" style="max-height: 100%; object-fit: contain;">
                </div>
                <h5 class="fw-bold text-truncate" style="font-size: 16px;">${product.name}</h5>
                <p class="text-secondary small mb-1">${product.category} - ${product.gender}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="text-danger fw-bold fs-5">${formatVnd(product.price)}</span>
                    <span class="badge bg-dark">Xem chi tiết</span>
                </div>
            </div>
        </a>
    `).join("");
}

function addReview(event) {
    event.preventDefault();

    reviewsJson.push({
        name: document.getElementById("reviewName").value,
        rating: Number(document.getElementById("reviewRating").value),
        content: document.getElementById("reviewContent").value
    });

    event.target.reset();
    renderReviews();
    return false;
}

function submitAddProduct() {
    let name = document.getElementById("add_name").value.trim();
    let price = Number(document.getElementById("add_price").value);
    let img = document.getElementById("add_img").value.trim();

    if (!name || !price || !img) {
        alert("Vui lòng nhập tên, giá và hình sản phẩm.");
        return;
    }

    let badgeValue = document.querySelector("input[name='add_badge']:checked").value;
    let badgeText = { new: "New Arrival", bestseller: "Best Seller", sale: "Sale Off" }[badgeValue] || "";

    productsDatabase.push({
        id: Date.now(),
        brand: document.getElementById("add_brand").value,
        name: name,
        category: document.getElementById("add_category").value,
        gender: document.getElementById("add_gender").value,
        price: price,
        oldPrice: 0,
        badge: badgeText,
        img: img,
        thumbnails: [img]
    });

    alert("Đã thêm sản phẩm mới vào danh sách tạm.");
}

function openEditForm(id) {
    let p = productsDatabase.find(x => x.id === id);
    if (!p) return;

    currentEditProductId = id;
    document.getElementById("editFormWrap").style.display = "block";
    document.getElementById("edit_name").value = p.name;
    document.getElementById("edit_brand").value = p.brand;
    document.getElementById("edit_category").value = p.category;
    document.getElementById("edit_gender").value = p.gender;
    document.getElementById("edit_price").value = p.price;
    document.getElementById("edit_img").value = p.img;
    document.getElementById("editFormWrap").scrollIntoView({ behavior: "smooth" });
}

function submitEditProduct() {
    let p = productsDatabase.find(x => x.id === currentEditProductId);
    if (!p) {
        alert("Vui lòng chọn sản phẩm cần sửa.");
        return;
    }

    p.name = document.getElementById("edit_name").value;
    p.brand = document.getElementById("edit_brand").value;
    p.category = document.getElementById("edit_category").value;
    p.gender = document.getElementById("edit_gender").value;
    p.price = Number(document.getElementById("edit_price").value);
    p.img = document.getElementById("edit_img").value;

    renderAdminList("edit");
    alert("Đã lưu thay đổi thông tin sản phẩm.");
}

function deleteProduct(id) {
    productsDatabase = productsDatabase.filter(p => p.id !== id);
    renderAdminList("delete");
    alert("Đã xóa sản phẩm khỏi danh sách tạm.");
}

document.addEventListener("DOMContentLoaded", () => {
    showLoggedInUser();
    setupCatalogControls();
    renderCatalogPage();
    updateCartSummary();
    renderCheckoutItems();
    renderReviews();
});
