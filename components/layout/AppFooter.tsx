import styles from "./AppFooter.module.css";

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        {/* Company Info */}
        <div className={styles.footerSection}>
          <h3 className={styles.footerSectionTitle}>감신 AI</h3>
          <p className={styles.footerSectionText}>경건·학문·실천</p>
        </div>

        {/* Contact */}
        <div className={styles.footerSection}>
          <h3 className={styles.footerSectionTitle}>문의</h3>
          <p className={styles.footerSectionText}>감리교신학대학교 AI 연구팀</p>
        </div>

        {/* Legal */}
        <div className={styles.footerSection}>
          <h3 className={styles.footerSectionTitle}>법적 고지</h3>
          <p className={styles.footerSectionText}>
            이 서비스는 조사·학습·준비를 돕는 보조 도구입니다.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.footerBottom}>
        © 2026 Gamsin AI Research Lab. All rights reserved.
      </div>
    </footer>
  );
}
