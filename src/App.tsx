import { useState, useEffect, useRef } from "react";

import logoMaster from './assets/Gemini_Generated_Image_o340two340two340.png';

// ============================================================
// TYPES
// ============================================================
interface Course {
  icon: string;
  title: string;
  desc: string;
  duration: string;
  level: string;
  tag: string;
}

interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

// ============================================================
// DATA
// ============================================================
const COURSES: Course[] = [
  {
    icon: "📊",
    title: "Excel & Google Sheets",
    desc: "Thành thạo hàm, PivotTable, Dashboard chuyên nghiệp từ cơ bản đến nâng cao.",
    duration: "30 buổi",
    level: "Cơ bản → Nâng cao",
    tag: "Bán chạy",
  },
  {
    icon: "📝",
    title: "Word & Google Docs",
    desc: "Soạn thảo văn bản chuẩn công sở, trình bày báo cáo, hợp đồng chuyên nghiệp.",
    duration: "20 buổi",
    level: "Cơ bản",
    tag: "Phổ biến",
  },
  {
    icon: "🖥️",
    title: "PowerPoint & Canva",
    desc: "Thiết kế slide thuyết trình ấn tượng, tư duy trình bày hiệu quả.",
    duration: "20 buổi",
    level: "Cơ bản → Trung cấp",
    tag: "Mới",
  },
  {
    icon: "💻",
    title: "Lập trình Python",
    desc: "Tự động hóa công việc văn phòng, xử lý dữ liệu, viết script tiết kiệm thời gian.",
    duration: "45 buổi",
    level: "Cơ bản → Trung cấp",
    tag: "Hot",
  },
  {
    icon: "🌐",
    title: "Thiết kế Web",
    desc: "HTML, CSS, JavaScript — xây dựng trang web từ đầu, responsive & hiện đại.",
    duration: "50 buổi",
    level: "Cơ bản → Nâng cao",
    tag: "Hot",
  },
  {
    icon: "📈",
    title: "Kỹ năng mềm & Sự nghiệp",
    desc: "Giao tiếp công sở, quản lý thời gian, lập kế hoạch và phát triển bản thân.",
    duration: "15 buổi",
    level: "Mọi cấp độ",
    tag: "Miễn phí",
  },
];

const STATS = [
  { value: "5,000+", label: "Học viên" },
  { value: "98%", label: "Hài lòng" },
  { value: "20+", label: "Khoá học" },
  { value: "Since 2026", label: "Thành lập" },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Nguyễn Minh Khôi",
    role: "Nhân viên kế toán",
    text: "Sau khoá Excel tại VM, mình tiết kiệm được 3 tiếng mỗi ngày nhờ tự động hóa báo cáo. Giảng viên nhiệt tình, giải thích rất dễ hiểu!",
    avatar: "👨‍💼",
  },
  {
    name: "Trần Thị Lan",
    role: "Sinh viên năm 3",
    text: "Mình không có nền tảng IT nhưng khoá Python ở đây giúp mình tự viết tool xử lý dữ liệu luận văn. Cực kỳ hữu ích!",
    avatar: "👩‍🎓",
  },
  {
    name: "Phạm Quốc Hùng",
    role: "Trưởng phòng hành chính",
    text: "Đội ngũ VM rất chuyên nghiệp. Khoá PowerPoint giúp cả team mình tự tin thuyết trình trước ban lãnh đạo hơn nhiều.",
    avatar: "👨‍💻",
  },
];

// ============================================================
// ANIMATED COUNTER
// ============================================================
function AnimatedCounter({ value }: { value: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const num = parseInt(value.replace(/\D/g, ""));
          if (isNaN(num)) { setDisplay(value); return; }
          let start = 0;
          const step = Math.ceil(num / 40);
          const timer = setInterval(() => {
            start += step;
            if (start >= num) { setDisplay(value); clearInterval(timer); }
            else setDisplay(start.toLocaleString() + (value.includes("+") ? "+" : value.includes("%") ? "%" : ""));
          }, 30);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(10,22,50,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,165,0,0.15)" : "none",
        transition: "all 0.4s ease",
        padding: "0 clamp(1rem,4vw,3rem)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", height: 68, justifyContent: "space-between" }}>
        {/* Logo */}
