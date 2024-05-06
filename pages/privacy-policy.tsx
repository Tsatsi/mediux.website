
import NavigationBar from "components/NavigationBar";
import Footer from "../components/Footer";
import Modal from "components/Modal";
import ModalForm from "components/ModalForm";

const policyTitles = [
    "/01 Introduction",
    "/02 Definitions and key terms",
    "/03 What Information Do We Collect?",
    "/04 How Do We Use The Information We Collect?",
    "/05 When does Wisemind Technologies use end user information from third parties?",
    "/06 When does Wisemind Technologies use customer information from third parties?",
    "/07 Do we share the information we collect with third parties?",
    "/08 Where and when is information collected from customers and end users?",
    "/09 How Do We Use Your Email Address?",
    "/10 How Long Do We Keep Your Information?",
    "/11 How Do We Protect Your Information?",
    "/12 Could my information be transferred to other countries?",
    "/13 Is the information collected through the Wisemind Technologies Service",
    "/14 Can I update or correct my information?",
    "/15 Sale of Business",
    "/16 Affiliates",
    "/17 Governing Law",
    "/18 Your Consent",
    "/19 Links to Other Websites",
    "/20 Cookies",
    "/21 Blocking",
    "/22 Changes To Our Privacy Policy",
    "/23 Third-Party Services",
    "/24 Tracking Technologies",
    "/25 California Residents",
    "/26 Contact Us"
]

