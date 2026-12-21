/* =====================================================================
   NGUỒN DỮ LIỆU GÓI CƯỚC ROAMING – 1 chỗ duy nhất
   ---------------------------------------------------------------------
   Mọi bảng "Gói cước phù hợp" trong bài viết đều tự sinh từ danh sách này.
   Đổi giá / thêm gói / ngừng gói: sửa ở đây (bản thật: lấy từ hệ thống
   bảng giá gói cước – API/DB), mọi bài tự cập nhật, không sửa tay từng bài.

   Trường dữ liệu:
     ma      mã gói (cú pháp đăng ký tự sinh: "<ma> gửi 191")
     gia     giá (đồng)
     data    dung lượng / thoại / SMS (chữ hiển thị)
     han     thời hạn (ngày)
     phamVi  chữ hiển thị cột Phạm vi
     nuoc    slug nước áp dụng; '*' = gói nhiều nước (danh sách nước thật
             lấy từ hệ thống, demo tạm coi là áp dụng cho mọi nước)
     loai    rieng | data | khong-gioi-han | thoai-sms | combo | tiet-kiem
     ngung   true = ngừng bán → tự ẩn khỏi mọi bảng
   ===================================================================== */
window.GOI_CUOC = {
  capNhat: '21/12/2026',
  goi: [
    {ma:'HQ10',  gia:200000,  data:'20GB',                         han:10, phamVi:'Hàn Quốc',                 nuoc:['han-quoc'], loai:'rieng'},
    {ma:'HQ5',   gia:99000,   data:'8GB',                          han:5,  phamVi:'Hàn Quốc',                 nuoc:['han-quoc'], loai:'rieng'},
    {ma:'DR30',  gia:1100000, data:'10GB',                         han:30, phamVi:'150+ quốc gia, vùng lãnh thổ', nuoc:'*', loai:'data'},
    {ma:'DR15',  gia:550000,  data:'5GB',                          han:15, phamVi:'150+ quốc gia, vùng lãnh thổ', nuoc:'*', loai:'data'},
    {ma:'DR7',   gia:250000,  data:'2GB',                          han:7,  phamVi:'150+ quốc gia, vùng lãnh thổ', nuoc:'*', loai:'data'},
    {ma:'DR3',   gia:130000,  data:'1GB',                          han:3,  phamVi:'150+ quốc gia, vùng lãnh thổ', nuoc:'*', loai:'data'},
    {ma:'DRU7',  gia:350000,  data:'7GB',                          han:7,  phamVi:'60+ quốc gia, vùng lãnh thổ',  nuoc:'*', loai:'khong-gioi-han'},
    {ma:'DRU3',  gia:150000,  data:'3GB',                          han:3,  phamVi:'60+ quốc gia, vùng lãnh thổ',  nuoc:'*', loai:'khong-gioi-han'},
    {ma:'DRU1',  gia:50000,   data:'1GB',                          han:1,  phamVi:'60+ quốc gia, vùng lãnh thổ',  nuoc:'*', loai:'khong-gioi-han'},
    {ma:'TX15',  gia:150000,  data:'10 SMS, 10 phút gọi đến, gọi đi', han:15, phamVi:'87 quốc gia, vùng lãnh thổ', nuoc:'*', loai:'thoai-sms'},
    {ma:'CR500', gia:500000,  data:'1.2GB, 20 SMS, 50 phút gọi',   han:10, phamVi:'35 quốc gia, vùng lãnh thổ',  nuoc:'*', loai:'combo'},
    {ma:'CR200', gia:200000,  data:'400MB, 10 SMS, 20 phút gọi',   han:7,  phamVi:'35 quốc gia, vùng lãnh thổ',  nuoc:'*', loai:'combo'},
    {ma:'DRE20', gia:20000,   data:'50MB',                         han:30, phamVi:'158 quốc gia, vùng lãnh thổ', nuoc:'*', loai:'tiet-kiem'},
    {ma:'DRE50', gia:50000,   data:'200MB',                        han:30, phamVi:'158 quốc gia, vùng lãnh thổ', nuoc:'*', loai:'tiet-kiem'},
    {ma:'DRE100',gia:100000,  data:'500MB',                        han:30, phamVi:'158 quốc gia, vùng lãnh thổ', nuoc:'*', loai:'tiet-kiem'},
  ]
};
window.LOAI_GOI = {'rieng':'Gói riêng','data':'Data','khong-gioi-han':'Không giới hạn','thoai-sms':'Thoại – SMS','combo':'Combo','tiet-kiem':'Tiết kiệm'};
