import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { App } from './App';

// Tìm thẻ <div id="root"> trong index.html. Nếu không thấy thì báo lỗi rõ ràng
// thay vì để trang trắng mà không biết vì sao.
const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('Không tìm thấy thẻ #root trong index.html');
}

// createRoot giao thẻ đó cho React quản lý. Từ đây React tự cập nhật giao diện.
// StrictMode chỉ chạy khi phát triển, giúp phát hiện sớm mã dễ gây lỗi.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
