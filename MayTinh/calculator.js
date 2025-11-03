// Biến để lưu trữ phần tử màn hình hiển thị
const display = document.getElementById('display');

// Biến để kiểm soát việc xóa màn hình sau khi tính toán
let shouldClearDisplay = true;

/**
 * Thêm ký tự vào màn hình hiển thị
 * @param {string} character - Ký tự (số hoặc toán tử) được thêm.
 */
function appendDisplay(character) {
    if (shouldClearDisplay) {
        // Nếu màn hình đang là '0' hoặc vừa tính xong, xóa nó
        display.textContent = '';
        shouldClearDisplay = false;
    }

    // Xử lý trường hợp đặc biệt cho toán tử (ngăn việc thêm 2 toán tử liên tiếp)
    const lastChar = display.textContent.slice(-1);
    const isOperator = (char) => ['+', '-', '*', '/'].includes(char);

    if (isOperator(lastChar) && isOperator(character)) {
        // Thay thế toán tử cũ bằng toán tử mới
        display.textContent = display.textContent.slice(0, -1) + character;
        return;
    }

    // Giới hạn độ dài màn hình
    if (display.textContent.length < 20) {
        display.textContent += character;
    }
}

/**
 * Xóa màn hình hiển thị và đặt lại trạng thái
 */
function clearDisplay() {
    display.textContent = '0';
    shouldClearDisplay = true;
}

/**
 * Tính toán kết quả của biểu thức hiện tại
 */
function calculateResult() {
    try {
        let expression = display.textContent;

        // Đánh giá biểu thức
        // Hàm eval() được dùng để đánh giá chuỗi thành mã JavaScript.
        // Cần cẩn thận khi sử dụng eval() trong ứng dụng thực tế vì lý do bảo mật.
        let result = eval(expression);

        // Hiển thị kết quả
        display.textContent = result;

    } catch (error) {
        // Xử lý lỗi cú pháp (ví dụ: 5 + *)
        display.textContent = 'Lỗi';
    }

    // Đặt lại cờ để xóa màn hình cho lần nhập tiếp theo
    shouldClearDisplay = true;
}

// Khởi tạo màn hình
clearDisplay();