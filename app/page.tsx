export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0c10] text-white font-sans selection:bg-purple-500/30 scroll-smooth">
      {/* Header */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto sticky top-0 bg-[#0a0c10]/80 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Thu Ngan.
        </h1>
        <div className="hidden md:flex space-x-8 text-sm text-gray-400">
          <a href="#home" className="hover:text-white transition">Trang chủ</a>
          <a href="#about" className="hover:text-white transition">Giới thiệu</a>
          <a href="#projects" className="hover:text-white transition">Kinh nghiệm</a>
          <a href="#contact" className="hover:text-white transition">Liên hệ</a>
        </div>
      </nav>

      {/* Hero Section - Ảnh 1 */}
      <section id="home" className="max-w-6xl mx-auto px-8 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-3/5 space-y-6">
          <div className="bg-[#161b22] border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-purple-600"></div>
            <h3 className="text-purple-400 font-semibold tracking-widest uppercase text-sm mb-4">Xin chào, tôi là</h3>
            <h2 className="text-5xl md:text-7xl font-extrabold mb-4 text-white">Trần Thu Ngân</h2>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-400 mb-6 leading-tight">
              <span className="text-white">Phân tích dữ liệu & Chính sách</span> 
            </h2>
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              Tôi là sinh viên năm 3 tại UEB, hiện đang thực tập tại SSI Mỹ Đình. Tôi mong muốn áp dụng kỹ năng phân tích để giải quyết các vấn đề kinh tế và thị trường.
            </p>
            <div className="flex space-x-4 mt-8">
              <a href="#projects" className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 rounded-full font-bold hover:scale-105 transition shadow-lg shadow-purple-500/20">
                Xem dự án
              </a>
              <a href="#contact" className="border border-gray-700 px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition">
                Liên hệ tôi
              </a>
            </div>
          </div>
        </div>

        <div className="md:w-1/3 mt-12 md:mt-0 relative">
         <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-gray-800 p-2 relative z-10 overflow-hidden shadow-2xl shadow-purple-500/20">
   <img 
      src="/me.jpg" 
      alt="Trần Thu Ngân" 
      className="w-full h-full object-cover rounded-full"
   />
</div>
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-600/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-600/20 blur-3xl rounded-full"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-4xl mx-auto px-8 py-20">
        <h3 className="text-3xl font-bold mb-8 border-b-2 border-purple-500 inline-block">Về tôi</h3>
        <p className="text-lg leading-relaxed text-gray-400">
          Sinh viên năm 3 chuyên ngành Phân tích dữ liệu và Chính sách, định hướng phát triển trong lĩnh vực tài chính– chứng khoán. Tôi có nền tảng cơ bản về phân tích và xử lí số liệu, cùng với kỹ năng giao tiếp và tư duy học hỏi
nhanh, sẵn sàng thích nghi và phát triển trong môi trường làm việc chuyên nghiệp. Tôi mong muốn được học hỏi và tích lũy kinh nghiệm thực tế tại vị trí Thực tập sinh.
        </p>
      </section>

      {/* Experience/Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto px-8 py-20 bg-[#0d1117]/50 rounded-3xl border border-gray-800/50">
         <h3 className="text-3xl font-bold mb-12 text-center text-white">Dự án & <span className="text-blue-500">Kinh nghiệm</span></h3>
         <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#161b22] rounded-2xl p-6 border border-gray-800 hover:border-blue-500 transition group">
               <div className="text-blue-500 mb-4 font-bold text-sm uppercase">Internship</div>
               <h4 className="font-bold text-xl mb-2">Thực tập sinh SSI</h4>
               <p className="text-gray-400 text-sm">Hỗ trợ tư vấn đầu tư và phân tích tại SSI Mỹ Đình.</p>
            </div>
            <div className="bg-[#161b22] rounded-2xl p-6 border border-gray-800 hover:border-purple-500 transition group">
               <div className="text-purple-500 mb-4 font-bold text-sm uppercase">Research</div>
               <h4 className="font-bold text-xl mb-2">Olive Young Report</h4>
               <p className="text-gray-400 text-sm">Nghiên cứu mô hình bán lẻ và chiến lược mỹ phẩm Hàn Quốc.</p>
            </div>
            <div className="bg-[#161b22] rounded-2xl p-6 border border-gray-800 hover:border-blue-500 transition group">
               <div className="text-blue-500 mb-4 font-bold text-sm uppercase">Analysis</div>
               <h4 className="font-bold text-xl mb-2">Carbon Emission</h4>
               <p className="text-gray-400 text-sm">Phân tích hiệu quả năng lượng tại khu vực Hà Nội.</p>
            </div>
         </div>
      </section>

      {/* Contact Section - Ảnh 2 */}
      <section id="contact" className="max-w-6xl mx-auto px-8 py-20">
        <div className="bg-gradient-to-br from-[#161b22] to-[#0a0c10] rounded-3xl p-10 border border-gray-800 shadow-2xl">
          <h3 className="text-3xl font-bold mb-10 text-center">Thông tin <span className="text-purple-500">Liên hệ</span></h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 bg-[#0d1117] rounded-2xl border border-gray-800 hover:scale-105 transition">
              <div className="text-blue-500 mb-4">📧</div>
              <p className="text-gray-400 text-sm mb-1 font-semibold uppercase">Email</p>
              <p className="text-white text-sm break-all text-center">tranthunganvts@gmail.com</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-[#0d1117] rounded-2xl border border-gray-800 hover:scale-105 transition">
              <div className="text-purple-500 mb-4">📞</div>
              <p className="text-gray-400 text-sm mb-1 font-semibold uppercase">Điện thoại</p>
              <p className="text-white text-lg font-bold text-center">0866.095.984</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-[#0d1117] rounded-2xl border border-gray-800 hover:scale-105 transition">
              <div className="text-green-500 mb-4">📍</div>
              <p className="text-gray-400 text-sm mb-1 font-semibold uppercase">Địa chỉ</p>
              <p className="text-white text-sm text-center font-medium">Nam Từ Liêm, Hà Nội</p>
            </div>
          </div>
          <div className="mt-12 text-center">
             <p className="text-gray-500 text-sm mb-4">Tôi luôn sẵn sàng cho các cơ hội hợp tác mới!</p>
             <a href="mailto:tranthunganvts@gmail.com" className="inline-block bg-white text-black px-10 py-3 rounded-full font-bold hover:bg-gray-200 transition">
                Gửi Mail Ngay
             </a>
          </div>
        </div>
      </section>

      <footer className="text-center py-12 text-gray-600 border-t border-gray-900">
        <p>© 2026 Trần Thu Ngân. Chúc bạn một ngày tốt lành!</p>
      </footer>
    </div>
  )
}