type Section = { title: string; paragraphs: string[] };
const s = (title: string, ...paragraphs: string[]): Section => ({
  title,
  paragraphs,
});

// Original policy drafting for the implemented Vyoma website and workspace.
// Reference sites informed coverage, not company facts or commercial decisions.
export const EXPANDED_SECTIONS: Record<string, Section[]> = {
  privacy: [
    s(
      "1. Coverage and privacy contact",
      "This notice describes information handling for the Vyoma Labs website and workspace implemented here. It distinguishes actions that send or store information from functions that only run in your browser. A separately hosted product or customer deployment may require additional information or a written data agreement.",
      "Contact hello@vyomalabs.ai about privacy, correction, deletion, or another person’s information. The registered operator, address, and designated privacy or grievance contact must be confirmed before the final policy takes effect.",
    ),
    s(
      "2. Account information",
      "Predict pilot access also stores an account-linked study-credit balance and records of manual credit grants and study reservations. These support access control and reconciliation. Pilot scope, price, taxes, validity, delivery, and cancellation terms are agreed separately in writing before payment; the website does not collect payment or renew subscriptions automatically.",
      "Registration collects your name, email, and password. The database stores your name and email with a randomly salted password hash, not a plain-text password. Session records associate an authenticated session with your account and its expiry.",
      "Your name and email appear in your workspace account area. Settings allow display-name changes and an optional profile photo. A profile photo is uploaded to this server, converted to a square WebP, and saved against your account so it can appear across workspace visits. Replacing or removing it updates the active database record; backups and database journals may retain earlier copies. Email changes, verification, and recovery are not connected in this implementation. The Google and GitHub buttons do not currently send sign-in requests to those providers.",
    ),
    s(
      "3. Saved requests and history",
      "Saving a request, or running the current save-based workflow, retains its title, text, selected tool, identifier, and update time against your account. These records support History, reopening work, and account-scoped search. Any personal information you put in a draft becomes part of that record.",
      "Avoid passwords, API tokens, private keys, and unrelated personal details. Submit another person’s information only with appropriate authority and a lawful basis. Possession of a document or repository URL is not proof of that authority.",
    ),
    s(
      "4. Files, code, images, and audio",
      "File bytes selected in the AI, OCR, Code, and Voice workspace remain in browser memory; those attachment flows do not upload them. Filenames may be included in saved requests. Imported text or source code becomes part of a request and is stored when that request is saved. Profile-photo uploads and Predict packaging uploads are separate server-side flows.",
      "Audio previews use temporary browser URLs. Reopening a request does not restore its original file, which must be reattached. New server-side upload or processing functions need corresponding information about purpose, recipients, retention, and choices before use.",
    ),
    s(
      "Predict studies and packaging",
      "Predict saves study concepts, price and pack information, panel filters, anchor settings, run mode, progress, synthetic reactions, similarities, distributions, method metadata, and requested executive summaries in this server's private database. Exporting a live-study teardown sends selected saved concept details, metrics, and synthetic reaction excerpts to the configured OpenAI summary model. Demo summaries do not use a model provider. Deleting a study also removes its cached summaries. PDF files are generated and downloaded in your browser. Uploaded packaging is re-encoded as WebP and served only to the signed-in account. It can contain confidential material; upload only what you are authorised to use.",
      "Deleting a study removes its active record and its packaging image when no other saved study references that image. Unattached uploads older than 24 hours are cleared when that account next uploads an image; this is not a continuous background deletion schedule. Journals and backups can retain earlier copies. Anonymous human benchmark ratings imported in the result view remain in that browser view unless you export them yourself; they are not submitted to the study API.",
    ),
    s(
      "5. Enquiries and feedback",
      "The contact flow prepares a message in your email application. It reaches our mailbox only if you send it. The copy action places prepared text on your clipboard. Workspace feedback also prepares an email rather than submitting it to a feedback database.",
      "Email correspondence can include your sender details, organisation, message, attachments, and follow-up discussion. It is used to respond and discuss the relevant request. Your provider and the receiving mailbox provider handle messages as part of email delivery. Avoid unnecessary sensitive information.",
    ),
    s(
      "6. Technical requests and login protection",
      "Loading pages and images sends ordinary connection information to the delivering infrastructure, potentially including IP address, browser headers, requested resource, and time. The application also retains a hashed email-based login-attempt identifier, attempt count, and time window to limit repeated credential attempts.",
      "No advertising pixel, third-party analytics tracker, or session-replay integration is installed in the reviewed application. Infrastructure may maintain separate logs. Actual provider names, log contents, access arrangements, and deletion schedules need verification for the deployment.",
    ),
    s(
      "7. Processing purposes",
      "Account details support authentication, profile display, and account administration. Saved requests support actions you choose in the workspace. Session and attempt records support signed-in access and credential-abuse protection. Browser preferences support appearance and tour completion.",
      "Correspondence supports replies, technical assistance, privacy requests, and discussion of proposed work. Additional handling needed for a legal requirement or substantiated security report should be limited to the purpose and information appropriate to that matter. An enquiry is not permission for unrelated uses.",
    ),
    s(
      "8. Model processing and training",
      "The AI, OCR, Code, and Voice request composers still have no connected processing endpoint. Predict is different: Demo mode uses illustrative local fixtures without model requests. When a server administrator configures and enables live Predict processing, a confirmed run sends product concepts, optional packaging images, fictional seed context, and language preferences to OpenAI for reactions, and sends reaction text and anchor statements for embeddings. Saving a study alone does not initiate those requests.",
      "This notice establishes neither a blanket training licence nor an unconfigured future training opt-out. Before deployed services introduce model processing or training-related use, the actual purposes, recipients, retention, and choices must be documented. Written customer agreements may impose additional restrictions.",
    ),
    s(
      "9. Who can access information",
      "The application database holds workspace records. Account access controls scope saved work to the signed-in account. People with authorised administrative access to the underlying server or database may have access to those records. This is not a claim of end-to-end encryption.",
      "Hosting and email providers handle information needed for their services. Limited disclosure may be required by a valid legal obligation or to address a security or rights concern, subject to applicable law. No advertising-data sale or marketing-sharing workflow is implemented here.",
    ),
    s(
      "10. Processing locations",
      "The local database resides on the machine running this application. Its physical location is not established by the site’s domain or branding. Email routing and future hosting can involve other locations.",
      "An ambition to build sovereign AI does not establish India-only processing for every website request or customer record. Processing locations, infrastructure providers, and any legally required transfer arrangements must be established for the actual deployment and customer agreement.",
    ),
    s(
      "11. Retention and deletion",
      "Account and saved-work records persist across server restarts. The implementation has no automatic inactivity deletion or fixed saved-request expiry. History allows deletion of saved work. Request account-level deletion at hello@vyomalabs.ai.",
      "Sessions are valid for up to seven days; logging out invalidates the current session. Expiry of a session or attempt window does not establish physical deletion of its database record. Removal from active records does not guarantee immediate erasure from journals, backups, or separate email copies. Production retention schedules must account for those systems and applicable obligations.",
    ),
    s(
      "12. Choices and privacy requests",
      "You can edit your display name, delete saved requests, change appearance, log out, and clear browser storage. Request access, a copy, correction, closure, deletion, or information about handling at hello@vyomalabs.ai, using your account email where possible.",
      "Identify the relevant information and service. Proportionate identity or authority checks may be needed, especially for another person’s records. Applicable law determines rights and response requirements. If a request cannot be fully completed, the relevant limits should be explained instead of an unconditional erasure promise.",
    ),
    s(
      "13. Security and incidents",
      "Implemented controls include salted password hashing, hashed session tokens, HttpOnly session cookies, same-origin checks for changes, and repeated-attempt limits. These address particular risks but do not replace secure hosting, patching, access management, and backups. No system is free of security risk.",
      "Use a unique password and protect your device. Report suspected exposure to hello@vyomalabs.ai with the affected page, time, and a safe description. Do not send an exposed password or unrelated personal records as evidence.",
    ),
    s(
      "14. Sensitive information and children",
      "The workspace is not presented as a service specifically designed for children. Do not submit a child’s records simply to test a tool. Institutions and guardians must establish appropriate authority and safeguards for any permitted use.",
      "Medical files, financial records, identity documents, recordings, precise locations, and private code can involve additional obligations. Discuss regulated or highly confidential uses before submitting material. A general contact form does not establish a confidential data-processing agreement.",
    ),
    s(
      "15. External sites and revisions",
      "An external destination handles your interaction under its own notice. Review permissions before connecting an integration. Entering a link here does not automatically connect that service.",
      "Changes in hosting, authentication, model connections, file handling, payments, or tracking require corresponding policy review. The date on this page identifies the latest revision. Send privacy questions or concerns to hello@vyomalabs.ai.",
    ),
  ],
  cookies: [
    s(
      "1. About this inventory",
      "This notice describes browser storage identified in the current Vyoma website and workspace. A cookie is sent with eligible requests to its site. Local storage is retained in your browser and read by website scripts. Their different purposes are listed below.",
      "This is an inventory of implemented behaviour, not advance consent to every technology that might be added. Linked products and outside sites may have different practices.",
    ),
    s(
      "2. Authentication cookie: vyoma_session",
      "Signing in sets the first-party vyoma_session cookie containing a random token. The server checks its hashed counterpart to recognise the account. This cookie is necessary for authenticated workspace access and account-specific saved work.",
      "Its maximum age is seven days and its path is the whole site. HttpOnly prevents JavaScript from reading it; SameSite=Lax limits some cross-site transmission. Secure is enabled in production. These flags do not encrypt the saved-work database or protect a compromised device.",
    ),
    s(
      "3. Session expiry and logout",
      "Log out in Settings, or Sign out in the account menu, invalidates the current session on the server and removes its cookie. Expiry requires a new sign-in. Removing the cookie in browser settings also removes that browser’s access token.",
      "Logout does not delete your account or saved work. A session in another browser is separate. On a shared device, log out and consider clearing site data when finished.",
    ),
    s(
      "4. Appearance preference: theme",
      "The local-storage key theme remembers light, dark, or system appearance on the current website origin. It supports presentation, not advertising or cross-site profiling. The theme component sets no automatic expiry.",
      "Change it through the theme control or remove it by clearing site data. Blocking storage may prevent persistence. System appearance follows the device setting when selected.",
    ),
    s(
      "5. Tour completion: vyoma-welcome-",
      "A key beginning vyoma-welcome- followed by your account identifier remembers completion or dismissal of the three-step welcome tour. It prevents the tour from reopening on every visit in the same browser.",
      "This preference has no automatic expiry and is not a shared advertising identifier. Clearing site data can show the tour again. Settings also lets you reopen it. Different devices can have different tour preferences.",
    ),
    s(
      "6. Temporary file previews and caches",
      "Selected files and audio preview URLs are temporarily held in browser memory. They are not durable file backups or authentication cookies. Preview URLs are released when the relevant selection or screen is cleared.",
      "Your browser may cache downloaded images, scripts, and styles. Clearing cached site assets is different from deleting account records on the server. Saved requests remain until removed through the relevant account controls or handling.",
    ),
    s(
      "7. Analytics and advertising",
      "No advertising pixel, analytics event tracker, or session-replay integration is installed in the reviewed application. There is therefore no analytics consent switch for an unconnected tracker. The session cookie handles authentication; appearance and tour values handle preferences.",
      "Deployment checks must identify infrastructure or third-party scripts that change this inventory. Before optional tracking is introduced, its purposes, providers, and any legally required choice controls must be implemented. This notice is not permission for unspecified future tracking.",
    ),
    s(
      "8. Managing storage",
      "Browser settings let you inspect, block, and remove cookies and site storage. Clearing local storage removes appearance and tour preferences. Removing the session cookie signs that browser out. Blocking cookies prevents normal authenticated workspace access.",
      "Storage controls generally apply to the current browser or profile, not all devices. Private browsing has separate storage whose lifecycle is controlled by your browser. Look under privacy, site data, or site permissions for the relevant controls.",
    ),
    s(
      "9. Outside sites and delivery infrastructure",
      "Following a link to GitHub, LinkedIn, X, Tiesverse Foundation, or another service takes you to a different site. Its storage is not governed by this website’s login and theme settings.",
      "Hosting infrastructure may use additional delivery or security mechanisms. Their actual names, lifetimes, and purposes require verification for the deployed service. No unverified payment-cookie or analytics-provider inventory is asserted here.",
    ),
    s(
      "10. Questions and changes",
      "The revision date identifies the latest inventory. New storage purposes require updated descriptions and any necessary choices. Email hello@vyomalabs.ai about a stored value you see, identifying its name and the relevant page. Never include the value of an authentication token.",
    ),
  ],
  "cancellation-and-refunds": [
    s(
      "1. Current website and workspace",
      "The current website and local workspace have no checkout, payment collection, paid subscription, or prepaid credits. Enquiring, registering, saving a request, or visiting the dashboard does not create a charge. Those actions alone create no payment to refund.",
      "This notice also explains how to raise issues when a separate commercial agreement applies. It does not invent a payment processor, renewal date, refund window, or credit expiry for an offer that has not established those terms.",
    ),
    s(
      "2. Terms attached to a purchase",
      "Before accepting a paid offer, review the seller, scope, total price, taxes, billing schedule, usage conditions, delivery expectations, cancellation method, and refund eligibility. Keep the accepted offer, invoice, or project agreement.",
      "A written agreement may define particular arrangements for an engagement. Applicable mandatory rights continue to apply. A product page or introductory email does not establish a universal no-refund condition.",
    ),
    s(
      "3. Requesting cancellation",
      "Email hello@vyomalabs.ai from the address associated with the engagement. Identify the product or project, invoice or reference, and what you want to cancel. Ask for confirmation of the effective date and any remaining obligations.",
      "Logging out, deleting a draft, or stopping use is not cancellation of a separate paid agreement. Any future recurring-billing offer must explain how to cancel before renewal and what access remains afterwards.",
    ),
    s(
      "4. Engineering engagements and milestones",
      "Commissioned work may involve agreed deliverables, reserved time, completed milestones, and third-party costs. The signed scope should state their treatment if work ends. No fixed cancellation charge is established by this website.",
      "If delivered work differs from the agreed scope, describe the difference and identify the requirement. The remedy depends on that agreement and applicable rights, not another provider’s refund practices.",
    ),
    s(
      "5. Errors and disputed charges",
      "Report a suspected duplicate, incorrect, or unauthorised charge promptly. Provide its date, amount, currency, transaction or invoice reference, and a short explanation. Redact unrelated transactions from supporting statements.",
      "Do not send a full card number, security code, bank password, or one-time passcode. The issue should be checked against the relevant service and transaction records. Established corrections and any refund should be confirmed in writing.",
    ),
    s(
      "6. Refund requests and processing",
      "A request may concern a billing error, an agreed cancellation remedy, an unresolved failure to deliver contracted work, or a right under applicable law. Explain its basis and steps already taken to resolve it.",
      "Acknowledgement is not approval. A response should identify the outcome and, when relevant, the amount, reason, and payment route. No approval or settlement timeline is promised here because a payment-processing arrangement is not configured.",
    ),
    s(
      "7. Subscriptions, usage, and credits",
      "A future recurring or metered offer must state renewal conditions, cancellation deadlines, charge calculation, and treatment of delivered usage. Account creation does not imply automatic renewal.",
      "Any credit scheme must separately state eligible uses, validity, expiry, transfer rules, and treatment on closure. The current workspace has no purchasable credits. No other company’s expiry or forfeiture rule is imported here.",
    ),
    s(
      "8. External purchases and data deletion",
      "For an external purchase, identify the party that issued the invoice and collected payment. Its procedure may be relevant alongside the agreement and applicable law. A link from Vyoma does not make every outside transaction a Vyoma purchase.",
      "Account closure, personal-data deletion, and billing remedies are distinct requests. They can be raised together, but transaction records may have separate retention obligations. See the Privacy Policy for access and deletion requests.",
    ),
    s(
      "9. Contact and revisions",
      "Send cancellation and refund enquiries to hello@vyomalabs.ai with the minimum information needed to locate the transaction or agreement. The date identifies the latest revision. Product-specific terms should be available before purchase, rather than added retrospectively through this page.",
    ),
  ],
  terms: [
    s(
      "1. Services and related agreements",
      "These terms cover the Vyoma Labs website, workspace, documentation, and tools offered through this site. References to you include a person using the services and an organisation that person is authorised to represent. Read these terms alongside the Privacy Policy, Acceptable Use Policy, Cookies and Browser Storage notice, and Cancellations and Refunds policy.",
      "A signed project agreement or product-specific agreement may add requirements. Where a signed agreement expressly replaces a provision here for an engagement, it governs that conflict. A product description, introductory email, or external link does not itself establish a paid engagement or service-level commitment.",
    ),
    s(
      "2. Eligibility and authority",
      "You must be legally able to enter the applicable agreement. If you cannot do so independently because of your age or legal capacity, do not register without an appropriate arrangement with a parent, guardian, or authorised institution. If you act for an organisation, ensure you have authority to use its information and accept the applicable obligations.",
      "Provide accurate account details and do not misrepresent your identity or affiliation. Institutional access does not remove an institution’s responsibilities towards students, employees, clients, or other people whose information it handles.",
    ),
    s(
      "3. Account security and access",
      "Use a unique password, protect access to your email, and log out on shared devices. Do not share session tokens or access another person’s account. Notify hello@vyomalabs.ai if you suspect unauthorised access, without sending your password or live credentials.",
      "The current workspace uses email and password authentication. Google and GitHub sign-in buttons are not connected to identity providers. Signing out invalidates the current session; it does not delete your account or saved requests. Account recovery and email verification require a separate integration.",
    ),
    s(
      "4. Enabled functions and processing boundaries",
      "Access is limited to the functions actually enabled for your account. Vyoma’s portfolio includes research, documents, code, speech, web information, evaluation, forecasting, language models, and geospatial analysis. Listing a capability does not grant permission to access another party’s repository, website, dataset, or system.",
      "The AI, OCR, Code, and Voice workspace retains requests and drafts without connected processing. Predict supports separately labelled demo fixtures and a server-configured live synthetic-study pipeline. A demo does not analyse packaging content or produce a validated consumer prediction. Synthetic purchase intent is not a population estimate, sales forecast, or replacement for a suitable human study. Live results must not be represented as real respondent interviews.",
    ),
    s(
      "5. Your material and permissions",
      "You retain the rights you already hold in documents, prompts, source code, recordings, datasets, and other submitted material. You must have the permissions necessary for the requested actions, including permissions from employers, clients, speakers, rights holders, and people whose information is involved.",
      "You authorise the handling needed to carry out your chosen actions, such as storing a draft and displaying it to your account. This does not transfer ownership of your material to Vyoma or create an unrestricted permission to publish it. Further processing must follow the relevant privacy notice and any written customer agreement.",
    ),
    s(
      "6. Reviewing outputs and acting on results",
      "When processing is connected, review results before relying on them. Verify quotations against sources, compare extracted fields with original documents, test suggested code, and check transcripts against recordings. Automated results can omit context, misunderstand language, or contain incorrect statements.",
      "You remain responsible for publication, deployment, communications, and decisions based on results. Do not present generated material as verified evidence or a qualified professional’s conclusion without appropriate review. Similar requests may produce similar outputs; no exclusivity is promised.",
    ),
    s(
      "7. Documents, software, and recordings",
      "Only import material you may lawfully process. Minimise personal identifiers and confidential information, and do not put passwords, private keys, or API tokens in requests. Keep the original record when an authoritative source is needed.",
      "Code assistance does not grant a software licence or permission to run commands in another environment. Review dependencies, licences, changes, and tests. For audio, obtain required recording and speaker permissions. Product-specific boundaries are set out in the Acceptable Use Policy.",
    ),
    s(
      "8. Intellectual property and published resources",
      "Vyoma’s branding, original writing, interface, and software remain subject to their owners’ rights. Browsing the site does not grant permission to redistribute protected assets or imply endorsement. Third-party marks identify their owners and do not establish a partnership.",
      "A model, dataset, or software release may carry a separate licence. Read the licence attached to that item. These website terms do not replace its permissions or restrictions, and a public description is not itself a licence to model weights, training data, or source code.",
    ),
    s(
      "9. Research, evaluation, and feedback",
      "Research writing describes methods and perspectives in its stated context. A benchmark depends on its dataset, configuration, and limitations. A research article is not a certification that a method is suitable for a particular deployment.",
      "Describe evaluations accurately and stay within authorised access. If you provide feedback, do not include another party’s confidential material. We may use suggestions to improve the relevant experience; sending feedback does not create a paid consulting arrangement or an obligation to implement it.",
    ),
    s(
      "10. Fees and purchases",
      "The current site and local workspace have no checkout, paid subscription, or credit wallet. Sending an enquiry, registering, or saving a request does not authorise a charge.",
      "A paid offer must specify the scope, price, taxes, billing schedule, delivery expectations, and applicable cancellation and refund terms before acceptance. Do not infer another provider’s credit expiry, automatic renewal, payment processor, or no-refund rule. See Cancellations and Refunds for billing requests.",
    ),
    s(
      "11. Integrations and external services",
      "External services have their own terms and privacy practices. Before connecting one, review the information involved and the permissions requested. You are responsible for permissions you grant and can revoke through the relevant provider.",
      "Entering a repository URL does not currently clone or connect it. Selecting a file does not publish it. If an integration introduces another processing recipient, the relevant service notice and agreement must explain that handling.",
    ),
    s(
      "12. Availability and changes",
      "Features may change to address maintenance, security, and operational requirements. Keep separate copies of important material. The workspace is not an emergency service or your only archive. No uninterrupted availability or error-free result is promised by a general website description.",
      "Any uptime, support, delivery, or performance commitment must be expressly agreed in writing. Applicable legal protections that cannot be excluded continue to apply. These draft terms do not establish an arbitrary liability cap or waive mandatory remedies.",
    ),
    s(
      "13. Restrictions and account closure",
      "We may restrict access where reasonably necessary to investigate misuse, protect users, address a security incident, or comply with a binding legal requirement. The response may include limiting an affected function while an issue is investigated. Where appropriate, we may request clarification or explain the action.",
      "You may stop using the service and request closure at hello@vyomalabs.ai. Save material you need first. Account deletion and retention are addressed in the Privacy Policy. Contact us if you believe a restriction was applied in error; do not evade it through another account.",
    ),
    s(
      "14. Complaints, notices, and disputes",
      "Send questions, complaints, or rights concerns to hello@vyomalabs.ai with the relevant account, product, or engagement and enough context to identify the issue. We will seek to resolve concerns through direct discussion. Do not send passwords or unnecessary identity documents.",
      "Applicable law and any valid written agreement determine legal remedies and the appropriate forum. This review draft does not select an unconfirmed arbitration seat, court, corporate address, or jurisdiction clause. Contacting us does not remove mandatory consumer or data-protection rights.",
    ),
    s(
      "15. Revisions",
      "The date on this page identifies the latest revision. Material changes should be communicated through an appropriate website, account, or email notice stating when they apply. Changes do not remove rights that cannot lawfully be excluded. The operator’s registered details and formal notice information remain subject to confirmation before these drafts take effect.",
    ),
  ],
  "acceptable-use": [
    s(
      "1. Scope and responsibility",
      "This policy covers activity through Vyoma accounts, tools, integrations, and communication channels. It applies to your instructions, submitted material, saved requests, and use of results, including actions by people you authorise through your access.",
      "A legitimate objective does not excuse an unauthorised method. Establish permission for documents, recordings, repositories, websites, and systems before using them. A product’s existence does not grant those permissions.",
    ),
    s(
      "2. Vyoma AI: research and writing",
      "Do not fabricate evidence, invent source attributions, impersonate an expert, or knowingly present false material as verified fact. Review claims before publication and retain supporting sources where verification matters.",
      "Do not submit another person’s confidential research or private correspondence without authority. Follow the authorship, assessment, disclosure, and professional-integrity rules applicable to your work.",
    ),
    s(
      "3. Vyoma OCR: documents and records",
      "Only process records you may access for the stated purpose. Do not use extraction to assemble unauthorised identity dossiers, expose account details, or bypass restrictions on personal records. Exclude unrelated identifiers and sensitive fields.",
      "Compare extracted fields with the source before consequential use. Do not alter an extracted value and represent it as an authentic original. A machine-readable copy is not a certificate of document authenticity.",
    ),
    s(
      "4. Vyoma Code: repositories and execution",
      "Work only in repositories and environments you own or are authorised to use. Do not seek assistance to steal credentials, distribute malware, compromise dependencies, or conceal unauthorised changes. Keep private keys and live secrets out of requests.",
      "Review behaviour, permissions, licences, dependencies, and tests before executing suggested code. Permission to read a repository does not necessarily include permission to alter a production environment.",
    ),
    s(
      "5. Vyoma Voice: recordings and attribution",
      "Obtain necessary rights and recording permissions for audio. Do not use transcription or translation to expose private conversations, stalk a person, misattribute statements, or mislead people about what was said.",
      "If a separately enabled feature adapts or generates speech, establish appropriate speaker authorisation and disclosures. Do not create deceptive impersonations, fraudulent communications, or audio intended to defeat identity checks. The current workspace does not offer voice cloning.",
    ),
    s(
      "6. Vyoma Scraper: source access and collection",
      "Respect applicable source permissions, access restrictions, privacy, copyright, site conditions, and reasonable request limits. Do not evade authentication, defeat paywalls, or overwhelm a website.",
      "Do not harvest credentials, collect private personal profiles, or disguise automation to bypass a restriction. Reachability is not blanket permission to copy or republish content. Retain source provenance where needed for lawful reuse.",
    ),
    s(
      "7. Vyoma Sentinel: authorised evaluation",
      "Limit assessments to systems and models for which you have explicit authority, a defined scope, and appropriate handling of findings. Stop if testing exceeds that scope or exposes unrelated information.",
      "Do not use evaluation tools to deploy an exploit, exfiltrate data, or evade protective controls outside an authorised assessment. Report findings safely to the responsible owner without publishing secrets or personal records.",
    ),
    s(
      "8. Predict, IndicLM, and Geo",
      "For Vyoma Predict, distinguish illustrative demos and synthetic reactions from real consumer observations. Do not represent a fictional seed as a recruited respondent, claim population representativeness from repeated seed draws, or present synthetic purchase intent as a guaranteed sales outcome. Check consequential decisions against suitable human evidence. For Vyoma IndicLM, follow the actual model and dataset licences.",
      "For Vyoma Geo, use imagery and location information for authorised purposes. Do not use analysis to target a person for harm, conduct unlawful surveillance, or disclose sensitive locations without appropriate authority.",
    ),
    s(
      "9. Fraud and deceptive communications",
      "Do not use any tool to trick someone into disclosing credentials, transferring money, or believing a false identity or affiliation. Forged invoices, fake support interactions, deceptive fundraising, and fabricated institutional communications are prohibited.",
      "Do not hide the true sender or ignore a valid request to stop unwanted contact. Automation does not remove responsibility for the audience, purpose, consent, and accuracy of communications.",
    ),
    s(
      "10. Safety, dignity, and exploitation",
      "Do not threaten, sexually exploit, stalk, coordinate violence against, or unlawfully discriminate against a person. Do not facilitate child sexual abuse, targeted harassment, or disclosure of private information intended to expose someone to harm.",
      "Legitimate prevention, analysis, and reporting work must still handle sensitive examples appropriately. It does not authorise operational assistance for abuse. Use the minimum information needed for an authorised purpose.",
    ),
    s(
      "11. Consequential and regulated use",
      "Do not make automated output the sole authority for decisions affecting health, legal rights, money, employment, education, essential services, or physical safety. Use qualified review, validation, and safeguards appropriate to the setting.",
      "A general account does not establish approval for regulated deployment. Discuss clinical, financial, biometric, public-safety, or similarly sensitive requirements before integration. The website is not an emergency-response channel.",
    ),
    s(
      "12. Children and personal information",
      "Do not target children or vulnerable people for manipulation or exploitation. Establish appropriate permissions and safeguards before any otherwise permitted handling of a child’s material. Avoid identifiable records simply to demonstrate a feature.",
      "Access granted for one task does not authorise unrelated profiling, publication, or sharing. Honour applicable restrictions imposed by the people, organisations, and licences responsible for the material.",
    ),
    s(
      "13. Platform and account integrity",
      "Do not access another user’s account, interfere with saved work, bypass authentication, evade usage limits, or disrupt availability. Do not expose session tokens or use credentials without authority.",
      "Do not extract private datasets, non-public model assets, credentials, or protected implementation details through unauthorised methods. Benchmarking and research must stay within a lawful, authorised scope.",
    ),
    s(
      "14. Reporting abuse and rights concerns",
      "Email hello@vyomalabs.ai with the product or page, approximate date and time, what happened, and how you are affected. Include a link or short redacted example where possible. Explain if you act for a rights holder.",
      "Do not reproduce illegal material or send live credentials. Avoid collecting additional private information to strengthen a report. For security concerns, describe the minimum steps needed to understand the issue without continuing exploitation.",
    ),
    s(
      "15. Investigation and review",
      "We may request clarification, restrict an affected feature, or suspend access while investigating credible abuse or security concerns. Urgent protective action may precede notice. Information used in an investigation should be appropriate to the issue and applicable obligations.",
      "If you believe a restriction is mistaken, email the account address, relevant notice, and explanation to hello@vyomalabs.ai. Any disclosure to an authority must have an appropriate legal basis. Do not evade restrictions through another account.",
    ),
    s(
      "16. Changes and proposed uses",
      "These boundaries will be reviewed as product capabilities and deployment contexts change. Additional deployment requirements should accompany the relevant service. Ask about uncertain uses before submitting sensitive information. The date on this page identifies the current review draft.",
    ),
  ],
};
