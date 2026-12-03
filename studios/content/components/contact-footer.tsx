export default function ContactFooter() {
  return (
    <footer className="contact-footer" aria-label="문의 및 후원 안내">
      <div className="contact-footer-brand" aria-label="CODE & WORD LAB">
        <img src="/code-word-lab-mark.png" alt="" />
        <span><strong>CODE &amp; WORD</strong><small>LAB</small></span>
      </div>
      <div className="contact-footer-details">
        <a href="mailto:gracewaybook@gmail.com">문의: gracewaybook@gmail.com</a>
        <span className="contact-footer-account">후원계좌: 3333197715260 (카카오뱅크)</span>
        <span className="contact-footer-note">Code&amp;Word Lab 사역에 후원해 주시면 더 많은 분들이 함께할 수 있습니다.</span>
      </div>
    </footer>
  );
}