export default function PrivacyPolicy() {
    return (
        <div>
            <div className="">
                <div>
                    <NavigationBar />
                </div>
                <div className="flex flex-col w-full items-center">
                    <div className="w-full lg:w-[1240px] flex justify-center">
                        <div className="w-11/12 lg:w-[1240px] flex justify-center">
                            <div className="w-full lg:flex">
                                <div className="hidden lg:block lg:w-[350px] mt-[55px]">
                                    <div className="sticky top-0 overflow-y-scroll">
                                        {policyTitles.map((title, index) => {
                                            return (
                                                <button
                                                    className="block text-start text-[#0D2344] opacity-[0.25] hover:opacity-100 mb-[16px] hover:font-bold w-[240px] text-[14px]"
                                                    onClick={() => {
                                                        const element = document?.getElementById(title)
                                                        element?.scrollIntoView({ behavior: 'smooth' })
                                                    }}>{title.toUpperCase()}</button>
                                            )
                                        })}
                                    </div>
                                </div>
                                <div className="lg:ml-4 lg:w-[890px] flex col-sa justify-center bg-white rounded-xl lg:shadow-lg text-[#475467]">
                                    <div className="lg:w-10/12 text-[14px]">
                                        <h1 className="my-[48px]"><span className="font-bold text-black">Last update:</span><span> 01 March 2024</span></h1>
                                        <div>
                                            <h1 className="mb-[24px]" id="/01 Introduction" ><span className="mr-2 font-bold lg:text-[28px] text-[#437C9D]">/01</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Introduction</span></h1>
                                            <p>
                                                Wisemind Technologies (“we,” “our,” or “us”) is committed to protecting your privacy. This Privacy Policy
                                                explains how your personal information is collected, used, and disclosed by Wisemind Technologies.
                                                This Privacy Policy applies to our website, and its associated subdomains (collectively, our “Service”)
                                                alongside our application, Wisemind Technologies. By accessing or using our Service, you signify that you
                                                have read, understood, and agree to our collection, storage, use, and disclosure of your personal information
                                                as described in this Privacy Policy and our Terms of Service. This Privacy Policy was created with Termify.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/02 Definitions and key terms"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/02</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Definitions and key terms</span></h1>
                                            <article>
                                                <p className="my-4">
                                                    To help explain things as clearly as possible in this Privacy Policy,
                                                    every time any of these terms are referenced, are strictly defined as:
                                                </p>
                                                <ul className="list-disc ml-3">
                                                    <li className="mt-2">
                                                        Cookie: small amount of data generated by a website and saved by
                                                        your web browser. It is used to identify your browser, provide
                                                        analytics, remember information about you such as your language
                                                        preference or login information.
                                                    </li>
                                                    <li className="my-2">
                                                        Company: when this policy mentions “Company,” “we,” “us,” or “our,”
                                                        it refers to Wisemind Technologies, 299 Pendoring Rd Blackheath,
                                                        Randburg, 2195 that is responsible for your information under this
                                                        Privacy Policy.
                                                    </li>
                                                    <li>
                                                        Country: where Wisemind Technologies or the owners/founders of Wise
                                                        Mind Technologies are based, in this case is South Africa
                                                    </li>
                                                    <li className="my-2">
                                                        Customer: refers to the company, organization or person that signs
                                                        up to use the Wisemind Technologies Service to manage the
                                                        relationships with your consumers or service users.
                                                    </li>
                                                    <li>
                                                        Device: any internet connected device such as a phone, tablet,
                                                        computer or any other device that can be used to visit Wise Mind
                                                        Technologies and use the services.
                                                    </li>
                                                    <li className="my-2">
                                                        IP address: Every device connected to the Internet is assigned a
                                                        number known as an Internet protocol (IP) address. These numbers are
                                                        usually assigned in geographic blocks. An IP address can often be
                                                        used to identify the location from which a device is connecting to
                                                        the Internet.
                                                    </li>
                                                    <li>
                                                        Personnel: refers to those individuals who are employed by Wise Mind
                                                        Technologies or are under contract to perform a service on behalf of
                                                        one of the parties.
                                                    </li>
                                                    <li className="my-2">
                                                        Personal Data: any information that directly, indirectly, or in
                                                        connection with other information — including a personal
                                                        identification number — allows for the identification or
                                                        identifiability of a natural person.
                                                    </li>
                                                    <li>
                                                        Service: refers to the service provided by Wisemind Technologies as
                                                        described in the relative terms (if available) and on this platform.
                                                    </li>
                                                    <li className="my-2">
                                                        Third-party service: refers to advertisers, contest sponsors,
                                                        promotional and marketing partners, and others who provide our
                                                        content or whose products or services we think may interest you.
                                                    </li>
                                                    <li>
                                                        {
                                                            "Website: Wisemind Technologies's site, which can be accessed via this URL: wisemind.co.za"
                                                        }
                                                    </li>
                                                    <li className="my-2">
                                                        You: a person or entity that is registered with Wise Mind
                                                        Technologies to use the Services.
                                                    </li>
                                                </ul>
                                            </article>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/03 What Information Do We Collect?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/03</span><span className="text-[#0D2344] font-bold lg:text-[28px]">What Information Do We Collect?</span></h1>
                                            <p className="my-4">
                                                We collect information from you when you visit our website, register on
                                                our site, place an order, subscribe to our newsletter, respond to a
                                                survey or fill out a form.
                                            </p>
                                            <ul className="list-disc ml-3">
                                                <li className="mt-2">Name / Username</li>
                                                <li className="my-2">Phone Numbers</li>
                                                <li>Email Addresses</li>
                                                <li className="my-2">Job Titles</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/04 How Do We Use The Information We Collect?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/04</span><span className="text-[#0D2344] font-bold lg:text-[28px]">How Do We Use The Information We Collect?</span></h1>
                                            <article>
                                                Any of the information we collect from you may be used in one of the
                                                following ways:
                                                <ul className="list-disc ml-3">
                                                    <li className="mt-2">
                                                        To personalize your experience (your information helps us to better
                                                        respond to your individual needs)
                                                    </li>
                                                    <li className="my-2">
                                                        To improve our website (we continually strive to improve our website
                                                        offerings based on the information and feedback we receive from you)
                                                    </li>
                                                    <li>
                                                        To improve customer service (your information helps us to more
                                                        effectively respond to your customer service requests and support
                                                        needs)
                                                    </li>
                                                    <li className="my-2">To process transactions</li>
                                                    <li>
                                                        To administer a contest, promotion, survey or other site feature
                                                    </li>
                                                    <li className="my-2">To send periodic emails</li>
                                                </ul>
                                            </article>
                                        </div>
                                        <div id="test" className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/05 When does Wisemind Technologies use end user information from third parties?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/05</span><span className="text-[#0D2344] font-bold lg:text-[28px]">When does Wisemind Technologies use end user information from third parties?</span></h1>
                                            <p>
                                                Wisemind Technologies will collect End User Data necessary to provide
                                                the Wisemind Technologies services to our customers.
                                            </p>
                                            <p>
                                                End users may voluntarily provide us with information they have made
                                                available on social media websites. If you provide us with any such
                                                information, we may collect publicly available information from the
                                                social media websites you have indicated. You can control how much of
                                                your information social media websites make public by visiting these
                                                websites and changing your privacy settings.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/06 When does Wisemind Technologies use customer information from third parties?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/06</span><span className="text-[#0D2344] font-bold lg:text-[28px]"> When does Wisemind Technologies use customer information from third parties?</span></h1>
                                            <p>
                                                We receive some information from the third parties when you contact us.
                                                For example, when you submit your email address to us to show interest
                                                in becoming a Wisemind Technologies customer, we receive information
                                                from a third party that provides automated fraud detection services to
                                                Wisemind Technologies. We also occasionally collect information that is
                                                made publicly available on social media websites. You can control how
                                                much of your information social media websites make public by visiting
                                                these websites and changing your privacy settings.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/07 Do we share the information we collect with third parties?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/07</span><span className="text-[#0D2344] font-bold lg:text-[28px]"> Do we share the information we collect with third parties?</span></h1>
                                            <p>
                                                We may share the information that we collect, both personal and
                                                non-personal, with third parties such as advertisers, contest sponsors,
                                                promotional and marketing partners, and others who provide our content
                                                or whose products or services we think may interest you. We may also
                                                share it with our current and future affiliated companies and business
                                                partners, and if we are involved in a merger, asset sale or other
                                                business reorganization, we may also share or transfer your personal and
                                                non-personal information to our successors-in-interest.
                                            </p>
                                            <p>
                                                We may engage trusted third party service providers to perform functions
                                                and provide services to us, such as hosting and maintaining our servers
                                                and the website, database storage and management, e-mail management,
                                                storage marketing, credit card processing, customer service and
                                                fulfilling orders for products and services you may purchase through the
                                                website. We will likely share your personal information, and possibly
                                                some non-personal information, with these third parties to enable them
                                                to perform these services for us and for you.
                                            </p>
                                            <p>
                                                We may share portions of our log file data, including IP addresses, for
                                                analytics purposes with third parties such as web analytics partners,
                                                application developers, and ad networks. If your IP address is shared,
                                                it may be used to estimate general location and other technographics
                                                such as connection speed, whether you have visited the website in a
                                                shared location, and type of the device used to visit the website. They
                                                may aggregate information about our advertising and what you see on the
                                                website and then provide auditing, research and reporting for us and our
                                                advertisers. We may also disclose personal and non-personal information
                                                about you to government or law enforcement officials or private parties
                                                as we, in our sole discretion, believe necessary or appropriate in order
                                                to respond to claims, legal process (including subpoenas), to protect
                                                our rights and interests or those of a third party, the safety of the
                                                public or any person, to prevent or stop any illegal, unethical, or
                                                legally actionable activity, or to otherwise comply with applicable
                                                court orders, laws, rules and regulations.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/08 Where and when is information collected from customers and end users?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/08</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Where and when is information collected from customers and end users?</span></h1>
                                            <p>
                                                Wisemind Technologies will collect personal information that you submit
                                                to us. We may also receive personal information about you from third
                                                parties as described above.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/09 How Do We Use Your Email Address?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/09</span><span className="text-[#0D2344] font-bold lg:text-[28px]">How Do We Use Your Email Address?</span></h1>
                                            <p>
                                                By submitting your email address on this website, you agree to receive
                                                emails from us. You can cancel your participation in any of these email
                                                lists at any time by clicking on the opt-out link or other unsubscribe
                                                option that is included in the respective email. We only send emails to
                                                people who have authorized us to contact them, either directly, or
                                                through a third party. We do not send unsolicited commercial emails,
                                                because we hate spam as much as you do. By submitting your email
                                                address, you also agree to allow us to use your email address for
                                                customer audience targeting on sites like Facebook, where we display
                                                custom advertising to specific people who have opted-in to receive
                                                communications from us. Email addresses submitted only through the order
                                                processing page will be used for the sole purpose of sending you
                                                information and updates pertaining to your order. If, however, you have
                                                provided the same email to us through another method, we may use it for
                                                any of the purposes stated in this Policy. Note: If at any time you
                                                would like to unsubscribe from receiving future emails, we include
                                                detailed unsubscribe instructions at the bottom of each email.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/10 How Long Do We Keep Your Information?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/10</span><span className="text-[#0D2344] font-bold lg:text-[28px]">How Long Do We Keep Your Information?</span></h1>
                                            <p>
                                                We keep your information only so long as we need it to provide Wise Mind
                                                Technologies to you and fulfill the purposes described in this policy.
                                                This is also the case for anyone that we share your information with and
                                                who carries out services on our behalf. When we no longer need to use
                                                your information and there is no need for us to keep it to comply with
                                                our legal or regulatory obligations, we’ll either remove it from our
                                                systems or depersonalize it so that we can't identify you.`
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/11 How Do We Protect Your Information?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/11</span><span className="text-[#0D2344] font-bold lg:text-[28px]">How Do We Protect Your Information?</span></h1>
                                            <p>
                                                We implement a variety of security measures to maintain the safety of
                                                your personal information when you place an order or enter, submit, or
                                                access your personal information. We offer the use of a secure server.
                                                All supplied sensitive/credit information is transmitted via Secure
                                                Socket Layer (SSL) technology and then encrypted into our Payment
                                                gateway providers database only to be accessible by those authorized
                                                with special access rights to such systems, and are required to keep the
                                                information confidential. After a transaction, your private information
                                                (credit cards, social security numbers, financials, etc.) is never kept
                                                on file. We cannot, however, ensure or warrant the absolute security of
                                                any information you transmit to Wisemind Technologies or guarantee that
                                                your information on the Service may not be accessed, disclosed, altered,
                                                or destroyed by a breach of any of our physical, technical, or
                                                managerial safeguards.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/12 Could my information be transferred to other countries?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/12</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Could my information be transferred to other countries?</span></h1>
                                            <p>
                                                Wisemind Technologies is incorporated in South Africa. Information
                                                collected via our website, through direct interactions with you, or from
                                                use of our help services may be transferred from time to time to our
                                                offices or personnel, or to third parties, located throughout the world,
                                                and may be viewed and hosted anywhere in the world, including countries
                                                that may not have laws of general applicability regulating the use and
                                                transfer of such data. To the fullest extent allowed by applicable law,
                                                by using any of the above, you voluntarily consent to the trans-border
                                                transfer and hosting of such information.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/13 Is the information collected through the Wisemind Technologies Service"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/13</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Is the information collected through the Wisemind Technologies Service</span></h1>
                                            <p>
                                                We take precautions to protect the security of your information. We have
                                                physical, electronic, and managerial procedures to help safeguard,
                                                prevent unauthorized access, maintain data security, and correctly use
                                                your information. However, neither people nor security systems are
                                                foolproof, including encryption systems. In addition, people can commit
                                                intentional crimes, make mistakes or fail to follow policies. Therefore,
                                                while we use reasonable efforts to protect your personal information, we
                                                cannot guarantee its absolute security. If applicable law imposes any
                                                non-disclaimable duty to protect your personal information, you agree
                                                that intentional misconduct will be the standards used to measure our
                                                compliance with that duty.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/14 Can I update or correct my information?"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/14</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Can I update or correct my information?</span></h1>
                                            <p>
                                                The rights you have to request updates or corrections to the information
                                                Wisemind Technologies collects depend on your relationship with Wise
                                                Mind Technologies. Personnel may update or correct their information as
                                                detailed in our internal company employment policies.
                                            </p>
                                            <p>
                                                Customers have the right to request the restriction of certain uses and
                                                disclosures of personally identifiable information as follows. You
                                                can contact us in order to (1) update or correct your personally
                                                identifiable information, (2) change your preferences with respect to
                                                communications and other information you receive from us, or (3) delete
                                                the personally identifiable information maintained about you on our
                                                systems (subject to the following paragraph), by cancelling your
                                                account. Such updates, corrections, changes and deletions will have no
                                                effect on other information that we maintain, or information that we
                                                have provided to third parties in accordance with this Privacy Policy
                                                prior to such update, correction, change or deletion. To protect your
                                                privacy and security, we may take reasonable steps (such as requesting a
                                                unique password) to verify your identity before granting you profile
                                                access or making corrections. You are responsible for maintaining the
                                                secrecy of your unique password and account information at all times.
                                            </p>
                                            <p>
                                                You should be aware that it is not technologically possible to remove
                                                each and every record of the information you have provided to us from
                                                our system. The need to back up our systems to protect information from
                                                inadvertent loss means that a copy of your information may exist in a
                                                non-erasable form that will be difficult or impossible for us to locate.
                                                Promptly after receiving your request, all personal information stored
                                                in databases we actively use, and other readily searchable media will be
                                                updated, corrected, changed or deleted, as appropriate, as soon as and
                                                to the extent reasonably and technically practicable.
                                            </p>
                                            <p>
                                                If you are an end user and wish to update, delete, or receive any
                                                information we have about you, you may do so by contacting the
                                                organization of which you are a customer.
                                            </p>
                                            <h1>Personnel</h1>
                                            <p>
                                                If you are a Wisemind Technologies worker or applicant, we collect
                                                information you voluntarily provide to us. We use the information
                                                collected for Human Resources purposes in order to administer benefits
                                                to workers and screen applicants.
                                            </p>
                                            <p>
                                                You may contact us in order to (1) update or correct your information,
                                                (2) change your preferences with respect to communications and other
                                                information you receive from us, or (3) receive a record of the
                                                information we have relating to you. Such updates, corrections, changes
                                                and deletions will have no effect on other information that we maintain,
                                                or information that we have provided to third parties in accordance with
                                                this Privacy Policy prior to such update, correction, change or
                                                deletion.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/15 Sale of Business"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/15</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Sale of Business</span></h1>
                                            <p>
                                                We reserve the right to transfer information to a third party in the
                                                event of a sale, merger or other transfer of all or substantially all of
                                                the assets of Wisemind Technologies or any of its Corporate Affiliates
                                                (as defined herein), or that portion of Wisemind Technologies or any of
                                                its Corporate Affiliates to which the Service relates, or in the event
                                                that we discontinue our business or file a petition or have filed
                                                against us a petition in bankruptcy, reorganization or similar
                                                proceeding, provided that the third party agrees to adhere to the terms
                                                of this Privacy Policy.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/16 Affiliates"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/16</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Affiliates</span></h1>
                                            <p>
                                                {` We may disclose information (including personal information) about you
                                                    to our Corporate Affiliates. For purposes of this Privacy Policy,
                                                    "Corporate Affiliate" means any person or entity which directly or
                                                    indirectly controls, is controlled by or is under common control with
                                                    Wisemind Technologies, whether by ownership or otherwise. Any
                                                    information relating to you that we provide to our Corporate Affiliates
                                                    will be treated by those Corporate Affiliates in accordance with the
                                                    terms of this Privacy Policy.`
                                                }
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/17 Governing Law"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/17</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Governing Law</span></h1>
                                            <p>
                                                This Privacy Policy is governed by the laws of South Africa without
                                                regard to its conflict of laws provision. You consent to the exclusive
                                                jurisdiction of the courts in connection with any action or dispute
                                                arising between the parties under or in connection with this Privacy
                                                Policy except for those individuals who may have rights to make claims
                                                under Privacy Shield, or the Swiss-US framework.
                                            </p>
                                            <p>
                                                The laws of South Africa, excluding its conflicts of law rules, shall
                                                govern this Agreement and your use of the website. Your use of the
                                                website may also be subject to other local, state, national, or
                                                international laws.
                                            </p>
                                            <p>
                                                By using Wisemind Technologies or contacting us directly, you signify
                                                your acceptance of this Privacy Policy. If you do not agree to this
                                                Privacy Policy, you should not engage with our website, or use our
                                                services. Continued use of the website, direct engagement with us, or
                                                following the posting of changes to this Privacy Policy that do not
                                                significantly affect the use or disclosure of your personal information
                                                will mean that you accept those changes.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/18 Your Consent"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/18</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Your Consent</span></h1>
                                            <p>
                                                {`We've updated our Privacy Policy to provide you with complete transparency into what is being set when you visit our site and how it's being used. By using our website, registering an account, or making a purchase, you hereby consent to our Privacy Policy and agree to its terms.`}
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/19 Links to Other Websites"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/19</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Links to Other Websites</span></h1>
                                            <p>
                                                This Privacy Policy applies only to the Services. The Services may
                                                contain links to other websites not operated or controlled by Wise Mind
                                                Technologies. We are not responsible for the content, accuracy or
                                                opinions expressed in such websites, and such websites are not
                                                investigated, monitored or checked for accuracy or completeness by us.
                                                Please remember that when you use a link to go from the Services to
                                                another website, our Privacy Policy is no longer in effect. Your
                                                browsing and interaction on any other website, including those that have
                                                a link on our platform, is subject to that website’s own rules and
                                                policies. Such third parties may use their own cookies or other methods
                                                to collect information about you.
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/20 Cookies"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/20</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Cookies</span></h1>
                                            <p>
                                                {
                                                    `Wisemind Technologies uses "Cookies" to identify the areas of our website that you have visited. 
                                                    A Cookie is a small piece of data stored on your computer or mobile device by your web browser. We use 
                                                    Cookies to enhance the performance and functionality of our website but are non-essential to their use. 
                                                    However, without these cookies, certain functionality like videos may become unavailable or you would be 
                                                    required to enter your login details every time you visit the website as we would not be able to remember 
                                                    that you had logged in previously. Most web browsers can be set to disable the use of Cookies. However, 
                                                    if you disable Cookies, you may not be able to access functionality on our website correctly or at all. 
                                                    We never place Personally Identifiable Information in Cookies.`
                                                }
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/21 Blocking"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/21</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Blocking and disabling cookies and similar technologies</span></h1>
                                            <p>
                                                {
                                                    `Wherever you're located you may also set your browser to block cookies and similar technologies, 
                                                    but this action may block our essential cookies and prevent our website from functioning properly, 
                                                    and you may not be able to fully utilize all of its features and services. You should also be aware 
                                                    that you may also lose some saved information (e.g. saved login details, site preferences) if you block 
                                                    cookies on your browser. Different browsers make different controls available to you. Disabling a cookie
                                                    or category of cookie does not delete the cookie from your browser, you will need to do this yourself from
                                                    within your browser, you should visit your browser's help menu for more information.`
                                                }
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/22 Changes To Our Privacy Policy"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/22</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Changes To Our Privacy Policy</span></h1>
                                            <p>
                                                We may change our Service and policies, and we may need to make changes
                                                to this Privacy Policy so that they accurately reflect our Service and
                                                policies. Unless otherwise required by law, we will notify you (for
                                                example, through our Service) before we make changes to this Privacy
                                                Policy and give you an opportunity to review them before they go into
                                                effect. Then, if you continue to use the Service, you will be bound by
                                                the updated Privacy Policy. If you do not want to agree to this or any
                                                updated Privacy Policy, you can delete your account.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/23 Third-Party Services"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/23</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Third-Party Services</span></h1>
                                            <p>
                                                {
                                                    `We may display, include or make available third-party content (including
                                                    data, information, applications and other products services) or provide
                                                    links to third-party websites or services ("Third- Party Services").`
                                                }
                                            </p>
                                            <p>
                                                You acknowledge and agree that Wisemind Technologies shall not be
                                                responsible for any Third-Party Services, including their accuracy,
                                                completeness, timeliness, validity, copyright compliance, legality,
                                                decency, quality or any other aspect thereof. Wisemind Technologies
                                                does not assume and shall not have any liability or responsibility to
                                                you or any other person or entity for any Third-Party Services.
                                            </p>
                                            <p>
                                                {
                                                    `Third-Party Services and links thereto are provided solely as a
                                                    convenience to you and you access and use them entirely at your own risk
                                                    and subject to such third parties' terms and conditions.`
                                                }
                                            </p>
                                        </div>
                                        <div>
                                            <h1 className="mb-[24px]" id="/24 Tracking Technologies"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/24</span><span className="text-[#0D2344] font-bold lg:text-[28px]">Tracking Technologies</span></h1>
                                            <h1>Cookies</h1>
                                            <p>
                                                We use Cookies to enhance the performance and functionality of our services but are non-essential to their use.
                                                However, without these cookies, certain functionality like videos may become unavailable or you would be required to
                                                enter your login details every time you visit the platform as we would not be able to remember that you had logged in previously.
                                            </p>
                                            <h1 className="mt-4">Sessions</h1>
                                            <p>
                                                We use "Sessions" to identify the areas of our website that you have visited. A Session is a small piece of
                                                data stored on your computer or mobile device by your web browser.
                                            </p>
                                        </div>
                                        <div className="my-[48px]">
                                            <h1 className="mb-[24px]" id="/25 California Residents"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/25</span><span className="text-[#0D2344] font-bold lg:text-[28px]">California Residents</span></h1>
                                            <p>
                                                The California Consumer Privacy Act (CCPA) requires us to disclose
                                                categories of Personal Information we collect and how we use it, the
                                                categories of sources from whom we collect Personal Information, and the
                                                third parties with whom we share it, which we have explained above.
                                            </p>
                                            <p>
                                                We are also required to communicate information about rights California
                                                residents have under California law. You may exercise the following
                                                rights:
                                            </p>
                                            <ul className="list-disc ml-3">
                                                <li className="mt-2">
                                                    Right to Know and Access. You may submit a verifiable request for
                                                    information regarding the: (1) categories of Personal Information we
                                                    collect, use, or share; (2) purposes for which categories of Personal
                                                    Information are collected or used by us; (3) categories of sources
                                                    from which we collect Personal Information; and (4) specific pieces of
                                                    Personal Information we have collected about you.
                                                </li>
                                                <li className="my-2">
                                                    Right to Equal Service. We will not discriminate against you if you
                                                    exercise your privacy rights.
                                                </li>
                                                <li>
                                                    Right to Delete. You may submit a verifiable request to close your
                                                    account and we will delete Personal Information about you that we have
                                                    collected.
                                                </li>
                                                <li className="my-2">{`Request that a business that sells a consumer's personal data, not sell the consumer's personal data.`}</li>
                                            </ul>
                                            <p>
                                                If you make a request, we have one month to respond to you. If you would
                                                like to exercise any of these rights, please contact us.
                                            </p>
                                            <p>We do not sell the Personal Information of our users.</p>
                                            <p>For more information about these rights, please contact us.</p>
                                        </div>
                                        <div className="mb-[48px]">
                                            <h1 className="mb-[24px]" id="/26 Contact Us"><span className="text-[#437C9D] mr-2 font-bold lg:text-[28px]">/26</span><span className="text-[#0D2344] font-bold lg:text-[28px] ">Contact Us</span></h1>
                                            <p className="my-2">{`Don't hesitate to contact us if you have any questions.`}</p>
                                            <ul className="list-disc ml-3">
                                                <li>Via Phone Number: +27 10 492 6989</li>
                                                <li className="my-2">Via this Link: https://wisemind.co.za</li>
                                                <li>Via this Address: 299 Pendoring RdBlackheath, Randburg, 2195</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Modal>
                        <ModalForm />
                    </Modal>
                    <div className="w-full">
                        <Footer />
                    </div>
                </div>
            </div>
        </div >
    )
}

