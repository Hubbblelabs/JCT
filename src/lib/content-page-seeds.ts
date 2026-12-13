/**
 * Bootstrap copy for the footer pages (`/disclaimer`, `/privacy`, `/terms`,
 * `/payment-terms`, `/faq`) and `/careers`, written into SiteConfig by
 * `POST /api/admin/site-config/seed`.
 *
 * **Nothing renders from this file.** These four pages used to fall back to it
 * at render time whenever their SiteConfig key was missing or empty, which made
 * the live text a property of the deployed bundle rather than of the database:
 * the CMS could not be the source of truth for a page it was only sometimes
 * consulted about, and the copy an editor saw depended on whether anyone had
 * pressed Save yet. `ContentPage` now reads the database and only the database.
 *
 * This is bootstrap data in the same sense as the rest of `site-config/seed`:
 * a one-time write that creates the SiteConfig documents on a fresh database,
 * inserted published so a statutory page is never live-but-blank, and
 * insert-only so re-running it can never overwrite what an editor has since
 * written. Once the key exists, this file is dead weight to the running site.
 */
import { TRUST_NAME, TRUST_ADDRESS, SUPPORT_EMAIL, SITE_DOMAIN } from "./legal";

/** Raw `ContentPageSchema` input — parsed by the caller, never cast. */
export type ContentPageSeed = Record<string, unknown>;

const DISCLAIMER: ContentPageSeed = {
  hero: {
    title: "Disclaimer",
    subtitle:
      "The basis on which the information on this website is published.",
  },
  breadcrumb: [{ label: "Disclaimer", href: "" }],
  intro: [
    `The information contained in this website is for general information purposes only. The information is provided by ${TRUST_NAME} and while we endeavour to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Visitors should confirm the accuracy, completeness and currency of information and/or availability of service/offer with the respective authorized officials concerned, particularly before taking any step based upon such information at that particular point of time.`,
  ],
  blocks: [
    {
      type: "text",
      title: "",
      paragraphs: [
        "Any reliance you place on such information is therefore strictly at your own risk. In no event will we be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits are arising out of, or in connection with, the use of this website.",
        `Through this website, you are able to link to other websites, which are not under the control of ${TRUST_NAME}. We have no control over the nature, content and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.`,
        `Every effort is made to keep the website up and running smoothly. However, ${TRUST_NAME} takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.`,
      ],
    },
  ],
};

const PRIVACY: ContentPageSeed = {
  hero: {
    title: "Privacy Policy",
    subtitle:
      "How we collect, use and protect the information you share with us.",
  },
  breadcrumb: [{ label: "Privacy Policy", href: "" }],
  intro: [
    `At ${TRUST_NAME}, we are committed to safeguarding and preserving the privacy of our visitors. You may visit our website without revealing any personal information wherever permissible. Certain transactions may require submission of personal information like profile updates and certain databases. Information that you provide when you communicate with us by any means. We will not sell, swap or rent, or otherwise disclose to any third party any personal information for commercial purpose and such information will be utilized only for the purpose stated. To accomplish such purpose we may disclose the information to our employees, consultants and other concerned having a genuine need to know the information.`,
  ],
  blocks: [
    {
      type: "text",
      title: "Third Party Links",
      paragraphs: [
        "On occasion we include links to third parties on this website. Where we provide a link it does not mean that we endorse or approve that site’s policy towards visitor privacy. You should review their privacy policy before sending them any personal data.",
      ],
    },
    {
      type: "text",
      title: "Information We Collect",
      paragraphs: [
        "Our web server may record the numerical Internet Protocol (IP) address of the computer you are using, Information about your browser and operating system, date and time of access and page which linked you to our website. This information may be used to administer and improve our website and to generate aggregate statistical reports and such like purposes.",
      ],
    },
    {
      type: "text",
      title: "Use of Cookies",
      paragraphs: [
        "Cookies provide information regarding the computer used by a visitor. We may use cookies where appropriate to gather information about your computer in order to assist us in improving our website. We may gather information about your general internet use by using the cookie. Where used, these cookies are downloaded to your computer and stored on the computer’s hard drive. Such information will not identify you personally. It is statistical data. This statistical data does not identify any personal details whatsoever you can adjust the settings on your computer to decline any cookies if you wish. This can easily be done by activating the reject cookies setting on your computer. Our advertisers may also use cookies, over which we have no control. Such cookies (if used) would be downloaded once you click on advertisements on our website.",
      ],
    },
    {
      type: "list",
      title: "How We Use Your Information",
      intro: "",
      ordered: false,
      items: [
        "To provide information to you that you request from us relating to our services.",
        "To provide information to you relating to other products that may be of interest to you. Such additional information will only be provided where you have consented to receive such information.",
        "To inform you of any changes to our website, services or goods and products.",
      ],
    },
    {
      type: "text",
      title: "",
      paragraphs: [
        "If you have previously got services from us we may provide to you details of similar goods or services, or other goods and services, that you may be interested in. Where your consent has been provided in advance we may allow selected third parties to use your data to enable them to provide you with information regarding unrelated goods and services which we believe may interest you. Where such consent has been provided it can be withdrawn by you at any time.",
      ],
    },
    {
      type: "text",
      title: "Storing Your Personal Data",
      paragraphs: [
        "In operating our website it may become necessary to transfer data that we collect from you to locations outside of the Indian Subcontinent for processing and storing. By providing your personal data to us, you agree to this transfer, storing or processing. We do our utmost to ensure that all reasonable steps are taken to make sure that your data is treated stored securely.",
        "Unfortunately the sending of information via the internet is not totally secure and on occasion such information can be intercepted. We cannot guarantee the security of data that you choose to send us electronically, sending such information is entirely at your own risk.",
      ],
    },
    {
      type: "contact",
      title: "Contact Us",
      text: `Please do not hesitate to contact us regarding any matter relating to this Privacy Policy at ${SUPPORT_EMAIL} or write to us at ${TRUST_NAME}, ${TRUST_ADDRESS}.`,
      email: SUPPORT_EMAIL,
      phone: "",
      linkLabel: "",
      linkHref: "",
    },
    {
      type: "text",
      title: "",
      paragraphs: [
        `This privacy policy may be revised/modified/amended at any point of time at the sole discretion of the ${TRUST_NAME}.`,
      ],
    },
  ],
};

