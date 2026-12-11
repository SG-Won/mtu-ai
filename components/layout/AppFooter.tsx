import styles from "./AppFooter.module.css";

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.section}>
          <h3>감신 AI</h3>
          <p>경건·학문·실천</p>
        </div>

        <div className={styles.section}>
          <h3>문의</h3>
          <p>감리교신학대학교 AI 연구팀</p>
        </div>

        <div className={styles.section}>
          <h3>법적 고지</h3>
          <p>이 서비스는 조사·학습·준비를 돕는 보조 도구입니다.</p>
        </div>
      </div>

      <div className={styles.copyright}>
        © 2026 Gamsin AI Research Lab. All rights reserved.
      </div>
    </footer>
  );
}
