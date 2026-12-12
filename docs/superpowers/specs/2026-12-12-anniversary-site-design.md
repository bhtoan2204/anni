# Web kỷ niệm 1 năm Toàn & Bình: thiết kế

## Ý định

Toàn làm quà anni **trễ** (anni 7/12, hôm nay 12/12/2026) tặng bạn gái Nguyễn Thị Thanh Bình. Cái web chính là món quà. Giọng đùa nhẹ, thân mật, xưng "ông xã / bà xã", không sến.

## Mục tiêu

- Trang tĩnh, mở bằng trình duyệt là chạy, xem tốt trên điện thoại (Bình sẽ mở bằng điện thoại).
- Nhiều hiệu ứng nhưng có chủ đích, chủ đề Noel.
- Dùng 16 ảnh trong assets/ và bài Bubble Gum (NewJeans).

## Không làm

- Không backend, không build step, không framework.
- Không bịa kỷ niệm. Ảnh Ninh Bình là Bình đi với bạn, KHÔNG phải chuyến đi chung.
- Anti-goal: trang trông như template "cream + serif + terracotta" hoặc đống card bo tròn giống nhau.

## Cách làm đã chọn (3 hướng, chọn hướng 2)

1. Một trang cuộn dài, hiệu ứng rải đều. Dễ, nhưng nhìn như template.
2. **Một trang cuộn, MỘT khoảnh khắc đáng nhớ: mở hộp quà "anni trễ" dưới cây thông**, phần còn lại tĩnh và gọn. Chọn hướng này vì khớp câu chuyện "quà trễ" và là điểm bấm để bật nhạc.
3. Nhiều "màn" chuyển cảnh như game. Đẹp nhưng dễ hỏng trên điện thoại, tốn công.

## Thiết kế

**Màu:** Đêm Sài Gòn #16213A, đỏ Noel #B3202E, vàng đèn #F2C46D, tuyết #F7F3EE, hồng Bubble Gum #F7B2C7.
**Chữ:** Fraunces (tiêu đề, có tiếng Việt), Be Vietnam Pro (nội dung), Great Vibes (chỉ tên hai bạn và chữ ký).
**Bố cục (căn giữa phần mở đầu, căn trái phần nội dung):**

1. Màn mở: hộp quà bọc nơ, dòng "Quà anni trễ, mở ra đi bà xã". Bấm → nắp bay, nhạc bật, pháo giấy + tuyết, vào trang.
2. Hero: ảnh photobooth tai Minnie (ảnh ngang), tên "Toàn & Bình", đèn dây Noel nhấp nháy.
3. Đồng hồ sống: bên nhau từ 7/12/2025 (ngày, giờ, phút, giây). Dưới có đếm ngược tới 25/12.
4. "Ở Sài Gòn với nhau": ảnh cặp (mũ Zootopia, bờm thỏ đỏ, mũ nồi, photobooth), xếp lệch kiểu ảnh dán, hover/chạm nghiêng nhẹ, bấm phóng to.
5. "Bà xã của ông xã": ảnh Bình (bó hoa mặt, Ninh Bình, concert), caption đùa nhẹ.
6. Lá thư: phong bì bấm mở, chữ hiện dần. Cuối thư có nút thả trái tim.
7. Chân trang: đếm ngược Noel, nút bật/tắt nhạc luôn nổi.
   **Hiệu ứng:** tuyết canvas (liên tục, nhẹ), pháo giấy khi mở quà, đèn dây CSS, parallax nhẹ ở hero, reveal theo cuộn cho ảnh. Tôn trọng prefers-reduced-motion (tắt tuyết, parallax, pháo giấy).

## Lá thư (do tôi viết, Toàn sửa)

Gửi bà xã,

Quà anni trễ nè. Ông xã biết là trễ rồi. Nhưng cái này ông xã tự làm, nên mất thời gian hơn đi mua.

Một năm qua tụi mình đâu có đi đâu xa. Chủ yếu là ở Sài Gòn, đi ăn, đi chơi, tặng quà nhau, rồi đội mấy cái mũ ngố vô chụp hình. Ông xã thấy vậy là đủ vui rồi.

Cảm ơn bà xã vì [điều Bình hay làm cho bạn]. Cảm ơn vì chịu được ông xã [tật xấu của bạn].

Năm nay trễ, năm sau ông xã hứa đúng ngày. Chắc vậy.

Anni vui vẻ nha bà xã. Noel này nhớ mặc ấm.

Ông xã của bà xã
Toàn

## Để người làm quyết

Tên file ảnh nén, thứ tự ảnh trong từng phần, hiệu ứng pháo giấy dùng canvas tự viết hay thư viện nhỏ.
Phần "[...]" trong thư để trống thì bỏ cả câu đó, không để ngoặc vuông lên trang.
