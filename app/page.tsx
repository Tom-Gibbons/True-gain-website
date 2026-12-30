"use client";
import { useState } from "react";
const enquiryUrl = "https://docs.google.com/forms/d/e/1FAIpQLSceq4Omh6HJ_ER43Zmkjn6w9VH-_Q-sCPMt-Dsj_E7kc5LEqw/viewform";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main data-site-version="online-coaching-launch-preparation-v4">
      <header className="tgHeaderExact">
        <a className="tgHeaderLogo" href="#top" aria-label="True Gain home">
          <img src="/true-gain-logo.png" alt="True Gain Performance" />
        </a>

        <nav className={menuOpen ? "tgHeaderNav is-open" : "tgHeaderNav"} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#online-coaching" onClick={() => setMenuOpen(false)}>Online coaching</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          
          <a href="#coach" onClick={() => setMenuOpen(false)}>Coach</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <a className="tgHeaderConsultation" href="#contact">
          Request a Consultation
        </a>

        <button
          type="button"
          className="tgHeaderMenu"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <section className="heroSplit" id="top">
        <div className="heroPanel">
          <p className="eyebrow">Strength. Movement. Longevity.</p>
          <h1>
            Build strength.
            <span>Move with confidence.</span>
            Stay capable for life.
          </h1>
          <p className="heroText">
            Personalised online strength coaching designed for adults 30+. Train at your gym or at home, with a clear programme, weekly check-ins and individual technique feedback from your coach.
          </p>

          <div className="heroActions">
            <a className="button buttonGold onlineExploreButton" style={{ background: "#e5bd72", color: "#050505", borderColor: "#e5bd72" }} href="#pricing">Explore online coaching</a>
            <a className="button launchSecondary" href="#contact">Free consultation</a>
          </div>

          <div className="heroLocation">
            <span>Online coaching</span>
            <span>At your gym or at home</span>
          </div>
        </div>

        <div className="heroImage" aria-label="Strength training illustration" />
      </section>


      <section className="section proofStrip" aria-label="True Gain standards">
        <div><strong>BSc</strong><span>Strength &amp; Conditioning</span></div>
        <div><strong>1:1</strong><span>Individual online coaching</span></div>
        <div><strong>Weekly</strong><span>Progress check-ins</span></div>
        <div><strong>30+</strong><span>Adult-focused training</span></div>
      </section>
      <section className="section manifesto" id="about">
        <div className="sectionIntro"><p className="eyebrow">The True Gain standard</p><h2>Strength that carries into everyday life.</h2></div>
        <div className="manifestoCopy"><p>Build strength, confidence and consistency through a programme designed around you. True Gain combines purposeful training with regular coaching feedback to help you make progress wherever you train.</p><p>You complete your sessions independently. Your coach reviews your progress, answers questions and adjusts the plan as your needs change.</p><a className="inlineLink" href="#coach">Meet your coach →</a></div>
      </section>
      <section className="section onlineSection" id="online-coaching">
        <p className="eyebrow">Online coaching</p><h2>A personal plan.<br />A coach behind it.</h2>
        <p className="onlineLead">Designed primarily for adults aged 30+, and open to eligible UK-based adults aged 18 and over. Train independently at your gym or at home with a plan and guidance from your coach.</p>
        <div className="onlineGrid">
          <article className="onlineCard"><span className="planStrap">01 / Programme</span><h3>Built around you</h3><p>Personalised exercises, sets, repetitions and progression matched to your goals, training history, equipment and schedule. Adjustments are made as needed using your training feedback.</p></article>
          <article className="onlineCard"><span className="planStrap">02 / Check-ins</span><h3>Weekly progress reviews</h3><p>Submit your check-in on Sunday and receive individual feedback on Monday. We also carry out a structured progress review every six weeks. Scheduled live calls are not included.</p></article>
          <article className="onlineCard"><span className="planStrap">03 / Technique</span><h3>Useful video feedback</h3><p>Submit up to 3 exercise videos per week. Each should show one working set of one exercise, ideally no longer than 60 seconds. Receive practical cues to apply in your next session. Your allowance resets every Monday and does not roll over.</p></article>
          <article className="onlineCard"><span className="planStrap">04 / Resilience</span><h3>Support how you move</h3><p>Targeted exercises, where appropriate, to support movement quality, physical resilience and reduce injury risk. Coaching does not include injury diagnosis or clinical rehabilitation and cannot guarantee injury prevention.</p></article>
          <article className="onlineCard"><span className="planStrap">05 / Support</span><h3>Ask your coach</h3><p>Use WhatsApp Business for training questions and technique submissions. Responses and video feedback are provided within two operating days, Monday–Saturday. Support is asynchronous rather than live or 24-hour access.</p></article>
          <article className="onlineCard"><span className="planStrap">06 / Delivery</span><h3>Simple to access</h3><p>Your programme and training log are shared through Google Sheets, weekly check-ins use Google Forms, and communication takes place through WhatsApp. No paid coaching app subscription is required. General evidence-based nutrition and recovery guidance is included; clinical nutrition advice and medical treatment are not.</p></article>
        </div>
      </section>
      <section className="section onlineSection" id="coaching-preview">
        <p className="eyebrow">Inside your coaching</p><h2>Know what to expect.</h2><p className="onlineLead">A practical example of how your shared training log and weekly check-in work together. These are illustrative examples, not real client records or training prescriptions.</p>
        <div className="previewGrid"><article className="previewCard"><span className="planStrap">Google Sheets · example</span><h3>Your training log</h3><p>See your sessions, record performance and view your coach’s decisions.</p><div className="previewTableWrap"><table className="previewTable"><caption>Illustrative session</caption><thead><tr><th scope="col">Exercise</th><th scope="col">Sets × reps</th><th scope="col">Coach decision</th></tr></thead><tbody><tr><td>Goblet squat</td><td>3 × 8</td><td>Progress</td></tr><tr><td>Dumbbell row</td><td>3 × 10</td><td>Continue</td></tr><tr><td>Step-up</td><td>2 × 8</td><td>Modify</td></tr></tbody></table></div><p className="previewNote">Your actual exercises, loads, volume and progression are individualised.</p></article><article className="previewCard"><span className="planStrap">Google Forms · example</span><h3>Your weekly check-in</h3><p>Share what worked, what needs attention and how you are getting on.</p><ul className="previewQuestions"><li>How did your training sessions go?</li><li>How was your recovery this week?</li><li>What would you like your coach to review?</li></ul><div className="previewFeedback"><strong>Sunday check-in → Monday feedback</strong><p>Individual feedback and programme adjustments as needed, plus a formal review every six weeks.</p></div></article></div>
      </section>
      <section className="section membershipsSection sessionPricingSection onlineOriginalPricing" id="pricing">
        <div className="membershipHero">
          <div className="membershipHeroCopy"><p className="eyebrow">Online coaching &amp; pricing</p><h2>Invest in consistent progress.</h2><p>Personalised programming and ongoing feedback, with clear expectations from the start.</p></div>
          <div className="membershipHeroNote"><p className="planStrap">2027 founding client rate</p><strong>£150 per calendar month.</strong><span>No price increases during 2027, with at least six months’ price protection from your individual coaching start date.</span></div>
        </div>
        <div className="membershipShowcase">
          <article className="membershipPlan">
            <div className="membershipPlanTop"><div><p className="planIndex">01</p><p className="planStrap">True Gain Performance</p></div></div>
            <h3>Online coaching</h3>
            <div className="membershipPriceRow"><p className="price">£150<span>/calendar month</span></p></div>
            <p className="membershipCommitment">Initial 3-calendar-month commitment</p>
            <p className="membershipOutcome">£450 across three monthly payments, then monthly rolling. Coaching designed around your goals, experience and available equipment. The founding rate applies to all clients starting coaching during 2027, with no automatic increase when price protection expires.</p>
            <div className="membershipDivider" />
            <p className="membershipIncludes">Your coaching includes</p>
            <ul><li>Personalised programme and adjustments</li><li>Weekly check-ins and individual feedback</li><li>Up to 3 technique videos per week</li><li>Movement quality and injury-risk reduction exercises where appropriate</li><li>WhatsApp Business support within two operating days, Monday–Saturday</li><li>General nutrition and recovery guidance</li><li>Formal progress review every six weeks</li></ul>
            <div className="membershipIdealFor"><span>How it works</span><p>Billing and coaching start on the 1st or 15th of a month, with no upfront or part-month charge before your agreed start date. Programmes use Google Sheets, check-ins use Google Forms, and support takes place through WhatsApp. See <a href="#terms">payment and cancellation details</a>.</p></div>
            <a className="button buttonGold" href="#contact">Arrange a free consultation</a>
          </article>
        </div>
      </section>
      <section className="section onlineSection" id="how-it-works"><p className="eyebrow">Your next steps</p><h2>Clear from the start.</h2><div className="onlineGrid onlineSteps">
        <article className="onlineCard"><span className="planStrap">01 / Consult</span><h3>Have a conversation</h3><p>Start with a complimentary 30-minute phone or video consultation about your goals, training experience and whether online coaching suits you.</p></article>
        <article className="onlineCard"><span className="planStrap">02 / Prepare</span><h3>Set your starting point</h3><p>Complete health screening, consent and your coaching agreement. Confirm your available equipment, payment arrangements and preferred start date before programming begins.</p></article>
        <article className="onlineCard"><span className="planStrap">03 / Progress</span><h3>Train, review, adapt</h3><p>Log your sessions, complete your weekly check-in and send technique clips. Review progress formally every six weeks, with adjustments along the way.</p></article>
      </div></section>
      <section className="section coachSection" id="coach">
        <div className="coachVisual">
          <div className="coachImage">
            <span className="coachImageLabel">Coaching illustration</span>
          </div>

          <div className="coachQualificationCard animatedQualificationCard">
            <span className="qualificationOrbit" aria-hidden="true" />
            <span className="qualificationPulse" aria-hidden="true" />
            <div className="qualificationContent">
              <p className="planStrap">Qualified coaching</p>
              <strong>BSc</strong>
              <span>Strength &amp; Conditioning</span>
              <small>Qualified S&C Coach</small>
            </div>
          </div>
        </div>

        <div className="coachCopy">
          <p className="eyebrow" style={{ color: "#e5bd72" }}>Meet your coach</p>
          <h2>Meet Thomas Gibbons.</h2>
          <p className="coachLead">
            I’m Thomas Gibbons, founder of True Gain Performance and a BSc-qualified strength and conditioning coach. My focus is helping adults build lasting strength and confidence through evidence-led, individual coaching.
          </p>

          <div className="coachStory">
            <p>
              My role is not simply to count repetitions. It is to help you understand how
              to train well, progress with confidence and build strength that supports your life
              outside your training sessions.
            </p>
            <p>
              Your programme is structured around your available equipment, schedule and training experience, with regular feedback to help you progress independently.
            </p>
          </div>

          <div className="coachPrinciples">
            <article>
              <span>01</span>
              <div>
                <h3>Evidence-led</h3>
                <p>Coaching decisions are guided by sound training principles and your individual response.</p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <h3>Personal</h3>
                <p>Your sessions and progression are shaped around your needs, not a template.</p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <h3>Long-term</h3>
                <p>The aim is lasting strength, confidence and physical capability—not short-term punishment.</p>
              </div>
            </article>
          </div>

          <div className="coachCredentials">
            <div>
              <strong>BSc</strong>
              <span>Strength &amp; Conditioning</span>
            </div>
            <div>
              <strong>1:1</strong>
              <span>Individual coaching</span>
            </div>
            <div>
              <strong>30+</strong>
              <span>Adult-focused approach</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section onlineSection" id="terms"><p className="eyebrow">Payment &amp; cancellation</p><h2>Expectations kept clear.</h2><div className="onlineTerms">
        <p>Coaching costs £150 per calendar month. Your agreed start date and first payment are on the 1st or 15th, with subsequent payments on that same day each month. No upfront or part-month payment is due before your agreed start date.</p>
        <p><strong>2027 founding client rate:</strong> All clients commencing coaching during 2027 qualify for the £150 introductory monthly rate. There will be no price increases during 2027, and your rate is protected for at least six months from your own coaching start date. There is no automatic price increase when protection expires. Any proposed increase after your protected period will be communicated with at least 30 days’ written notice, and you may end your membership without penalty before the increase takes effect.</p>
        <p>The initial commitment is three calendar months (£450 across three payments). After that, coaching continues monthly unless cancelled. Email <a href="mailto:truegainperformance@gmail.com?subject=Membership%20cancellation">truegainperformance@gmail.com</a> before your next billing date to stop renewal; you can give notice during the initial commitment to prevent the fourth payment. A renewal reminder is planned seven calendar days before payment — this is not a cancellation notice period. Exceptional circumstances, including requests to freeze or end coaching early, are considered individually.</p>
        <p>A dedicated online cancellation form will also be made available before paid coaching enrolment opens. Cancellation by business email will remain available.</p>
        <p>These terms do not restrict your statutory rights. Online service contracts generally carry a 14-day cooling-off period from signup. If you want coaching to begin within that period, we will obtain your express request and explain any proportionate charge for services delivered if you cancel. Starting coaching does not automatically remove that cancellation right.</p>
        <p>This is a summary of the planned coaching arrangement. Full coaching terms, screening and privacy information will be provided before any agreement or payment. Online coaching enrolment and payment are not yet open.</p>
      </div></section>
      <section className="section onlineSection" id="faq"><p className="eyebrow">Before you enquire</p><h2>Your questions answered.</h2><div className="onlineFaq">
        <details><summary>Do I need a gym?</summary><p>No. Your programme can be built around suitable equipment at home or in a gym. We discuss what is available and whether it supports your goals during the consultation.</p></details>
        <details><summary>How quickly will I receive a reply?</summary><p>Messages and exercise videos receive responses within two operating days, Monday–Saturday. Sunday is not a working day. Messages can be sent at any time, but coaching support is not live or available 24 hours a day.</p></details>
        <details><summary>How do weekly check-ins work?</summary><p>Complete your Google Form on Sunday for Monday feedback. Late check-ins receive feedback within two operating days. If you miss a check-in, you receive one reminder and continue your existing programme until feedback is available. Weekly live calls are not included.</p></details>
        <details><summary>How many exercise videos can I submit?</summary><p>Up to 3 each week, showing one working set of one exercise per clip, ideally no longer than 60 seconds. The allowance resets each Monday and does not roll over.</p></details>
        <details><summary>Can you coach me with an existing injury?</summary><p>Suitability is considered through screening. Some circumstances require assessment or guidance from a physiotherapist or other appropriate clinician before training is adapted. Online coaching is not injury diagnosis or clinical rehabilitation.</p></details>
        <details><summary>Who is online coaching for?</summary><p>True Gain specialises in adults 30+, but eligible UK-based adults aged 18 and over can enquire. Suitability is established through consultation and screening before coaching begins.</p></details>
        <details><summary>Is private studio coaching available?</summary><p>Private studio services are planned for the future and are not currently available to book. This website currently offers online coaching only.</p></details>
        <details><summary>How do I cancel?</summary><p>Email <a href="mailto:truegainperformance@gmail.com?subject=Membership%20cancellation">truegainperformance@gmail.com</a> before your next payment date. You can give advance notice to stop renewal at the end of the initial three-calendar-month commitment. Exceptional circumstances are considered individually. Your statutory cooling-off and other consumer rights are preserved.</p></details>
      </div></section>
      <section className="section contactSection" id="contact"><div className="sectionIntro"><p className="eyebrow">Free 30-minute consultation</p><h2>Start with a conversation.</h2><p className="onlineLead">Discuss your goals and find out whether online coaching is right for you. Consultations take place by phone or video, with no exercise assessment or obligation to join.</p></div>
      <div className="contactForm onlineEnquiry formEmbedShell">
        <p className="onlineSmall">Submit the form directly to our consultation enquiry system. Enquiries receive a reply within two operating days, Monday–Saturday. No payment or commitment is required. Online coaching enrolment is not yet open.</p>
        <p className="onlineSmall">Please do not include health or medical information. See our <a href="#privacy">enquiry privacy notice</a>.</p>
        <iframe className="enquiryFrame" src={enquiryUrl + "?embedded=true"} title="True Gain Performance consultation enquiry form" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        <p className="onlineSmall"><a href={enquiryUrl} target="_blank" rel="noopener noreferrer">Open the enquiry form in a new tab</a> if the embedded form does not load. Alternatively, email <a href="mailto:truegainperformance@gmail.com">truegainperformance@gmail.com</a>.</p>
      </div></section>
      <section className="section onlineSection" id="privacy"><p className="eyebrow">Your information</p><h2>Enquiry privacy notice.</h2><div className="onlineTerms">
        <p>Thomas Gibbons, trading as True Gain Performance, is responsible for the information you provide when enquiring. Contact <a href="mailto:truegainperformance@gmail.com">truegainperformance@gmail.com</a> with privacy questions.</p>
        <p>We collect your name, email address and any optional enquiry details you provide so that we can respond, arrange a consultation and discuss potential coaching. We use this information to take steps at your request before a possible agreement, or for our legitimate interest in responding to general enquiries. Please do not provide health or medical details through this form.</p>
        <p>We use Google Forms, Sheets and email to receive and manage enquiries, and Vercel to host the website. These providers may process technical and contact data in delivering their services, including processing outside the UK. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s privacy policy</a> and <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel’s privacy policy</a>. We do not publish your enquiry responses or use them for unsolicited marketing.</p>
        <p>Where an enquiry does not lead to coaching, our intended retention period is up to six months from the last contact, unless there is a justified need to retain information longer. Separate client privacy information will be provided before onboarding.</p>
        <p>You may have rights to access, correct, erase, restrict or object to processing your information, and to data portability where applicable. Contact us at the email above. You may also complain to the <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer">Information Commissioner’s Office (ICO)</a>.</p>
      </div></section>
      <footer className="footer"><img className="footerBrandLogo" src="/true-gain-footer-logo.png" alt="True Gain Performance logo" /><p>Strength. Movement. Longevity.</p><nav className="onlineFooterLinks" aria-label="Footer"><a href="#online-coaching">Online coaching</a><a href="#terms">Payment &amp; cancellation</a><a href="#privacy">Privacy</a><a href="#contact">Contact</a></nav><span>© 2026 True Gain Performance</span></footer>
    </main>
  );
}
