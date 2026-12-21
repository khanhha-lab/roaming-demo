/* Demo giao diện Roaming – dữ liệu mẫu + header/footer dùng chung + tìm kiếm chạy thật + ghim ghi chú */
const FLAG = iso => `https://flagcdn.com/w80/${iso}.png`;

const COUNTRIES = [
  {n:'Trung Quốc',s:'trung-quoc',i:'cn',p:50000,r:'Đông Á',a:['trung quoc','tq','china','trung','bac kinh','thuong hai','quang chau']},
  {n:'Hàn Quốc',s:'han-quoc',i:'kr',p:35000,r:'Đông Á',a:['han quoc','han','korea','seoul','busan']},
  {n:'Đài Loan',s:'dai-loan',i:'tw',p:35000,r:'Đông Á',a:['dai loan','taiwan','dai bac']},
  {n:'Hồng Kông',s:'hong-kong',i:'hk',p:35000,r:'Đông Á',a:['hong kong','hk','huong cang']},
  {n:'Nhật Bản',s:'nhat-ban',i:'jp',p:35000,r:'Đông Á',a:['nhat ban','nhat','japan','tokyo','osaka']},
  {n:'Singapore',s:'singapore',i:'sg',p:35000,r:'Đông Nam Á',a:['singapore','sing','sin']},
  {n:'Malaysia',s:'malaysia',i:'my',p:50000,r:'Đông Nam Á',a:['malaysia','ma lai','kuala lumpur']},
  {n:'Thái Lan',s:'thai-lan',i:'th',p:50000,r:'Đông Nam Á',a:['thai lan','thai','thailand','bangkok']},
  {n:'Lào',s:'lao',i:'la',p:25000,r:'Đông Nam Á',a:['lao','laos','vientiane']},
  {n:'Campuchia',s:'campuchia',i:'kh',p:25000,r:'Đông Nam Á',a:['campuchia','cam','cambodia','phnom penh']},
  {n:'Mỹ',s:'my',i:'us',p:35000,r:'Châu Mỹ',a:['my','usa','hoa ky','america']},
  {n:'Úc',s:'uc',i:'au',p:35000,r:'Châu Đại Dương',a:['uc','australia','sydney']},
  {n:'UAE',s:'cac-tieu-vuong-quoc-a-rap-thong-nhat-uae',i:'ae',p:50000,r:'Trung Đông',a:['uae','dubai','a rap']},
  {n:'Nga',s:'nga',i:'ru',p:50000,r:'Châu Âu',a:['nga','russia','moscow']},
];
const REGION_PACKS = [ /* t: kv = khu vực, tc = toàn cầu */
  {n:'Gói Đông Nam Á',t:'kv',s:'dong-nam-a',d:'9 nước ASEAN · từ 100.000đ',a:['dong nam a','asean']},
  {n:'Gói Đông Dương',t:'kv',s:'dong-duong',d:'Lào · Campuchia · 25.000đ/ngày',a:['dong duong']},
  {n:'Gói Châu Âu',t:'kv',s:'chau-au',d:'43 nước · 5GB/15 ngày',a:['chau au','europe']},
  {n:'Roaming toàn cầu',t:'tc',s:'roaming-toan-cau',d:'176 nước · 1GB/3 ngày',a:['toan cau','nhieu nuoc','global']},
  {n:'Roaming không giới hạn',t:'tc',s:'roaming-khong-gioi-han',d:'[mô tả gói]',a:['khong gioi han']},
  {n:'Combo Data, Thoại, SMS',t:'tc',s:'combo',d:'[mô tả gói]',a:['combo','thoai','sms']},
];
/* Tiêu đề bài viết THẬT đang có trên vietteltelecom.vn (đường dẫn mới đề xuất: /vx/roaming/tin-tuc/<slug>) */
const POSTS = [
  {t:'[Chi tiết A - Z] Sim du lịch Trung Quốc và kinh nghiệm mua',c:'SIM du lịch',k:['trung-quoc'],d:'12/2026'},
  {t:'Lưu ngay: 4 kinh nghiệm mua SIM du lịch Trung Quốc cực hữu ích',c:'SIM du lịch',k:['trung-quoc'],d:'11/2026'},
  {t:'Mua SIM Trung Quốc ở đâu tiện lợi, nhanh chóng và tiết kiệm?',c:'SIM du lịch',k:['trung-quoc'],d:'11/2026'},
  {t:'Hướng dẫn chi tiết 2 cách đăng ký 4G SIM Trung Quốc chỉ trong 1 phút',c:'Hướng dẫn',k:['trung-quoc'],d:'10/2026'},
  {t:'Giải đáp thắc mắc chuyển vùng quốc tế Viettel sang Trung Quốc',c:'Hỏi đáp',k:['trung-quoc'],d:'10/2026'},
  {t:'4 Kinh nghiệm thuê WiFi du lịch Trung Quốc và giải pháp hòa mạng',c:'Kinh nghiệm theo nước',k:['trung-quoc'],d:'09/2026'},
  {t:'Hướng dẫn cách chuyển vùng từ Trung Quốc về Việt Nam đơn giản',c:'Hướng dẫn',k:['trung-quoc'],d:'09/2026'},
  {t:'Roaming Viettel Hàn Quốc - Cách đăng kí và các gói cước ưu đãi nhất',c:'Gói cước',k:['han-quoc'],d:'12/2026'},
  {t:'Tất tần tật về SIM du lịch Hàn Quốc và giải pháp hòa mạng tốt nhất',c:'SIM du lịch',k:['han-quoc'],d:'11/2026'},
  {t:'Giải đáp chi tiết: SIM Viettel có dùng được ở Hàn Quốc không',c:'Hỏi đáp',k:['han-quoc'],d:'10/2026'},
  {t:'Hướng dẫn đăng ký Roaming Viettel tại Nhật cực ĐƠN GIẢN',c:'Hướng dẫn',k:['nhat-ban'],d:'12/2026'},
  {t:'6+ Thông tin QUAN TRỌNG cần biết khi mua SIM du lịch Nhật Bản',c:'SIM du lịch',k:['nhat-ban'],d:'11/2026'},
  {t:'Thuê cục phát Wifi đi Nhật và 5+ điều cần nắm rõ',c:'Kinh nghiệm theo nước',k:['nhat-ban'],d:'10/2026'},
  {t:'Kinh nghiệm Roaming Thái Lan - Gợi ý giải pháp tối ưu',c:'Kinh nghiệm theo nước',k:['thai-lan'],d:'12/2026'},
  {t:'SIM du lịch Thái Lan: A - Z mọi thông tin mà du khách cần biết',c:'SIM du lịch',k:['thai-lan'],d:'11/2026'},
  {t:'4 Kinh nghiệm mua SIM du lịch Đài Loan cho người lần đầu sử dụng',c:'SIM du lịch',k:['dai-loan'],d:'11/2026'},
  {t:'Tổng hợp thông tin về SIM du lịch Singapore mới nhất 2025',c:'SIM du lịch',k:['singapore'],d:'10/2026'},
  {t:'Kinh nghiệm mua SIM du lịch Malaysia và giải pháp hòa mạng tối ưu',c:'SIM du lịch',k:['malaysia'],d:'10/2026'},
  {t:'Các loại SIM du lịch Châu Á và giải pháp tiết kiệm chi phí',c:'SIM du lịch',k:['dong-nam-a','trung-quoc','han-quoc','nhat-ban','thai-lan'],d:'12/2026'},
  {t:'Data roaming là gì? Cách sử dụng data roaming tiết kiệm nhất',c:'Hướng dẫn',k:['chung'],d:'12/2026'},
  {t:'Bật mí 5+ Cách kiểm soát chi phí data roaming',c:'Hướng dẫn',k:['chung'],d:'11/2026'},
  {t:'Hướng dẫn chuyển vùng dữ liệu (Data roaming) trên iPhone trong 1 phút',c:'Hướng dẫn',k:['chung'],d:'11/2026'},
  {t:'Bật mí cách giữ số điện thoại khi đi nước ngoài cực dễ dàng và tiện lợi',c:'Hỏi đáp',k:['chung'],d:'10/2026'},
  {t:'Tổng hợp 5+ các gói cước data roaming Viettel mới nhất 2025',c:'Gói cước',k:['chung'],d:'12/2026'},
];
const GUIDES = [
  {t:'Bật Data Roaming và VoLTE',a:['bat data','data roaming','volte','cai dat']},
  {t:'Cài đặt chọn mạng thủ công',a:['chon mang','mang','cai dat']},
  {t:'Kiểm soát data roaming trên thiết bị',a:['kiem soat','luu luong','data']},
  {t:'Cách đăng ký gói cước',a:['dang ky','goi cuoc','dang ki']},
];
const THUMB = ['','t2','t3'];
const vnd = x => x.toLocaleString('vi-VN') + 'đ';
const norm = s => (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim();
/* Từ chỉ ý định – bỏ đi khi so tên nước: "sim trung quốc", "roaming tq", "đi nhật mua sim gì" */
const STOP = ['sim','roaming','chuyen vung','quoc te','data','4g','5g','3g','goi','cuoc','mang','di','du lich','dang ky','viettel','o','tai','sang','gi','mua','wifi','esim','nuoc ngoai'];
function intentStrip(q){let x=' '+norm(q)+' ';STOP.forEach(w=>{x=x.replace(new RegExp(' '+w+' ','g'),' ')});return x.trim();}
function matchCountries(q){const n=norm(q),core=intentStrip(q);if(!n)return[];
  const has=(s,a)=>(' '+s+' ').includes(' '+a+' ');
  return COUNTRIES.filter(c=>c.a.some(a=>(core&&(a.startsWith(core)||has(core,a)))||has(n,a))).slice(0,4);}
function matchPacks(q){const n=norm(q);return REGION_PACKS.filter(p=>p.a.some(a=>n.includes(a)));}
function matchPosts(q,countries){const n=norm(q),core=intentStrip(q);const slugs=countries.map(c=>c.s);
  const words=n.split(' ').filter(w=>w.length>1);
  return POSTS.map(p=>{let sc=0;const tn=norm(p.t);
    if(p.k.some(k=>slugs.includes(k)))sc+=5;
    words.forEach(w=>{if(tn.includes(w))sc+=1});
    if(core&&tn.includes(core))sc+=2;
    return{...p,sc}}).filter(p=>p.sc>=2).sort((a,b)=>b.sc-a.sc);}
function matchGuides(q){const n=norm(q);return GUIDES.filter(g=>g.a.some(a=>n.includes(a)));}
function hl(text,q){const ws=norm(q).split(' ').filter(w=>w.length>1);let out=text;
  /* tô đậm theo từ có dấu trong tiêu đề */
  const parts=text.split(/(\s+)/);return parts.map(p=>ws.includes(norm(p))?`<mark>${p}</mark>`:p).join('');}

/* ---------- Ghi chú ghim (mã khớp cột "Ghim demo" trong Sheet) ---------- */
const NOTES = {
  'C-01':'Menu sáng đúng mục đang xem. Hiện tại trang gói Trung Quốc vẫn sáng "Trang chủ".',
  'C-02':'Menu, thẻ nước, footer dùng thẻ <a href> thật (hiện cả trang chỉ có 2 link, còn lại là onClick): mở được tab mới, Back đúng, Google đi được tới trang gói. Menu "Mua gói" trỏ về /vx/roaming#goi-cuoc.',
  'C-09':'Menu "Mua gói" GIỮ NGUYÊN mega menu đang có (tab Quốc gia 14 nước / Khu vực 3 gói / Toàn cầu 5 gói, đúng thứ tự hiện tại). Chỉ đổi: mỗi mục là <a href> thật tới trang gói /mua-goi/{slug} (hiện đang onClick) + thêm link "Xem tất cả gói cước" về khối gói trên trang chủ (thay trang /cac-nuoc đã bỏ). Mở được bằng rê chuột, bấm và phím Tab.',
  'C-04':'Breadcrumb hiển thị dưới header, trên H1 + schema BreadcrumbList. Mục đầu "Trang chủ" trỏ về https://vietteltelecom.vn/ để nhận sức mạnh domain gốc.',
  'C-08':'Footer bổ sung cột Tin tức/Cẩm nang + link về trang chủ Viettel Telecom.',
  'TC-01':'Ô tìm kiếm gõ tự do: hiểu "sim/roaming/data + tên nước", không dấu, viết tắt (tq, hk). Gợi ý chia nhóm Gói cước / Bài viết / Hướng dẫn; Enter → trang kết quả.',
  'TC-02':'Thẻ H1 duy nhất: "Viettel Roaming – Chuyển vùng quốc tế, giữ trọn kết nối" (đúng tab Quy định heading). Giữ kiểu chữ hero 2 dòng; dấu "–" chỉ có trong mã.',
  'TC-08':'Mục hỏi đáp có ô tìm câu hỏi + chip "Từ khóa hot". Chip lấy theo các từ khóa được tìm nhiều nhất trong bộ từ khóa roaming (chuyển vùng dữ liệu là gì, chuyển vùng quốc tế Viettel, roaming là gì, phí, đăng ký khi đang ở nước ngoài…), rà lại mỗi quý. Bấm chip → lọc + mở câu khớp; không khớp → gợi ý tìm toàn trang + hotline 198. Mọi câu hỏi vẫn nằm sẵn trong HTML (nút Xem thêm chỉ ẩn bằng CSS) để Google và schema FAQPage đọc đủ.',
  'TC-04':'Khối blog "Cẩm nang roaming": lọc theo nước phổ biến, 6 bài mới nhất, link sang /vx/roaming/tin-tuc. Giữ khách trong giao diện roaming + đẩy link nội bộ cho bài.',
  'TC-05':'FAQ mở 5–6 câu ngay trên trang (hiện chỉ 2 câu + Xem tất cả). Có thể gắn FAQPage schema, hỗ trợ GEO.',
  'TC-07':'Nút Xem thêm chỉ MỞ phần đã có sẵn trong HTML (đủ 170 nước), không gọi JS tải thêm – Google đọc được hết danh sách. Mặc định hiện 9 nước HOT.',
  'TC-09':'Chốt 21/12: BỎ trang danh mục /vx/roaming/cac-nuoc. Toàn bộ danh sách gói (quốc gia, khu vực, toàn cầu) nằm ở khối này (#goi-cuoc). 301 /cac-nuoc, /cac-nuoc?tab=2, ?tab=3 và /mua-goi (không slug) về /vx/roaming#goi-cuoc. Menu "Mua gói" trỏ về đây. Lý do: /cac-nuoc không lên TOP từ khóa nào và sẽ tranh từ "gói cước roaming/chuyển vùng quốc tế viettel" với chính trang chủ.',
  'TC-10':'Tab Quốc gia / Khu vực / Toàn cầu đổi nội dung ngay trên trang (cả 3 nhóm có sẵn trong HTML, tab chỉ ẩn/hiện). Mỗi nhóm có 1 H3. Thẻ nước/gói là <a href> tới trang gói /mua-goi/{slug}.',
  'TC-11':'Lọc theo châu lục + sắp xếp (chuyển từ trang danh mục cũ sang). Thẻ nước: cờ + tên + giá + 1 dòng điểm nổi bật + nhãn HOT; tên nước là chữ thường trong link, không dùng heading.',
  'SP-02':'Breadcrumb: Trang chủ › Roaming › Trung Quốc (bỏ cấp "Mua gói" vì trang danh mục /cac-nuoc đã bỏ). URL giữ nguyên /vx/roaming/mua-goi/{nước}.',
  'SP-03':'H1 theo khuôn chung 170 nước: "Gói cước Roaming {Nước} Viettel". Giá đặt ở dòng ngay dưới H1 và trong title/meta (tab Quy định heading).',
  'SP-04':'Ô không chọn được: viền nét đứt, chữ đủ tương phản, rê chuột/chạm hiện lý do ("Chưa có gói 5 ngày tại Trung Quốc").',
  'SP-05':'Mobile: thanh dính đáy màn hình luôn hiện giá + nút Đăng ký (hiện giá và nút nằm dưới màn hình đầu).',
  'SP-06':'Thông tin riêng cho Trung Quốc: mạng đối tác, lưu ý khi dùng (nội dung chờ Viettel xác nhận).',
  'SP-07':'Lấp khoảng trống cột trái (desktop) bằng khối "Vì sao chọn gói này tại Trung Quốc".',
  'SP-08':'Bảng so sánh các gói dùng được tại Trung Quốc, gói đang chọn tô nền.',
  'SP-09':'FAQ riêng Trung Quốc thay FAQ chung 2 câu.',
  'SP-10':'Khối blog "Kinh nghiệm dùng mạng ở Trung Quốc": lấy bài có gắn nước Trung Quốc.',
  'SP-11':'Gói liên quan: nước hay đi kèm (Hồng Kông, Đài Loan) + gói khu vực/toàn cầu có Trung Quốc.',
  'SP-14':'Chip từ khóa hot theo nước (sinh từ khuôn: SIM {nước}, mua SIM {nước} ở đâu, đăng ký roaming {nước}…). Cách chạy giống TC-08.',
  'SP-15':'Khối bài viết SEO ngay trong trang sản phẩm (mỗi nước 1 bài riêng, tránh trùng nội dung 170 trang). Mặc định hiện ~400px đầu + nút Xem thêm; toàn bộ bài vẫn nằm sẵn trong HTML (chỉ ẩn bằng CSS) để Google đọc đủ. Bài dùng H2 cho tiêu đề khối, H3 cho các mục; có ảnh + alt, bullet, bảng, danh sách bước, link nội bộ.',
  'SP-13':'Schema Product + Offer (giá, tiền tệ VND).',
  'TK-01':'Trang kết quả /vx/roaming/tim-kiem?q=… (noindex, follow): khớp nhất lên đầu, sau đó tab Gói cước / Bài viết / Hướng dẫn, có đếm số kết quả.',
  'TK-02':'Khi không có kết quả: nói rõ, gợi ý nước phổ biến + hotline, không chỉ báo lỗi.',
  'TK-03':'Gợi ý khi gõ: danh sách link (không dùng ô tick chọn nhiều nước như hiện tại).',
  'TT-01':'Trang danh mục tin tức roaming: /vx/roaming/tin-tuc (hiện URL này đang hiện lại nội dung trang chủ). H1 "Tin tức Roaming Viettel"; H2 "Bài viết mới nhất", "Kinh nghiệm roaming theo quốc gia"; tiêu đề bài trong danh sách là H3.',
  'TT-02':'Chuyên mục là link tới URL riêng /vx/roaming/tin-tuc/<chuyen-muc>.',
  'TT-03':'Lọc theo nước: nối bài với trang gói của nước đó.',
  'TT-04':'Phân trang bằng link thật (?page=2), không dùng cuộn vô hạn.',
  'TT-05':'Cột phải: gói HOT + chủ đề phổ biến, kéo khách từ bài sang trang mua gói.',
  'TT-06':'Bài viết: breadcrumb + H1 + tác giả + ngày cập nhật (E-E-A-T) + schema Article.',
  'TT-07':'Mục lục tự sinh từ H2.',
  'TT-08':'Hộp gói cước chèn giữa bài, tự đổi theo nước của bài (bài Trung Quốc → gói Trung Quốc).',
  'TT-11':'Bảng gói cước TỰ SINH bằng code, không gõ tay trong bài: bài chỉ chứa 1 mã nhúng (VD [bang-goi-roaming nuoc="trung-quoc"]), hệ thống lấy gói đang bán từ bảng giá gói cước (1 nguồn duy nhất – demo: assets/goi-cuoc.js) → lọc gói dùng được tại nước của bài (bài Trung Quốc chỉ hiện gói dùng được ở Trung Quốc, không lẫn gói riêng nước khác) → xếp gói riêng của nước lên đầu, rồi theo giá. Đổi giá / thêm gói / ngừng gói ở nguồn → mọi bài tự cập nhật, ngày cập nhật dưới bảng tự đổi. Bản thật phải render phía máy chủ (bảng có sẵn trong HTML) để Google đọc được. Nút Đăng ký mở sẵn tin nhắn "<mã> gửi 191" trên điện thoại.',
  'TT-12':'Checklist 13 tính năng trình soạn thảo CMS cần có. Bài bên dưới là bản HIỂN THỊ như khi đăng, có đủ: video, ảnh (căn giữa / căn phải chữ chạy quanh, có chú thích), H2/H3/H4, phông + cỡ chữ, đậm/nghiêng/gạch chân, trích dẫn, UL/OL lồng nhau, căn trái/phải/giữa/đều, màu chữ + màu nền, link nội bộ + link ngoài mở tab mới, bảng kẻ tay, đoạn đã xóa định dạng. Bấm "Thử soạn như trên CMS" để sửa thật bằng thanh công cụ; nút </> HTML để ĐĂNG BÀI BẰNG HTML: dán/sửa mã HTML rồi Áp dụng (CMS tự lọc script, onclick, iframe lạ; mã sạch, không dính style của Word/Docs; bảng gói cước giữ dạng mã nhúng). Yêu cầu CMS: link ngoài tự gắn target=_blank rel=noopener; ảnh bắt buộc nhập alt; bảng gói cước là mã nhúng không sửa tay.',
  'TT-09':'Bài liên quan cùng nước/chủ đề + CTA cuối bài.',
};

/* Mega menu "Mua gói": giữ đúng cấu trúc menu hiện tại trên vietteltelecom.vn/vx/roaming (3 tab, cùng danh sách mục) */
const MENU_KV=[['Đông Dương','🌏'],['Đông Nam Á','🌏'],['Châu Âu','🌍']];
const MENU_TC=['Roaming toàn cầu','Roaming không giới hạn','Roaming tiết kiệm','Combo (Data, Thoại, SMS)','Thoại, SMS'];
function megaBuy(){
  const it=(href,ic,t)=>`<a href="${href}">${ic}<span>${t}</span></a>`;
  return `<div class="mega" role="menu">
   <div class="mg-tabs"><button type="button" class="on" data-m="qg">Quốc gia</button><button type="button" data-m="kv">Khu vực</button><button type="button" data-m="tc">Toàn cầu</button></div>
   <div class="mg-body">
    <div class="mg-p" data-m="qg">${COUNTRIES.map(c=>it('san-pham.html',`<img class="flag" src="${FLAG(c.i)}" alt="">`,c.i==='ae'?'Các Tiểu vương quốc Ả Rập Thống nhất':c.n)).join('')}</div>
    <div class="mg-p" data-m="kv" hidden>${MENU_KV.map(k=>it('san-pham.html',`<i class="mg-ic">${k[1]}</i>`,k[0])).join('')}</div>
    <div class="mg-p" data-m="tc" hidden>${MENU_TC.map(k=>it('san-pham.html','<i class="mg-ic">🌐</i>',k)).join('')}</div>
    <a class="mg-all" href="trang-chu.html#goi-cuoc">Xem tất cả gói cước →</a>
   </div><span class="pin" data-id="C-09"></span></div>`;}
function header(active){
  const nav=[['Trang chủ','trang-chu.html','home'],['Mua gói','trang-chu.html#goi-cuoc','buy'],['Hướng dẫn','#','guide'],['Tin tức','tin-tuc.html','news']];
  return `<header class="hd"><div class="wrap"><div class="bar">
   <a class="logo" href="trang-chu.html">viettel<span>ROAMING</span></a>
   <nav class="nav">${nav.map(n=>n[2]==='buy'?`<div class="nav-dd"><a href="${n[1]}" class="${n[2]===active?'on':''}" aria-haspopup="true">${n[0]} ▾</a>${megaBuy()}</div>`:`<a href="${n[1]}" class="${n[2]===active?'on':''}">${n[0]}${n[2]==='guide'?' ▾':''}</a>`).join('')}<span class="pin" data-id="C-01"></span><span class="pin" data-id="C-02"></span></nav>
   <div class="right"><a class="ico" href="tim-kiem.html" title="Tìm kiếm">🔍</a><a class="btn btn-red" href="#">ĐĂNG NHẬP</a><a class="ico burger" href="#">☰</a></div>
  </div></div></header>`;}
function footer(){
  return `<footer class="ft"><div class="wrap"><div class="cols">
   <div><div class="logo" style="color:#fff">viettel<span style="color:#fff">ROAMING</span></div><p>Cùng bạn vi vu đến muôn nơi. Phủ sóng 200+ quốc gia, giữ nguyên số điện thoại.</p><a href="https://vietteltelecom.vn/">← Trang chủ Viettel Telecom</a></div>
   <div><div class="fh" data-nh="Cột footer: div">Gói Roaming HOT</div>${COUNTRIES.slice(0,6).map(c=>`<a href="san-pham.html">Roaming ${c.n}</a>`).join('')}</div>
   <div><div class="fh" data-nh="Cột footer: div">Hướng dẫn</div><a href="#">Bật data Roaming</a><a href="#">Chọn mạng</a><a href="#">Kiểm tra lưu lượng</a></div>
   <div><div class="fh" data-nh="Cột footer: div">Tin tức & cẩm nang <span class="pin" data-id="C-08"></span></div><a href="tin-tuc.html">Kinh nghiệm theo nước</a><a href="tin-tuc.html">SIM du lịch</a><a href="tin-tuc.html">Hỏi đáp roaming</a></div>
  </div><div class="copy">© Viettel Telecom 2015. All rights reserved · Bản demo giao diện đề xuất – không phải trang chính thức</div></div></footer>`;}
function demoBar(cur){
  const pages=[['index.html','Mục lục'],['trang-chu.html','1. Trang chủ'],['san-pham.html','3. Sản phẩm'],['tim-kiem.html?q=sim+trung+qu%E1%BB%91c','4. Tìm kiếm'],['tin-tuc.html','5a. Tin tức'],['tin-tuc-chi-tiet.html','5b. Bài viết']];
  return `<div class="demo-bar"><div class="wrap"><b>DEMO</b>${pages.map(p=>`<a href="${p[0]}" class="${p[0].startsWith(cur)?'on':''}">${p[1]}</a>`).join('')}<span style="margin-left:auto;opacity:.8">Ghim tím = điểm bổ sung (rê chuột để xem)</span></div></div>`;}
function postCard(p,i,noh){return `<article class="post"><a class="thumb ${THUMB[i%3]}" href="tin-tuc-chi-tiet.html">Ảnh bài viết</a><div class="body"><span class="tag">${p.c}</span>${noh?`<div class="pt">`:'<h3>'}<a href="tin-tuc-chi-tiet.html">${p.t}</a>${noh?'</div>':'</h3>'}<div class="m">Cập nhật ${p.d} · 5 phút đọc</div></div></article>`;}
function countryCard(c,hot){return `<a class="cc" href="san-pham.html"><img class="flag" src="${FLAG(c.i)}" alt="Cờ ${c.n}"><div><b>${c.n}</b><div class="pr">Từ <strong>${vnd(c.p)}</strong>/ngày</div><div class="meta">Data tốc độ cao · Giữ số Viettel</div></div>${hot?'<span class="tag hot">HOT</span>':''}</a>`;}

/* ---------- Ô tìm kiếm có gợi ý ---------- */
function bindSearch(root){
  const inp=root.querySelector('input'),box=root.querySelector('.sugg');
  const go=()=>{location.href='tim-kiem.html?q='+encodeURIComponent(inp.value.trim())};
  const render=()=>{const q=inp.value;if(!q.trim()){box.classList.remove('show');return}
    const cs=matchCountries(q),ps=matchPosts(q,cs).slice(0,3),gs=matchGuides(q).slice(0,2),pk=matchPacks(q);
    let h='';
    if(cs.length||pk.length)h+='<div class="sh">Gói cước</div>'+cs.map(c=>`<a href="san-pham.html"><img class="flag" src="${FLAG(c.i)}" alt="">Roaming ${c.n}<small>từ ${vnd(c.p)}</small></a>`).join('')+pk.map(p=>`<a href="san-pham.html">📦 ${p.n}<small>${p.d}</small></a>`).join('');
    if(ps.length)h+='<div class="sh">Bài viết</div>'+ps.map(p=>`<a href="tin-tuc-chi-tiet.html">📄 ${p.t}</a>`).join('');
    if(gs.length)h+='<div class="fh" data-nh="Cột footer: div">Hướng dẫn</div>'+gs.map(g=>`<a href="#">🛠️ ${g.t}</a>`).join('');
    if(!h)h='<div class="sh">Không thấy gợi ý</div><a href="#">Nhấn Enter để tìm trong toàn bộ gói cước và bài viết</a>';
    h+=`<a class="all" href="tim-kiem.html?q=${encodeURIComponent(q)}">Xem tất cả kết quả cho "${q}" →</a>`;
    box.innerHTML=h;box.classList.add('show');};
  inp.addEventListener('input',render);inp.addEventListener('focus',render);
  inp.addEventListener('keydown',e=>{const ls=[...box.querySelectorAll('a')];let i=ls.findIndex(a=>a.classList.contains('hl'));
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!ls.length)return;ls.forEach(a=>a.classList.remove('hl'));
      i=e.key==='ArrowDown'?(i+1)%ls.length:(i<=0?ls.length-1:i-1);ls[i].classList.add('hl');ls[i].scrollIntoView({block:'nearest'});}
    else if(e.key==='Escape'){box.classList.remove('show');}
    else if(e.key==='Enter'){if(i>=0){e.preventDefault();location.href=ls[i].href}else go();}});
  root.querySelector('button')?.addEventListener('click',go);
  document.addEventListener('click',e=>{if(!root.contains(e.target))box.classList.remove('show')});
  if(root.dataset.preview){inp.value=root.dataset.preview;render();}
}

