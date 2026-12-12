import Link from 'next/link'
import { HeroBridge } from '@/components/HeroBridge'
import styles from './home.module.css'

export default function Home() {
  return (
    <>
      <section className={`frame ${styles.hero}`}>
        <div className={styles.pitch}>
          <h1 className={styles.h1}>Will your Erasmus courses count back home?</h1>
          <p className={styles.lede}>
            Paste the course descriptions from both universities. CreditBridge lines up their learning outcomes, shows which
            courses are likely to be recognised and what is missing, and drafts the Learning Agreement for your coordinator.
          </p>
          <div className={styles.actions}>
            <Link className="btn btn-primary" href="/plan?sample=1">
              Open the sample plan
            </Link>
            <Link className="btn" href="/plan?new=1">
              Start your own plan
            </Link>
          </div>
          <p className="small muted">No account needed. Your plan stays in this browser until you choose to save it.</p>
        </div>
        <HeroBridge />
      </section>

      <section className={`frame ${styles.why}`}>
        <h2 className={styles.h2}>Recognition fails quietly, months after you sign</h2>
        <div className={styles.prose}>
          <p>
            Every Erasmus student signs a Learning Agreement before leaving: the courses they will take abroad and the courses
            those replace at home. It is meant to guarantee recognition. In practice, the match is usually made from course
            titles, under deadline, and checked by someone who has never seen the host syllabus.
          </p>
          <p>
            When the Erasmus Student Network surveyed almost 9,000 exchange students in 2010, about one in five had to retake
            courses or exams after coming home, because credits from abroad were not fully recognised.{' '}
            <a href="https://www.timeshighereducation.com/news/its-better-to-travel-but-erasmus-credits-can-get-lost-in-translation/417775.article">
              Source
            </a>
            . The same network&apos;s PRIME research found that only two in three students with a valid Learning Agreement got full recognition.{' '}
            <a href="https://esn.org/node/111">Source</a>. In 2023 ESN was still calling for automatic recognition of study periods abroad, because national differences keep
            getting in the way (<a href="https://www.esn.org/sites/default/files/news/automatic_mutual_recognition_of_learning_periods_abroad.pdf">policy brief</a>). A lost course can mean an extra semester, an extra year of fees, or a
            scholarship gone.
          </p>
          <p>
            Most of these failures are visible in the syllabi before departure. A course called Compilers can teach finite
            automata and skip Turing machines. CreditBridge reads both syllabi, in their own languages, and shows you that gap
            while you can still choose another course.
          </p>
        </div>
      </section>

      <section className={`frame ${styles.how}`}>
        <h2 className={styles.h2}>How it works</h2>
        <ol className={styles.steps}>
          <li>
            <h3>Add your courses</h3>
            <p>
              The ones you need recognised at home, and the ones on offer abroad. Paste the syllabus as it is, in Romanian,
              Italian, Spanish, French, German or English.
            </p>
          </li>
          <li>
            <h3>Read the bridge</h3>
            <p>
              Each home learning outcome is linked to the host outcome that covers it, or marked as missing. The planner picks
              the combination that recognises the most credits within your ECTS limit, and tells you what it had to leave out.
            </p>
          </li>
          <li>
            <h3>Send it for review</h3>
            <p>
              Export Tables A and B for the Online Learning Agreement, with the evidence attached. Share a private link so your
              coordinator can approve each course, or ask for changes, before you sign.
            </p>
          </li>
        </ol>
      </section>
    </>
  )
}