<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
  {/* Thay thế phần div chứa text "VM" bằng thẻ img */}
  <div style={{
        width: 42, height: 42, borderRadius: "50%",
        border: "2px solid #f97316",
        overflow: "hidden", display: "flex", 
        alignItems: "center", justifyContent: "center",
        backgroundColor: "#fff"
      }}>
        {/* 2. Sử dụng biến đã import vào src */}
        <img 
          src={logoMaster} 
          alt="Master Văn Phòng" 
          style={{ width: "100%", height: "100%", objectFit: "cover" }} 
        />
      </div>

  <div>
    <div style={{ 
      fontFamily: "'Montserrat',sans-serif", 
      fontWeight: 800, 
      fontSize: 15, 
      color: "#fff", 
      lineHeight: 1.1 
    }}>
      MASTER VĂN PHÒNG
    </div>
    <div style={{ 
      fontFamily: "'Montserrat',sans-serif", 
      fontWeight: 400, 
      fontSize: 9.5, 
      color: "#f97316", 
      letterSpacing: 1.5, 
      textTransform: "uppercase" 
    }}>
      Trung tâm đào tạo tin học
    </div>
  </div>
</div>

        {/* Links desktop */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {["Trang chủ", "Khoá học", "Lộ trình", "Về chúng tôi", "Liên hệ"].map((item) => (
            <a key={item} href="#" style={{
              fontFamily: "'Montserrat',sans-serif", fontSize: 13.5, fontWeight: 600,
              color: "rgba(255,255,255,0.85)", textDecoration: "none",
              transition: "color 0.2s", letterSpacing: 0.3,
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "#f97316")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
            >{item}</a>
          ))}
          <a href="#" style={{
            background: "linear-gradient(90deg,#f97316,#ea580c)",
            color: "#fff", padding: "9px 22px", borderRadius: 6,
            fontFamily: "'Montserrat',sans-serif", fontSize: 13, fontWeight: 700,
            textDecoration: "none", letterSpacing: 0.4,
            boxShadow: "0 4px 16px rgba(249,115,22,0.4)",
          }}>Đăng ký ngay</a>
        </div>
      </div>
    </nav>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #040d1f 0%, #0a1632 40%, #0d1f4a 70%, #0a1632 100%)",
      display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
      padding: "120px clamp(1rem,5vw,3rem) 80px",
    }}>
      {/* Decorative background circles */}
      {[
        { size: 600, top: -200, left: -200, opacity: 0.06 },
        { size: 400, top: 100, right: -100, opacity: 0.05 },
        { size: 300, bottom: -80, left: "30%", opacity: 0.04 },
      ].map((c, i) => (
        <div key={i} style={{
          position: "absolute",
          width: c.size, height: c.size, borderRadius: "50%",
          background: "radial-gradient(circle, #f97316, #1a3a6b)",
          opacity: c.opacity,
          top: c.top, left: (c as any).left, right: (c as any).right, bottom: (c as any).bottom,
          pointerEvents: "none",
        }} />
      ))}

      {/* Grid lines */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", flexDirection: "column", gap: 0 }}>
        {/* Badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
          <span style={{
            background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.4)",
            color: "#f97316", padding: "5px 16px", borderRadius: 20,
            fontFamily: "'Montserrat',sans-serif", fontSize: 11.5, fontWeight: 700, letterSpacing: 1.5,
            textTransform: "uppercase",
          }}>🏆 Trung tâm hàng đầu TP.HCM</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "'Montserrat',sans-serif",
          fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
          fontWeight: 900, color: "#fff", margin: 0,
          lineHeight: 1.12, letterSpacing: -1,
          maxWidth: 780,
        }}>
          Làm Chủ Tin Học Văn Phòng —{" "}
          <span style={{
            background: "linear-gradient(90deg,#f97316,#fb923c)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Bứt Phá Sự Nghiệp</span>
        </h1>

        <p style={{
          fontFamily: "'Inter',sans-serif", fontSize: "clamp(1rem,2vw,1.15rem)",
          color: "rgba(255,255,255,0.65)", lineHeight: 1.8,
          maxWidth: 560, marginTop: 24,
        }}>
          Khoá học thực chiến từ Excel, Word, PowerPoint đến lập trình Python & thiết kế Web.
          Học đi làm ngay — cam kết 98% học viên hài lòng.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 40 }}>
          <a href="#" style={{
            background: "linear-gradient(90deg,#f97316,#ea580c)",
            color: "#fff", padding: "16px 36px", borderRadius: 8,
            fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 15,
            textDecoration: "none", letterSpacing: 0.4,
            boxShadow: "0 8px 32px rgba(249,115,22,0.45)",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(249,115,22,0.6)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(249,115,22,0.45)"; }}
          >Xem khoá học →</a>

          <a href="tel:0988888888" style={{
            background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.2)",
            color: "#fff", padding: "16px 36px", borderRadius: 8,
            fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 15,
            textDecoration: "none", letterSpacing: 0.3,
            transition: "background 0.2s, border-color 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; }}
          >📞 0988.888.888</a>
        </div>

        {/* Quick stats row */}
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap", marginTop: 60 }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <div style={{
                fontFamily: "'Montserrat',sans-serif", fontWeight: 900,
                fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#f97316", lineHeight: 1,
              }}>
                <AnimatedCounter value={s.value} />
              </div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// WHY US