/* ---------- FAQ: ô tìm câu hỏi + chip từ khóa hot ---------- */
function bindFaq(sec){
  const inp=sec.querySelector('.faq-search input'),x=sec.querySelector('.faq-search .x'),cnt=sec.querySelector('.faq-count');
  const items=[...sec.querySelectorAll('details')],chips=[...sec.querySelectorAll('.hotkw .chip')],more=sec.querySelector('.faq-more');
  const open0=items.map(d=>d.open);const tx=items.map(d=>' '+norm(d.querySelector('summary').textContent+' '+(d.dataset.kw||''))+' ');
  const run=(q,fromChip)=>{const n=norm(q);sec.classList.toggle('filtering',!!n);x.style.visibility=n?'visible':'hidden';
    chips.forEach(c=>c.classList.toggle('on',fromChip&&norm(c.dataset.q)===n));
    if(!n){items.forEach((d,i)=>{d.hidden=false;d.open=open0[i]});cnt.innerHTML='';return}
    const ws=n.split(' ');let hit=0;
    items.forEach((d,i)=>{const t=tx[i];
      const ok=ws.every(w=>t.includes(' '+w));d.hidden=!ok;d.open=ok&&hit===0;if(ok)hit++;});
    const lb=inp.value||q;cnt.innerHTML=hit?`Có <b>${hit}</b> câu hỏi khớp "${lb}"`:`Chưa có câu hỏi về "${lb}". <a href="tim-kiem.html?q=${encodeURIComponent(lb)}">Tìm trong gói cước và bài viết →</a> hoặc gọi <b>198</b> (miễn phí).`;};
  inp.addEventListener('input',()=>run(inp.value,false));
  inp.addEventListener('keydown',e=>{if(e.key==='Escape'){inp.value='';run('')}});
  x.addEventListener('click',()=>{inp.value='';run('');inp.focus()});
  chips.forEach(c=>c.addEventListener('click',()=>{const on=c.classList.contains('on');inp.value=on?'':c.textContent;run(on?'':c.dataset.q,true);}));
  more?.addEventListener('click',()=>{sec.classList.add('expanded');more.remove()});
  run('');
}