const TERMS: ContentPageSeed = {
  hero: {
    title: "Terms & Conditions",
    subtitle: "The terms that govern your use of this website.",
  },
  breadcrumb: [{ label: "Terms & Conditions", href: "" }],
  intro: [
    `Welcome to ${SITE_DOMAIN} site/website. This site is owned managed and operated by (${TRUST_NAME}) or ‘us’ or ‘we’, having its trust registration number is [trust registration number and place of registration]. If you continue to browse and use this website you are agreeing to comply with and be bound by the following terms and conditions of use, which together with our privacy policy govern ${TRUST_NAME} relationship with you in relation to this website. The term ‘you’ refers to the user or viewer of our website.`,
  ],
  blocks: [
    {
      type: "list",
      title: "The use of this website is subject to the following terms of use",
      intro: "",
      ordered: false,
      items: [
        "The content of the pages of this website is for your general information and use only. It is subject to change without notice.",
        "Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website for any particular purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.",
        "Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services or information available through this website meet your specific requirements.",
        "This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance and graphics. Reproduction is prohibited other than in accordance with the copyright notice, which forms part of these terms and conditions.",
        "All trademarks reproduced in this website which are not the property of, or licensed to, the operator are acknowledged on the website.",
        "Unauthorised use of this website may give rise to a claim for damages and/or be a criminal offence.",
      ],
    },
    {
      type: "text",
      title: "Dispute and Jurisdiction",
      paragraphs: [
        "Any Disputes are subject to the laws of India & in the jurisdiction of Coimbatore.",
      ],
    },
    {
      type: "text",
      title: "Copyright & Trademark",
      paragraphs: [
        `Company and its suppliers and licencors expressly reserve all intellectual property rights in all text, processes, programs, products, technology, content and other materials, which appear on this Site. Access to this Site does not confer and shall not be considered as conferring upon anyone any license under any of Company or any third party’s intellectual property rights. All rights, including copyright, in this Site are owned by or licensed to Trust. Any use of this Site or its Contents, including copying or storing it or them in whole or part, other than for your own personal, non-commercial use is prohibited without the permission of the Trust. You may not modify, distribute or re-post anything on this Site for any purpose. Trust names and logos and all related product and service names, design marks and slogans are the trademarks or service marks of ${TRUST_NAME}.`,
      ],
    },
  ],
};

