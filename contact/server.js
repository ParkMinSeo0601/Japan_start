require("dotenv").config();
const path = require("path");
const express = require("express");
const { Resend } = require("resend");

const app = express();
const PORT = process.env.PORT || 3000;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const TO_EMAIL = "alstj1881@naver.com";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/contact", async (req, res) => {
  const { name, phone, email } = req.body || {};

  if (!name || !phone || !email) {
    return res.status(400).json({
      error: "이름, 전화번호, 이메일을 모두 입력해 주세요.",
    });
  }

  const entry = { name: name.trim(), phone: phone.trim(), email: email.trim() };

  if (!RESEND_API_KEY) {
    return res.status(500).json({
      error: "이메일 발송이 설정되지 않았습니다. 서버 관리자에게 문의해 주세요.",
    });
  }

  const resend = new Resend(RESEND_API_KEY);
  const html = `
    <h2>새 연락 제출</h2>
    <p><strong>이름:</strong> ${escapeHtml(entry.name)}</p>
    <p><strong>전화번호:</strong> ${escapeHtml(entry.phone)}</p>
    <p><strong>이메일:</strong> ${escapeHtml(entry.email)}</p>
    <p><em>제출 시각: ${new Date().toLocaleString("ko-KR")}</em></p>
  `;

  try {
    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "Contact <onboarding@resend.dev>",
      to: [TO_EMAIL],
      subject: `[연락 제출] ${escapeHtml(entry.name)}`,
      html,
    });

    if (error) {
      console.error("Resend 오류:", error);
      return res.status(500).json({
        error: "이메일 발송에 실패했습니다.",
      });
    }

    res.json({ success: true, message: "제출되었습니다." });
  } catch (e) {
    console.error("이메일 발송 예외:", e);
    return res.status(500).json({
      error: "이메일 발송 중 오류가 발생했습니다.",
    });
  }
});

function escapeHtml(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

app.listen(PORT, () => {
  console.log(`서버 실행: http://localhost:${PORT}`);
  if (!RESEND_API_KEY) {
    console.log("⚠ .env에 RESEND_API_KEY를 설정해야 이메일이 발송됩니다.");
  }
});