/* ---------- Khối bài viết thu gọn + Xem thêm ---------- */
function bindMore(sec){const b=sec.querySelector('.pb-more button');
  b.addEventListener('click',()=>{const o=sec.classList.toggle('open');b.textContent=o?'Thu gọn ▴':'Xem thêm ▾';if(!o)sec.scrollIntoView({block:'start'});});}

/* ---------- Bảng gói cước tự sinh từ window.GOI_CUOC ---------- */
function renderGoiCuoc(el){
  const src=window.GOI_CUOC;if(!src){el.innerHTML='<p class="hint">Chưa tải được bảng giá gói cước.</p>';return}
  const nuoc=el.dataset.nuoc,ten=el.dataset.ten;
  const list=src.goi.filter(g=>!g.ngung&&(g.nuoc==='*'||g.nuoc.includes(nuoc)));
  const loais=[...new Set(list.map(g=>g.loai))];
  const st=el._st||(el._st={loai:'all',sort:'gia'});
  const rows=list.filter(g=>st.loai==='all'||g.loai===st.loai).sort((a,b)=>(b.loai==='rieng')-(a.loai==='rieng')||(st.sort==='han'?a.han-b.han||a.gia-b.gia:a.gia-b.gia));
  el.innerHTML=`<div class="gt-head"><b>Gói cước roaming dùng được tại ${ten}</b><span>${list.length} gói cước phù hợp</span></div>
   <div class="gt-tools"><div class="gt-chips"><button type="button" class="chip${st.loai==='all'?' on':''}" data-l="all">Tất cả</button>${loais.map(l=>`<button type="button" class="chip${st.loai===l?' on':''}" data-l="${l}">${LOAI_GOI[l]||l}</button>`).join('')}</div>
    <label class="gt-sort">Sắp xếp <select><option value="gia"${st.sort==='gia'?' selected':''}>Giá thấp → cao</option><option value="han"${st.sort==='han'?' selected':''}>Thời hạn ngắn → dài</option></select></label></div>
   <div class="gt-scroll"><table class="t gt"><thead><tr><th>Tên gói</th><th>Cú pháp đăng ký</th><th>Giá (đ)</th><th>Dung lượng</th><th>Thời hạn</th><th>Phạm vi sử dụng</th><th></th></tr></thead><tbody>
   ${rows.map(g=>`<tr${g.loai==='rieng'?' class="me"':''}><td><a class="gt-ma" href="san-pham.html">${g.ma}</a>${g.loai==='rieng'?`<span class="tag">Riêng ${ten}</span>`:''}</td><td>${g.ma} gửi 191</td><td><b>${g.gia.toLocaleString('vi-VN')}</b></td><td>${g.data}</td><td>${g.han} ngày</td><td>${g.phamVi}</td><td><a class="btn btn-red gt-btn" href="sms:191?&body=${g.ma}">Đăng ký</a></td></tr>`).join('')}
   </tbody></table></div>
   <p class="gt-note">*Bảng tự cập nhật theo bảng giá gói cước Viettel · cập nhật ${src.capNhat}. Giá cước có thể thay đổi theo thời điểm thực tế, vui lòng kiểm tra lại trước khi đăng ký.</p>`;
  el.querySelectorAll('.gt-chips .chip').forEach(c=>c.onclick=()=>{st.loai=c.dataset.l;renderGoiCuoc(el)});
  el.querySelector('select').onchange=e=>{st.sort=e.target.value;renderGoiCuoc(el)};
}

