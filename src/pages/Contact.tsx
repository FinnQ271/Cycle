import { useState, type ChangeEvent, type FormEvent } from "react"
import { submitContact } from "../api/contacts"

type ContactFormState = {
  fullName: string
  email: string
  subject: string
  message: string
  consent: boolean
  website: string
}

const initialForm: ContactFormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  consent: false,
  website: "",
}

function Contact() {
  const [form, setForm] = useState<ContactFormState>(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback(null)
    setIsSubmitting(true)

    try {
      const result = await submitContact(form)
      setFeedback({ type: "success", message: result.message })
      setForm(initialForm)
    } catch (error) {
      setFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "Không thể gửi liên hệ. Vui lòng thử lại.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

    return(
        <>
        <main>
  {/* breadcrumb area start */}
  <div className="aq-breadcrumb-ptb pt-100">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="aq-breadcrumb-top-heading text-center pb-60">
            <span className="aq-blog-inner-top-subtitle">Get in Touch</span>
            <h2 className="aq-blog-inner-top-title">Contact our experts <br /> to start working together</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* breadcrumb area end */}
  {/* contact area start */}
  <div className="aq-contact-info-area pb-60">
    <div className="container container-1330">
      <div className="row gx-2">
        <div className="col-lg-3 col-md-6">
          <div className="aq-contact-info-wrap text-center mb-30" data-bg-color="#F9F9F9">
            <span className="aq-contact-info-icon d-inline-block mb-50">
              <svg xmlns="http://www.w3.org/2000/svg" width={30} height={40} viewBox="0 0 30 40" fill="none">
                <path d="M17.0243 13.2745L19.5785 18.383C19.9268 19.0796 20.8556 19.7762 21.6296 19.8923L26.2543 20.6663C29.2149 21.1694 29.9115 23.2979 27.783 25.4264L24.1839 29.0256C23.584 29.6254 23.2357 30.8058 23.4292 31.6572L24.4548 36.1271C25.2675 39.6488 23.3905 41.0227 20.2752 39.1844L15.9407 36.6109C15.1473 36.1465 13.8702 36.1465 13.0769 36.6109L8.74241 39.1844C5.62703 41.0227 3.75006 39.6488 4.56277 36.1271L5.58838 31.6572C5.78188 30.8252 5.43355 29.6448 4.8337 29.0256L1.23459 25.4264C-0.893924 23.2979 -0.197361 21.15 2.76322 20.6663L7.38793 19.8923C8.16194 19.7568 9.09074 19.0796 9.43905 18.383L11.9933 13.2745C13.3671 10.5074 15.6504 10.5074 17.0243 13.2745Z" fill="currentcolor" />
                <path opacity="0.4" d="M2.90439 16.4477C2.11103 16.4477 1.45312 15.7898 1.45312 14.9964V1.45126C1.45312 0.657907 2.11103 0 2.90439 0C3.69774 0 4.35565 0.657907 4.35565 1.45126V14.9964C4.35565 15.7898 3.69774 16.4477 2.90439 16.4477Z" fill="currentcolor" />
                <path opacity="0.4" d="M26.1231 16.4477C25.3298 16.4477 24.6719 15.7898 24.6719 14.9964V1.45126C24.6719 0.657907 25.3298 0 26.1231 0C26.9165 0 27.5744 0.657907 27.5744 1.45126V14.9964C27.5744 15.7898 26.9165 16.4477 26.1231 16.4477Z" fill="currentcolor" />
                <path opacity="0.4" d="M14.5138 6.77257C13.7204 6.77257 13.0625 6.11466 13.0625 5.3213V1.45126C13.0625 0.657907 13.7204 0 14.5138 0C15.3071 0 15.965 0.657907 15.965 1.45126V5.3213C15.965 6.11466 15.3071 6.77257 14.5138 6.77257Z" fill="currentcolor" />
              </svg>
            </span>
            <h3 className="aq-contact-info-title">Feedbacks</h3>
            <p>Speak to our Friendly team.</p>
            <a href="mailto:Support@gmail.com">Support@gmail.com</a>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="aq-contact-info-wrap text-center mb-30" data-bg-color="#F9F9F9">
            <span className="aq-contact-info-icon d-inline-block mb-50">
              <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} viewBox="0 0 36 36" fill="none">
                <path d="M26.4339 16.1254C25.7889 16.1254 25.2789 15.6004 25.2789 14.9704C25.2789 14.4154 24.7239 13.2604 23.7939 12.2554C22.8789 11.2804 21.8739 10.7104 21.0339 10.7104C20.3889 10.7104 19.8789 10.1854 19.8789 9.55539C19.8789 8.92539 20.4039 8.40039 21.0339 8.40039C22.5339 8.40039 24.1089 9.21039 25.4889 10.6654C26.7789 12.0304 27.6039 13.7254 27.6039 14.9554C27.6039 15.6004 27.0789 16.1254 26.4339 16.1254Z" fill="currentcolor" />
                <path d="M31.8534 16.125C31.2084 16.125 30.6984 15.6 30.6984 14.97C30.6984 9.645 26.3634 5.325 21.0534 5.325C20.4084 5.325 19.8984 4.8 19.8984 4.17C19.8984 3.54 20.4084 3 21.0384 3C27.6384 3 33.0084 8.37 33.0084 14.97C33.0084 15.6 32.4834 16.125 31.8534 16.125Z" fill="currentcolor" />
                <path d="M17.6889 21.315L12.7839 26.22C12.2439 25.74 11.7189 25.245 11.2089 24.735C9.66391 23.175 8.26891 21.54 7.02391 19.83C5.79391 18.12 4.80391 16.41 4.08391 14.715C3.36391 13.005 3.00391 11.37 3.00391 9.81C3.00391 8.79 3.18391 7.815 3.54391 6.915C3.90391 6 4.47391 5.16 5.26891 4.41C6.22891 3.465 7.27891 3 8.38891 3C8.80891 3 9.22891 3.09 9.60391 3.27C9.99391 3.45 10.3389 3.72 10.6089 4.11L14.0889 9.015C14.3589 9.39 14.5539 9.735 14.6889 10.065C14.8239 10.38 14.8989 10.695 14.8989 10.98C14.8989 11.34 14.7939 11.7 14.5839 12.045C14.3889 12.39 14.1039 12.75 13.7439 13.11L12.6039 14.295C12.4389 14.46 12.3639 14.655 12.3639 14.895C12.3639 15.015 12.3789 15.12 12.4089 15.24C12.4539 15.36 12.4989 15.45 12.5289 15.54C12.7989 16.035 13.2639 16.68 13.9239 17.46C14.5989 18.24 15.3189 19.035 16.0989 19.83C16.6389 20.355 17.1639 20.865 17.6889 21.315Z" fill="currentcolor" />
                <path d="M32.9652 27.4955C32.9652 27.9155 32.8902 28.3505 32.7402 28.7705C32.6952 28.8905 32.6502 29.0105 32.5902 29.1305C32.3352 29.6705 32.0052 30.1805 31.5702 30.6605C30.8352 31.4705 30.0252 32.0555 29.1102 32.4305C29.0952 32.4305 29.0802 32.4455 29.0652 32.4455C28.1802 32.8055 27.2202 33.0005 26.1852 33.0005C24.6552 33.0005 23.0202 32.6405 21.2952 31.9055C19.5702 31.1705 17.8452 30.1805 16.1352 28.9355C15.5502 28.5005 14.9652 28.0655 14.4102 27.6005L19.3152 22.6955C19.7352 23.0105 20.1102 23.2505 20.4252 23.4155C20.5002 23.4455 20.5902 23.4905 20.6952 23.5355C20.8152 23.5805 20.9352 23.5955 21.0702 23.5955C21.3252 23.5955 21.5202 23.5055 21.6852 23.3405L22.8252 22.2155C23.2002 21.8405 23.5602 21.5555 23.9052 21.3755C24.2502 21.1655 24.5952 21.0605 24.9702 21.0605C25.2552 21.0605 25.5552 21.1205 25.8852 21.2555C26.2152 21.3905 26.5602 21.5855 26.9352 21.8405L31.9002 25.3655C32.2902 25.6355 32.5602 25.9505 32.7252 26.3255C32.8752 26.7005 32.9652 27.0755 32.9652 27.4955Z" fill="currentcolor" />
              </svg>
            </span>
            <h3 className="aq-contact-info-title">Call Us</h3>
            <p>Mon-Fri from 8am to 5pm</p>
            <a href="tel:+15550000000">+1(555) 000-0000</a>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="aq-contact-info-wrap text-center mb-30" data-bg-color="#F9F9F9">
            <span className="aq-contact-info-icon d-inline-block mb-50">
              <svg xmlns="http://www.w3.org/2000/svg" width={26} height={30} viewBox="0 0 26 30" fill="none">
                <path d="M25.6097 9.80488C24.0731 3.0439 18.1756 0 12.9951 0C12.9951 0 12.9951 0 12.9805 0C7.8146 0 1.90241 3.02927 0.365822 9.79024C-1.34637 17.3415 3.27802 23.7366 7.46338 27.761C9.0146 29.2537 11.0048 30 12.9951 30C14.9853 30 16.9756 29.2537 18.5122 27.761C22.6975 23.7366 27.3219 17.3561 25.6097 9.80488Z" fill="currentcolor" />
                <path d="M12.9965 17.1365C15.5424 17.1365 17.6062 15.0726 17.6062 12.5267C17.6062 9.98085 15.5424 7.91699 12.9965 7.91699C10.4506 7.91699 8.38672 9.98085 8.38672 12.5267C8.38672 15.0726 10.4506 17.1365 12.9965 17.1365Z" fill="white" />
              </svg>
            </span>
            <h3 className="aq-contact-info-title">Visit Us</h3>
            <p>Visit our office HQ.</p>
            <a href="#">77 Robinson Road #33-01</a>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="aq-contact-info-wrap text-center mb-30" data-bg-color="#F9F9F9">
            <span className="aq-contact-info-icon d-inline-block mb-50">
              <svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} viewBox="0 0 30 30" fill="none">
                <path d="M15 30C23.2843 30 30 23.2843 30 15C30 6.71573 23.2843 0 15 0C6.71573 0 0 6.71573 0 15C0 23.2843 6.71573 30 15 30Z" fill="currentcolor" />
                <path d="M20.5737 20.8976C20.3787 20.8976 20.1837 20.8526 20.0037 20.7326L15.3537 17.9576C14.1987 17.2676 13.3438 15.7526 13.3438 14.4176V8.26758C13.3438 7.65258 13.8537 7.14258 14.4687 7.14258C15.0837 7.14258 15.5937 7.65258 15.5937 8.26758V14.4176C15.5937 14.9576 16.0437 15.7526 16.5087 16.0226L21.1587 18.7976C21.6987 19.1126 21.8637 19.8026 21.5487 20.3426C21.3237 20.7026 20.9487 20.8976 20.5737 20.8976Z" fill="white" />
              </svg>
            </span>
            <h3 className="aq-contact-info-title">Open Time:</h3>
            <p>Office opening hours</p>
            <a href="#">Mon-Fri from 8am to 5pm</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* contact area end */}
  {/* contact area start */}
  <div className="aq-contact-ptb p-relative" data-bg-color="#F2F2F2">
    <div className="aq-contact-map">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193596.26002818075!2d-74.1443121872927!3d40.69728463485858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1745055504744!5m2!1sen!2sbd" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
    <div className="container">
      <div className="row justify-content-lg-end">
        <div className="col-lg-6">
          <div className="aq-contact-us-wrap pt-120 pb-120">
            <h4 className="aq-contact-us-title mb-30">Send a Message 👍🏻</h4>
            <form id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="row">
                <div className="col-lg-6">
                  <div className="aq-contact-form-input mb-20">
                    <label className="aq-form-label" htmlFor="contact-full-name">Your Name *</label>
                    <input
                      id="contact-full-name"
                      className="aq-form-control h-56 brr-0"
                      placeholder="your name"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      minLength={2}
                      maxLength={100}
                      required
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="aq-contact-form-input mb-20">
                    <label className="aq-form-label" htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      className="aq-form-control h-56 brr-0"
                      placeholder="your email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      maxLength={255}
                      required
                    />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="aq-contact-form-input mb-20">
                    <label className="aq-form-label" htmlFor="contact-subject">Subject *</label>
                    <input
                      id="contact-subject"
                      className="aq-form-control h-56 brr-0"
                      placeholder="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      minLength={2}
                      maxLength={200}
                      required
                    />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="aq-contact-form-input mb-20">
                    <label className="aq-form-label" htmlFor="contact-message">Your message *</label>
                    <textarea
                      id="contact-message"
                      className="aq-form-control brr-0"
                      placeholder="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      minLength={10}
                      maxLength={5000}
                      required
                    />
                  </div>

                  <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="aq-contact-remeber mb-20">
                    <input
                      className="aq-form-checkbox"
                      id="remeberinput"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, consent: event.target.checked }))
                      }
                    />
                    <label className="aq-form-checkbox-label" htmlFor="remeberinput">
                      Save my name, email, and website in this browser for the next time I comment.
                    </label>
                  </div>

                  <div className="aq-contact-form-btn">
                    <button className="aq-btn-subscribe w-100" type="submit" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send message"}
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 14 14" fill="none">
                        <path d="M0.898438 6.90039H12.8984" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.89844 0.900391L12.8984 6.90039L6.89844 12.9004" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <p
                      className="ajax-response mt-10"
                      role="status"
                      aria-live="polite"
                      style={{
                        minHeight: 24,
                        color: feedback?.type === "success" ? "#16794a" : "#b42318",
                      }}
                    >
                      {feedback?.message ?? ""}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* contact area end */}
  {/* contact faq area start */}
  <div className="aq-contact-faq-area pt-120 pb-100">
    <div className="container container-1330">
      <div className="row">
        <div className="col-lg-5">
          <div className="aq-contact-faq-title-box mb-40">
            <span className="aq-section-subtitle mb-10">Faq’s section</span>
            <h4 className="aq-section-title fs-54 ff-onest-med mb-20">Frequently <br /> Asked Questions</h4>
            <div className="aq-contact-faq-btn">
              <a className="aq-btn-black" href="#">Contact us
                <span>
                  <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 14 14" fill="none">
                    <path d="M0.898438 6.90039H12.8984" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6.89844 0.900391L12.8984 6.90039L6.89844 12.9004" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="aq-faq-wrap">
            <div className="accordion" id="accordionExample">
              <div className="accordion-items">
                <div className="accordion-header">
                  <button className="accordion-buttons" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    What is the return process?
                    <span className="aq-faq-icon" />
                  </button>
                </div>
                <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-items">
                <div className="accordion-header">
                  <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    Can I cancel my order after placing it?
                    <span className="aq-faq-icon" />
                  </button>
                </div>
                <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-items">
                <div className="accordion-header">
                  <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    How can I check the status of my order?
                    <span className="aq-faq-icon" />
                  </button>
                </div>
                <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-items">
                <div className="accordion-header">
                  <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                    Which items are not eligible for return?
                    <span className="aq-faq-icon" />
                  </button>
                </div>
                <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-items">
                <div className="accordion-header">
                  <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                    How long does it take to receive a refund after a return?
                    <span className="aq-faq-icon" />
                  </button>
                </div>
                <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-items">
                <div className="accordion-header">
                  <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                    What should I do if I receive a damaged or incorrect product?
                    <span className="aq-faq-icon" />
                  </button>
                </div>
                <div id="collapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* contact faq area end */}
</main>

        </>
    )
}

export default Contact