// ============================================================
function WhyUs() {
  const items = [
    { icon: "🎯", title: "Học thực chiến", desc: "100% bài tập từ tình huống thực tế công sở, áp dụng ngay ngày hôm sau." },
    { icon: "👨‍🏫", title: "Giảng viên dày dạn", desc: "Đội ngũ 5–10 năm kinh nghiệm, sẵn sàng hỗ trợ 1-1 ngoài giờ học." },
    { icon: "⏱️", title: "Linh hoạt thời gian", desc: "Học sáng, chiều, tối. Học offline hoặc online theo lịch bạn chọn." },
    { icon: "🔄", title: "Học lại miễn phí", desc: "Được ôn luyện lại khoá học không giới hạn trong vòng 12 tháng." },
    { icon: "📜", title: "Chứng chỉ công nhận", desc: "Cấp chứng chỉ VM có giá trị bổ sung hồ sơ xin việc và thăng tiến." },
    { icon: "💬", title: "Cộng đồng miễn phí", desc: "Tham gia nhóm hỗ trợ, chia sẻ kinh nghiệm cùng 5,000+ học viên VM." },
  ];

  return (
    <section style={{
      background: "#f8faff",
      padding: "100px clamp(1rem,5vw,3rem)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11.5, fontWeight: 700, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", margin: 0 }}>TẠI SAO CHỌN CHÚNG TÔI</p>
          <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#0a1632", margin: "12px 0 0", letterSpacing: -0.5 }}>
            Học tại VM — Khác biệt thấy rõ
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {items.map((item, i) => (
            <div key={i} style={{
              background: "#fff",
              borderRadius: 16, padding: "32px 28px",
              border: "1.5px solid #e8edf5",
              boxShadow: "0 2px 16px rgba(10,22,80,0.06)",
              transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s",
              cursor: "default",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(10,22,80,0.12)";
                e.currentTarget.style.borderColor = "#f97316";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "0 2px 16px rgba(10,22,80,0.06)";
                e.currentTarget.style.borderColor = "#e8edf5";
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 16, color: "#0a1632", marginBottom: 10 }}>{item.title}</div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "#64748b", lineHeight: 1.7 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COURSES
// ============================================================
function Courses() {
  const tagColors: Record<string, string> = {
    "Bán chạy": "#dc2626",
    "Phổ biến": "#2563eb",
    "Mới": "#7c3aed",
    "Hot": "#f97316",
    "Miễn phí": "#16a34a",
  };

  return (
    <section style={{ background: "#0a1632", padding: "100px clamp(1rem,5vw,3rem)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11.5, fontWeight: 700, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", margin: 0 }}>CHƯƠNG TRÌNH HỌC</p>
          <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff", margin: "12px 0 0", letterSpacing: -0.5 }}>
            Khoá học dành cho bạn
          </h2>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.5)", marginTop: 12, maxWidth: 500, margin: "12px auto 0" }}>
            Từ văn phòng cơ bản đến lập trình nâng cao — tất cả dưới một mái nhà.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
          {COURSES.map((course, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.04)",
              border: "1.5px solid rgba(255,255,255,0.08)",
              borderRadius: 18, padding: "32px 28px",
              transition: "transform 0.25s, border-color 0.25s, background 0.25s",
              cursor: "pointer", position: "relative", overflow: "hidden",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = "rgba(249,115,22,0.5)";
                e.currentTarget.style.background = "rgba(249,115,22,0.06)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
            >
              {/* Tag */}
              <span style={{
                position: "absolute", top: 20, right: 20,
                background: tagColors[course.tag] || "#f97316",
                color: "#fff", padding: "3px 12px", borderRadius: 20,
                fontSize: 11, fontWeight: 700, fontFamily: "'Montserrat',sans-serif",
              }}>{course.tag}</span>

              <div style={{ fontSize: 36, marginBottom: 18 }}>{course.icon}</div>
              <h3 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 17, color: "#fff", margin: "0 0 12px" }}>{course.title}</h3>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, margin: "0 0 24px" }}>{course.desc}</p>

              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 18 }}>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>⏱ {course.duration}</span>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>📶 {course.level}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a href="#" style={{
            background: "linear-gradient(90deg,#f97316,#ea580c)",
            color: "#fff", padding: "15px 44px", borderRadius: 8,
            fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 15,
            textDecoration: "none", display: "inline-block",
            boxShadow: "0 8px 28px rgba(249,115,22,0.4)",
          }}>Xem tất cả khoá học →</a>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TESTIMONIALS
// ============================================================
function Testimonials() {
  return (
    <section style={{ background: "#f8faff", padding: "100px clamp(1rem,5vw,3rem)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11.5, fontWeight: 700, color: "#f97316", letterSpacing: 2, textTransform: "uppercase", margin: 0 }}>CẢM NHẬN HỌC VIÊN</p>
          <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#0a1632", margin: "12px 0 0", letterSpacing: -0.5 }}>
            Học viên nói gì về VM?
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 18, padding: "36px 30px",
              border: "1.5px solid #e8edf5",
              boxShadow: "0 4px 24px rgba(10,22,80,0.07)",
              position: "relative",
            }}>
              <div style={{ fontSize: 32, color: "#f97316", fontWeight: 900, fontFamily: "serif", lineHeight: 1, marginBottom: 16 }}>"</div>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14.5, color: "#374151", lineHeight: 1.8, margin: "0 0 28px", fontStyle: "italic" }}>{t.text}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "50%",
                  background: "linear-gradient(135deg,#1a3a6b,#f97316)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22,
                }}>{t.avatar}</div>
                <div>
                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 14.5, color: "#0a1632" }}>{t.name}</div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, color: "#64748b" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA BANNER