/* ---------- Lớp ghi chú heading: nhãn H1/H2/H3 + dàn heading của trang ---------- */
function headingLayer(){
  const skip=el=>el.closest('.demo-bar,.sugg,.hd,.state');
  const hs=[...document.querySelectorAll('h1,h2,h3')].filter(h=>!skip(h));
  hs.forEach(h=>{const b=document.createElement('span');b.className='hb hb'+h.tagName[1];b.textContent=h.tagName;h.prepend(b);});
  document.querySelectorAll('[data-nh]').forEach(el=>{if(skip(el))return;const b=document.createElement('span');b.className='hb hbn';b.textContent='Không heading';b.title=el.dataset.nh;el.prepend(b);});
  const txt=h=>[...h.childNodes].filter(n=>!(n.classList&&(n.classList.contains('hb')||n.classList.contains('pin'))))
      .map(n=>n.textContent).join('').replace(/\s+/g,' ').trim();
  const n1=hs.filter(h=>h.tagName==='H1').length;
  const panel=document.createElement('div');panel.className='houtline';
  panel.innerHTML=`<div class="ho-h"><b>Dàn heading trang này</b><button type="button" aria-label="Đóng">×</button></div>
   <p class="ho-n">${n1===1?'✓ 1 thẻ H1':'⚠ '+n1+' thẻ H1'} · ${hs.length} heading · khớp tab "Quy định heading Roaming"</p>
   <ol>${hs.map(h=>`<li class="l${h.tagName[1]}"><span class="hb hb${h.tagName[1]}">${h.tagName}</span>${txt(h)||'<i>(nội dung động)</i>'}</li>`).join('')}</ol>
   <p class="ho-n">Nhãn xám <span class="hb hbn">Không heading</span> = chữ trông giống tiêu đề nhưng dùng thẻ p/div (rê chuột vào nhãn để xem lý do). Lặp lại theo danh sách (thẻ nước, thẻ bài) chỉ hiện mẫu.</p>`;
  document.body.appendChild(panel);
  const t=document.createElement('button');t.className='h-toggle';t.textContent='Dàn heading';
  t.onclick=()=>panel.classList.toggle('show');panel.querySelector('button').onclick=()=>panel.classList.remove('show');
  document.body.appendChild(t);
  if(new URLSearchParams(location.search).get('h')==='1')panel.classList.add('show');
}