const PAYMENT_TERMS: ContentPageSeed = {
  hero: {
    title: "Online Payment Terms & Refund Policy",
    subtitle:
      "The terms that apply when you pay fees online, and our refund policy.",
  },
  breadcrumb: [{ label: "Payment & Refund Policy", href: "" }],
  intro: [
    `This online payment system is provided by ${TRUST_NAME}. ${TRUST_NAME} may update these terms from time to time and any changes will be effective immediately on being set out here. Please ensure you are aware of the current terms. The country of domicile for ${TRUST_NAME} is India.`,
  ],
  blocks: [
    {
      type: "list",
      title: "Terms & Conditions",
      intro:
        "Please read these terms carefully before using the online payment facility. Using the online payment facility on this website indicates that you accept these terms. If you do not accept these terms do not use this facility. All payments are subject to the following conditions:",
      ordered: false,
      items: [
        "The details of the fees payable are specific to you and are shown when you log in with your unique password. Normally payment is required in advance (i.e. before you commence your activity).",
        `All fees quoted are in Indian Rupees. ${TRUST_NAME} reserves the right to change the fees at any time.`,
        `Your payment will normally reach the ${TRUST_NAME} account to which you are making a payment within two working days.`,
        `We cannot accept liability for a payment not reaching the correct ${TRUST_NAME} account due to you quoting an incorrect account number or incorrect personal details. Neither can we accept liability if payment is refused or declined by the credit/debit card supplier for any reason.`,
        `If the card supplier declines payment, ${TRUST_NAME} is under no obligation to bring this fact to your attention. You should check with your bank/credit/debit card supplier that payment has been deducted from your account.`,
        `In no event will ${TRUST_NAME} be liable for any damages whatsoever arising out of the use, inability to use, or the results of use of this site, any websites linked to this site, or the materials or information contained at any or all such sites, whether based on warranty, contract, tort or any other legal theory and whether or not advised of the possibility of such damages.`,
      ],
    },
    {
      type: "text",
      title: "Refund Policy",
      paragraphs: [
        `If the Customer leaves ${TRUST_NAME} before they complete their service period, there shall be no entitlement to a refund of paid service fees.`,
        `Refunds, if applicable, at the discretion of the Management, will only be made to the debit/credit card used for the original transaction. For the avoidance of doubt nothing in this Policy shall require ${TRUST_NAME} to refund the Fees (or part thereof) unless such Fees (or part thereof) have previously been paid.`,
      ],
    },
    {
      type: "text",
      title: "Privacy Policy",
      paragraphs: [
        `This Privacy Policy applies to all of the products, services and websites offered by ${TRUST_NAME}. Sometimes, we may post product specific privacy notices or Help Centre materials to explain our products in more detail. If you have any questions about this Privacy Policy, please feel free to contact us through our website or write to us at secretary@jct.ac.in.`,
        `The information we collect and how we use it is described in our full Privacy Policy at ${SITE_DOMAIN}/privacy.`,
      ],
    },
    {
      type: "text",
      title: "Changes to our Privacy Policy",
      paragraphs: [
        `${TRUST_NAME} reserves the entire right to modify/amend/remove this privacy statement anytime and without any reason. Nothing contained herein creates or is intended to create a contract/agreement between ${TRUST_NAME} and any user visiting the ${TRUST_NAME} website or providing identifying information of any kind.`,
      ],
    },
    {
      type: "text",
      title: "DND Policy",
      paragraphs: [
        "If you wish to stop any further SMS/email alerts or contacts from our side, all you need to do is send an email to info@jct.ac.in with your mobile number(s) and you will be excluded from the alerts list.",
      ],
    },
    {
      type: "contact",
      title: "Contact Details",
      text: "JCT College of Engineering and Technology, Pichanur, Coimbatore - 641105.",
      email: "info@jct.ac.in",
      phone: "+91 93614 88804",
      linkLabel: "",
      linkHref: "",
    },
  ],
};