// ============================================================
function CtaBanner() {
  return (
    <section style={{
      background: "linear-gradient(135deg,#0a1632,#1a3a6b)",
      padding: "80px clamp(1rem,5vw,3rem)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle at 70% 50%, rgba(249,115,22,0.15) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff", margin: "0 0 16px", letterSpacing: -0.5 }}>
          Sẵn sàng bứt phá sự nghiệp?
        </h2>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: 40 }}>
          Đăng ký tư vấn miễn phí ngay hôm nay — đội ngũ VM sẽ liên hệ trong 30 phút.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#" style={{
            background: "linear-gradient(90deg,#f97316,#ea580c)",
            color: "#fff", padding: "16px 44px", borderRadius: 8,
            fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 15,
            textDecoration: "none",
            boxShadow: "0 8px 32px rgba(249,115,22,0.45)",
          }}>Đăng ký tư vấn miễn phí</a>

          <a href="mailto:vanphongmaster@gmail.com" style={{
            background: "rgba(255,255,255,0.1)", border: "1.5px solid rgba(255,255,255,0.25)",
            color: "#fff", padding: "16px 36px", borderRadius: 8,
            fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 15,
            textDecoration: "none",
          }}>✉ Email us</a>
        </div>

        <div style={{ marginTop: 36, display: "flex", justifyContent: "center", gap: 36, flexWrap: "wrap" }}>
          {["📞 0988.888.888", "✉ vanphongmaster@gmail.com", "🌐 vanphongmaster.com"].map((item) => (
            <span key={item} style={{ fontFamily: "'Inter',sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.55)" }}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer style={{ background: "#040d1f", padding: "56px clamp(1rem,5vw,3rem) 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: 18, color: "#fff", marginBottom: 8 }}>MASTER VĂN PHÒNG</div>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.8, maxWidth: 260 }}>
              Trung tâm đào tạo tin học văn phòng uy tín tại TP.HCM. Kỹ năng & sự nghiệp — Since 2026.
            </div>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 13, color: "#f97316", letterSpacing: 1, textTransform: "uppercase", marginBottom: 20 }}>Khoá học</div>
            {["Excel & Google Sheets", "Word & Docs", "PowerPoint & Canva", "Python", "Web Design", "Kỹ năng mềm"].map(l => (
              <a key={l} href="#" style={{ display: "block", fontFamily: "'Inter',sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.45)", textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
              >{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 13, color: "#f97316", letterSpacing: 1, textTransform: "uppercase", marginBottom: 20 }}>Liên hệ</div>
            {[
              { icon: "📞", text: "0988.888.888" },
              { icon: "✉", text: "vanphongmaster@gmail.com" },
              { icon: "🌐", text: "vanphongmaster.com" },
              { icon: "📍", text: "TP. Hồ Chí Minh" },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 14 }}>{icon}</span>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.45)" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 28, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.3)" }}>© 2026 Master Văn Phòng. All rights reserved.</span>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.3)" }}>Thiết kế với ❤ tại TP.HCM</span>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// PAGE
// ============================================================
export default function HomePage() {
  // Inject Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Inter:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ margin: 0, padding: 0, boxSizing: "border-box" }}>
      <Navbar />
      <Hero />
      <WhyUs />
      <Courses />
      <Testimonials />
      <CtaBanner />
      <Footer />
    </div>
  );
}