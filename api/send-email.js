import nodemailer from "nodemailer";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST")
    return res.status(405).json({ message: "Método não permitido" });

  try {
    const { nome, telefone, email, token } = req.body;

    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET}&response=${token}`;
    const captchaResponse = await fetch(verifyUrl, { method: "POST" });
    const captchaData = await captchaResponse.json();

    if (!captchaData.success || captchaData.score < 0.5) {
      return res
        .status(400)
        .json({ message: "Falha no reCAPTCHA, suspeita de bot." });
    }

    if (!telefone || !email) {
      return res
        .status(400)
        .json({ message: "Telefone e email são obrigatórios" });
    }

    // Configura transporte SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email para a empresa
    await transporter.sendMail({
      from: `"Sigesis - Teste Grátis" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      subject: "Novo contato pelo Promocional Sigesis",
      html: `
        <h2>Novo contato para teste do sistema.</h2>
        <p><b>Nome:</b> ${nome || "Não informado"}</p>
        <p><b>Telefone:</b> ${telefone}</p>
        <p><b>Email:</b> ${email}</p>
      `,
    });

    // Email para o usuário
    await transporter.sendMail({
      from: `"Sigesis - Teste Grátis" <${process.env.EMAIL_FROM}>`,
      to: email,
      subject: "Recebemos seu contato",
      html: `
        <!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Email - Enviado</title>
  </head>
  <body
    style="
      margin: 0;
      padding: 0;
      background: #f5f5f5;
      font-family: Arial, Helvetica, sans-serif;
    "
  >
    <table
      align="center"
      width="100%"
      cellspacing="0"
      cellpadding="0"
      border="0"
      style="background: #f5f5f5; padding: 20px 0"
    >
      <tr>
        <td align="center">
          <table
            width="600"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background: #fff; border-radius: 6px; overflow: hidden"
          >
            <tr>
              <td
                align="center"
                style="
                  padding: 40px;
                  background: #00916e;
                  color: #fff;
                  font-size: 12px;
                  line-height: 18px;
                "
              ></td>
            </tr>
            <tr>
              <td align="center" style="padding: 40px 20px 20px">
                <img
                  src="https://promocional.sigesis.com.br/icone-email-ok.png"
                  alt="Enviado"
                  width="100"
                  style="display: block; margin-bottom: 15px"
                />
                <h2 style="color: #1a9e74; margin: 0; font-size: 28px">
                  Enviado!
                </h2>
                <p style="color: #666; font-size: 15px; margin: 10px 0 0">
                  Sua solicitação de teste gratuito já foi enviada,<br />
                  em breve um consultor entrará em contato.
                </p>
              </td>
            </tr>
            <tr>
              <td align="center">
                <a href="https://sigesistema.com.br/" target="_blank">
                  <img
                    src="https://promocional.sigesis.com.br/banner_1.png"
                    alt="Gerencie suas vendas"
                    height="150"
                    width="500"
                    style="display: block; border: none; margin-bottom: 20px"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td align="center">
                <a
                  href="https://sigesistema.com.br/sistema-menu/"
                  target="_blank"
                >
                  <img
                    src="https://promocional.sigesis.com.br/banner_2.png"
                    alt="Plataforma completa"
                    height="150"
                    width="500"
                    style="display: block; border: none; margin-bottom: 30px"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td
                align="center"
                style="
                  padding: 20px;
                  background: #00916e;
                  color: #fff;
                  font-size: 12px;
                  line-height: 18px;
                "
              >
                <p style="margin: 0 0 15px 0; text-align: center">
                  <a
                    href="https://www.instagram.com/sistemasgestao/"
                    target="_blank"
                    style="margin: 0 10px; display: inline-block"
                  >
                    <img
                      src="https://promocional.sigesis.com.br/instagram.png"
                      alt="Instagram"
                      width="22"
                      height="22"
                      style="display: block"
                    />
                  </a>
                  <a
                    href="https://www.facebook.com/sigesisltda?locale=pt_BR"
                    target="_blank"
                    style="margin: 0 10px; display: inline-block"
                  >
                    <img
                      src="https://promocional.sigesis.com.br/facebook.svg"
                      alt="Facebook"
                      width="20"
                      height="20"
                      style="display: block"
                    />
                  </a>
                </p>

                <p style="margin: 0">
                  2025 Todos os direitos reservados.<br />Av. José Júlio da
                  Costa, 1710 Ideal, Ipatinga – MG, 35162-189
                </p>
                <p style="margin: 10px 0 0">
                  <a
                    href="https://promocional.sigesis.com.br/politica-de-privacidade"
                    target="_blank"
                    style="color: #fff; text-decoration: underline"
                    >Termos e privacidade</a
                  >
                  |
                  <a
                    href="https://wa.me/553138291980"
                    target="_blank"
                    style="color: #fff; text-decoration: underline"
                    >Nos contate</a
                  >
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
      `,
    });

    res.status(200).json({ message: "Emails enviados com sucesso!" });
  } catch (error) {
    console.error("Erro ao enviar:", error);
    res
      .status(500)
      .json({ message: "Erro ao enviar email", error: error.message });
  }
}