const FAQ: ContentPageSeed = {
  hero: {
    title: "Frequently Asked Questions",
    subtitle:
      "Courses, approvals, admission, scholarships, placements and campus — answered.",
  },
  breadcrumb: [{ label: "FAQ", href: "" }],
  intro: [
    "The questions prospective students and parents ask us most often. If yours is not answered here, write to us and the admissions team will help.",
  ],
  blocks: [
    {
      type: "accordion",
      title: "",
      description: "",
      openFirst: true,
      items: [
        {
          title: "What courses are offered at JCT Institutions?",
          paragraphs: [
            "JCT Institutions offers a wide range of programs through its Engineering, Arts & Science, and Polytechnic colleges. Students can choose from B.E., B.Tech., B.Sc., BCA, BBA, B.Com., Diploma programs, and more, depending on their academic goals.",
          ],
          bullets: [],
        },
        {
          title:
            "Is JCT Institutions approved by AICTE and affiliated with a university?",
          paragraphs: [
            "Yes. JCT College of Engineering and Technology is AICTE approved and affiliated with Anna University. JCT College of Arts & Science is affiliated with Bharathiar University. The institution also holds NAAC accreditation, and selected engineering programs are NBA accredited.",
          ],
          bullets: [],
        },
        {
          title: "What is the admission process for JCT Institutions?",
          paragraphs: [
            "Students can apply online through the JCT admission portal or contact the admission office directly. Admissions are available through government counselling (where applicable) and management quota based on eligibility criteria.",
          ],
          bullets: [],
        },
        {
          title: "Are scholarships available at JCT Institutions?",
          paragraphs: [
            "Yes. Eligible students can benefit from government scholarships and institutional scholarship opportunities based on academic performance and eligibility criteria. Students can contact the admission office for complete details.",
          ],
          bullets: [],
        },
        {
          title: "Does JCT Institutions offer industry-oriented learning?",
          paragraphs: [
            "Yes. JCT’s curriculum is designed with industry input and emphasizes practical learning through laboratory sessions, workshops, internships, industrial visits, and project-based education.",
          ],
          bullets: [],
        },
        {
          title: "How can I apply for admission to JCT Institutions?",
          paragraphs: [
            "Students can submit their application online through the official website, download the prospectus, or contact the admissions team for counselling and application guidance.",
          ],
          bullets: [],
        },
        {
          title:
            "Can students from other states apply for admission at JCT Institutions?",
          paragraphs: [
            "Yes. JCT Institutions welcomes applications from students across India. Candidates from other states can apply for admission to Engineering, Arts & Science, and Polytechnic programs, provided they meet the eligibility criteria for their chosen course.",
            "The admission team assists out-of-state students throughout the application process, including eligibility verification, document submission, counselling, and enrolment. JCT also offers hostel facilities, transportation support, and a student-friendly campus environment, making it a convenient choice for students relocating from other states.",
            `For detailed admission guidance, eligibility requirements, and application procedures, students can contact the JCT Admissions Office or apply through the official website (${SITE_DOMAIN}).`,
          ],
          bullets: [],
        },
        {
          title: "Does JCT Institutions provide placement assistance?",
          paragraphs: [
            "Yes. JCT Institutions provides placement training, career guidance, aptitude coaching, mock interviews, and campus recruitment opportunities with leading companies across various industries.",
          ],
          bullets: [],
        },
        {
          title: "Where is JCT Institutions located?",
          paragraphs: [
            "JCT Institutions is located on Velandhavalam Main Road, Pichanur, Coimbatore, Tamil Nadu, offering a peaceful and well-connected campus environment.",
          ],
          bullets: [],
        },
      ],
    },
    {
      type: "contact",
      title: "Still have a question?",
      text: `Write to us and we will get back to you. You can also reach us at ${TRUST_NAME}, ${TRUST_ADDRESS}.`,
      email: SUPPORT_EMAIL,
      phone: "",
      linkLabel: "",
      linkHref: "",
    },
  ],
};

/**
 * Careers — not a footer page (it hangs off each college's "More" menu), but
 * seeded the same way so a fresh database opens with the HR mail address and
 * the HR portal link already in place. General wording only: the old site's
 * list of posts was dated 2015–2016 and is deliberately not carried over.
 */
const CAREERS: ContentPageSeed = {
  hero: {
    title: "Careers",
    subtitle: "Teach, research and work with JCT Institutions.",
  },
  breadcrumb: [{ label: "Careers", href: "" }],
  intro: [
    "JCT Institutions — JCT College of Engineering and Technology, JCT College of Arts and Science and JCT Polytechnic College — welcome applications from committed teachers, researchers and professionals for teaching and non-teaching positions.",
  ],
  blocks: [
    {
      type: "text",
      title: "How to Apply",
      paragraphs: [
        "Apply online through the JCT HR portal, or email your CV with a recent passport-size photograph and copies of your certificates to our HR team. Please mention the post and the college you are applying for.",
      ],
    },
    {
      type: "contact",
      title: "Send Your Resume",
      text: "Email your CV to our HR team, or apply online through the HR portal.",
      email: "hr@jct.ac.in",
      phone: "",
      linkLabel: "Apply Online",
      linkHref: "https://erp.jct.ac.in/hr/",
    },
  ],
};

/**
 * Keyed by registry slug, not by config key — `content-pages.ts` owns the
 * slug → `configKey` mapping, and duplicating it here is how the two drift.
 */
export const CONTENT_PAGE_SEEDS: Record<string, ContentPageSeed> = {
  disclaimer: DISCLAIMER,
  privacy: PRIVACY,
  terms: TERMS,
  "payment-terms": PAYMENT_TERMS,
  faq: FAQ,
  careers: CAREERS,
};
