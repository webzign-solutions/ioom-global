import {PHONE} from "./data";
export const wa=(msg="I would like to enquire about the next batch of the Online Accounts Internship Programme.")=>`https://wa.me/${PHONE.replace(/\D/g,"")}?text=${encodeURIComponent("Hello IOOM Global, "+msg)}`;
export const DETAIL="/online-programs/accounts-internship";
export const FACTS=[
["cal","Duration","3 months"],
["laptop","Mode","Online: live and interactive, with guided self-practice"],
["people","Batch size","20–25 interns (initial target)"],
["target","Daily commitment","About 2–3 hours including guided practice (final timetable to be confirmed)"],
["ribbon","Certificate","IOOM Global Internship Completion Certificate, subject to approved attendance and assessment requirements"]];
export const MORE=[
["Learning approach","Live classes, demonstrations, assignments, case studies and assessments"],
["Software exposure","Tally Prime and/or Zoho Books, subject to licensing, access and the final trainer plan"],
["Who it is for","Graduates, freshers, commerce students and anyone seeking practical accounting skills"]];
export const OVERVIEW=[
"The IOOM Global Online Accounts Internship Programme helps learners understand and practise the routine accounting activities followed in business organisations. It combines accounting concepts with practical transaction processing, accounting software exercises, Excel-based work, reconciliations and preparation of basic financial reports.",
"Learners work with structured sample business records and simulated company transactions. They practise recording transactions, maintaining ledgers, processing invoices, reconciling balances and preparing financial information under trainer guidance.",
"The programme is delivered online through scheduled live sessions and guided practical assignments. Students participate remotely using their own computer and a stable internet connection. It is separate from any office-based practical internship that may be offered in future."];
export const GAINS=["Understand the accounting cycle and double-entry bookkeeping","Record sales, purchases, receipts, payments and expenses","Maintain customer, supplier, cash and bank records","Practise bank reconciliation and ledger reconciliation","Use Excel for accounting schedules and reports","Gain practical exposure to accounting software demonstrations and exercises","Understand month-end closing and trial balance review","Prepare basic profit and loss account, balance sheet and cash flow information","Develop documentation, accuracy, time-management and reporting skills"];
export const MONTHS=[
["Accounting Fundamentals & Bookkeeping",["Accounting concepts, principles and double-entry system","Chart of accounts, journals and ledgers","Sales, purchase, receipt and payment entries","Cash, bank and petty cash management","Expense recording and supporting documents","Bank reconciliation","Customer and supplier ledger basics","Trial balance preparation and review"]],
["Accounting Software & Business Transactions",["Introduction to Tally Prime: practical exercises","Introduction to Zoho Books or another approved cloud accounting platform","Company setup and chart of accounts","Customer and supplier creation and maintenance","Sales invoice and purchase bill processing","Receipt, payment and journal voucher entries","Inventory accounting fundamentals","Accounts receivable and payable management","Month-end transaction review"]],
["Final Accounts & Financial Reporting",["Accruals, prepayments and provisions","Fixed asset accounting and depreciation","Ledger scrutiny and reconciliation","Trial balance review and adjustments","Preparation of profit and loss account","Balance sheet preparation","Cash flow statement fundamentals","Monthly management reporting","Final practical project: completing accounts for a simulated business"]]];
export const TASKS=["Record sample sales and purchase transactions","Post receipts, payments and expense entries","Prepare bank reconciliation statements from sample bank data","Review customer and supplier balances","Prepare Excel schedules and a trial balance","Enter selected transactions into the training accounting software","Prepare basic financial statements and a monthly accounts summary"];
export const SUPPORT=["Live interactive classes on an approved video-conferencing platform","Trainer demonstrations and screen-sharing for software practice","Weekly assignments with deadlines and feedback","A designated coordinator for attendance, communication and student support","Scheduled doubt-clearing and mentoring sessions","Monthly progress assessments and a final practical project","Approved learning resources and recorded sessions, where available"];
export const WHO=["B.Com, M.Com and other commerce graduates","Graduates and freshers interested in accounting careers","Students who want practical exposure alongside academic learning","Individuals refreshing bookkeeping and accounting skills","Aspiring accounts assistants and junior accounting professionals"];
export const ENTRY="Basic computer literacy and a laptop or desktop with reliable internet. Prior accounting knowledge is helpful but not mandatory if you are willing to complete the foundation module.";
export const ASSESS="Progress is monitored through attendance, weekly practical assignments, software exercises, monthly assessments and a final accounting project. IOOM Global issues the Internship Completion Certificate to learners who meet the programme’s approved attendance, assignment and assessment requirements.";
export const ADMIT=[["Fee","To be announced"],["Batch commencement","To be announced"],["Class schedule","Days and timings to be announced"],["Seats","Limited seats, initial batch target 20–25 interns"],["Enquiry phone",PHONE]];
export const FAQ=[
["Is the programme completely online?","Yes. Live classes and guided practical assignments are delivered online. Learners attend remotely using their own computer and internet connection."],
["Do I need prior accounting experience?","Basic accounting knowledge is helpful but not essential. The programme begins with accounting fundamentals."],
["Do I need a laptop?","Yes. A laptop or desktop computer and a reliable internet connection are recommended for practical work."],
["Will I receive practical training?","Yes. Practical work includes accounting exercises, sample business documents, spreadsheet assignments and accounting software demonstrations."],
["Will I work on actual company accounts?","The online programme uses simulated business records and practical case studies. Any future exposure to real business records will be separately arranged under authorisation, confidentiality and supervision requirements."],
["Will I receive a certificate?","Eligible learners who satisfy the approved attendance and assessment requirements will receive an IOOM Global Internship Completion Certificate."],
["Does IOOM guarantee placement?","No. Job placement is not guaranteed or implied. IOOM may provide career guidance and interview preparation if included in the approved programme."]];
