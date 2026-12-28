import { Closing, email, Frame, SampleGrid } from "./shared";
import styles from "./pages.module.css";

export function Samples() {
  return <Frame>
    <section className={`${styles.container} ${styles.sampleHero}`}>
      <p className={styles.pill}>样品</p>
      <h1>不听我们说，<em>自己点开看</em></h1>
      <p>下面六个都是真样品，点开是完整页面。它们是提案样例，不是已签客户——我们把做成什么样摆出来，你判断值不值。</p>
    </section>
    <section className={`${styles.container} ${styles.sampleSection}`} aria-label="六个样品">
      <SampleGrid />
      <p className={`${styles.center} ${styles.note}`}>样品页里有中英文整页切换，点开后右上角可切换。</p>
    </section>
    <Closing title="你的店，做成这样行不行？" copy="发邮件说你的店在哪、做什么，我们回你同行样品和报价。看完再决定，不打电话骚扰你。" primary={["邮件聊聊", email("看完样品了 - 我的店")]} secondary={["看线下聚会", "/meetup"]} />
  </Frame>;
}