/* ---------- Khởi tạo chung ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  const b=document.body;
  const hd=document.querySelector('#hd');if(hd)hd.outerHTML=demoBar(b.dataset.page)+header(b.dataset.nav);
  const ft=document.querySelector('#ft');if(ft)ft.outerHTML=footer();
  document.querySelectorAll('[data-posts]').forEach(el=>{
    const key=el.dataset.posts,n=+el.dataset.n||3;
    const list=(key==='all'?POSTS:POSTS.filter(p=>p.k.includes(key))).slice(0,n);
    el.innerHTML=list.map((p,i)=>postCard(p,i,el.hasAttribute('data-noh'))).join('');});
  document.querySelectorAll('[data-countries]').forEach(el=>{
    const all=el.dataset.countries==='all',n=all?COUNTRIES.length:+el.dataset.countries;
    el.innerHTML=COUNTRIES.slice(0,n).map((c,i)=>countryCard(c,i<3).replace('<a class="cc"',`<a class="cc${all&&i>=9?' xtra':''}" data-r="${c.r}"`)).join('');});
  document.querySelectorAll('[data-packs]').forEach(el=>{el.innerHTML=REGION_PACKS.filter(p=>p.t===el.dataset.packs).map(p=>`<a class="cc" href="san-pham.html"><span class="flag" style="display:grid;place-items:center;background:var(--pink)">${p.t==='kv'?'🗺️':'🌏'}</span><div><b>${p.n}</b><div class="pr">${p.d}</div></div></a>`).join('');});
  document.querySelectorAll('[data-ptabs]').forEach(tb=>{const root=tb.parentElement;tb.querySelectorAll('button').forEach(bt=>bt.addEventListener('click',()=>{
    tb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===bt));root.querySelectorAll('.tpanel').forEach(p=>p.hidden=p.dataset.p!==bt.dataset.t);}));});
  document.querySelectorAll('[data-cmore]').forEach(bt=>bt.addEventListener('click',()=>{const g=bt.closest('.tpanel').querySelector('.clist');const o=g.classList.toggle('open');bt.textContent=o?'THU GỌN ▴':'XEM THÊM 170+ QUỐC GIA ▾';}));
  document.querySelectorAll('[data-region]').forEach(w=>w.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{
    w.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===ch));const g=w.closest('.tpanel').querySelector('.clist');const r=ch.dataset.r;
    g.classList.toggle('filtered',r!=='all');g.querySelectorAll('.cc').forEach(c=>c.hidden=r!=='all'&&c.dataset.r!==r);})));
  document.querySelectorAll('.search').forEach(bindSearch);
  document.querySelectorAll('[data-faq]').forEach(bindFaq);
  document.querySelectorAll('[data-more]').forEach(bindMore);
  document.querySelectorAll('[data-goicuoc]').forEach(renderGoiCuoc);
  /* blog tabs theo nước */
  document.querySelectorAll('[data-blogtabs]').forEach(w=>{
    w.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{
      w.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));ch.classList.add('on');
      const g=document.querySelector(w.dataset.blogtabs);const k=ch.dataset.k;
      g.innerHTML=(k==='all'?POSTS:POSTS.filter(p=>p.k.includes(k))).slice(0,6).map(postCard).join('');}));});
  /* chọn gói */
  document.querySelectorAll('.opts').forEach(g=>g.addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o||o.classList.contains('off'))return;
    g.querySelectorAll('.opt').forEach(x=>x.classList.remove('on'));o.classList.add('on');}));
  /* ghim */
  document.querySelectorAll('.pin').forEach(p=>{const id=p.dataset.id;p.textContent=id;p.dataset.note=id+': '+(NOTES[id]||'');});
  if(new URLSearchParams(location.search).get('pins')==='0')b.classList.add('nopins');
  const t=document.createElement('button');t.className='pin-toggle';
  const lab=()=>t.textContent=b.classList.contains('nopins')?'Hiện ghi chú demo':'Ẩn ghi chú demo';lab();
  t.onclick=()=>{b.classList.toggle('nopins');lab()};document.body.appendChild(t);
  document.querySelectorAll('.nav-dd').forEach(dd=>{let t;const open=()=>{clearTimeout(t);dd.classList.add('open')},close=()=>{t=setTimeout(()=>dd.classList.remove('open'),350)};
    dd.addEventListener('mouseenter',open);dd.addEventListener('mouseleave',close);
    dd.addEventListener('keydown',e=>{if(e.key==='Escape'){dd.classList.remove('open');dd.querySelector('a').focus()}});
    document.addEventListener('click',e=>{if(!dd.contains(e.target))dd.classList.remove('open')});});
  document.querySelectorAll('.mega').forEach(m=>m.querySelectorAll('.mg-tabs button').forEach(b=>{const go=()=>{m.querySelectorAll('.mg-tabs button').forEach(x=>x.classList.toggle('on',x===b));m.querySelectorAll('.mg-p').forEach(p=>p.hidden=p.dataset.m!==b.dataset.m);};b.addEventListener('click',go);b.addEventListener('mouseenter',go);}));
  if(typeof pageInit==='function')pageInit();
  headingLayer();
});
