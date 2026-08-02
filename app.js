        // ─── FIREBASE CONFIG ───────────────────────────────────────────
        // 🔥 Replace with YOUR Firebase config from the Firebase Console
        const firebaseConfig = {
          require 'sinatra'
require 'rest-client'
require 'json'

CLIENT_ID = ENV['Ov23liAnnH13ZAKMS5nP']
CLIENT_SECRET = ENV['4dce96b704a061c6ef6bee46a8e2def89965138d']

get '/' do
  erb :index, :locals => {:client_id =>Ov23liAnnH13ZAKMS5nP}
end
                
            apiKey: "4dce96b704a061c6ef6bee46a8e2def89965138d",
            authDomain: "https://basicadprintingpress-bill.github.io/RS/",
            databaseURL: "https://github.com/login/oauth/access_token",
            projectId: "Ov23liAnnH13ZAKMS5nP",
            storageBucket: "YOUR_PROJECT.appspot.com",
            messagingSenderId: "YOUR_SENDER_ID",
            appId: "Ov23liAnnH13ZAKMS5nP"
        };

        // Initialize Firebase
        firebase.initializeApp(firebaseConfig);
        const db = firebase.database();
        const auth = firebase.auth();

        // ─── STATE ──────────────────────────────────────────────────────
        const openSections = {};
        let lineItemCounter = 0;
        const lineItems = [];
        let invoiceCounter = 100;
        let editingInvoiceId = null;
        let currentTheme = 'dark';
        let currentLang = 'en';

        // ─── TRANSLATIONS ──────────────────────────────────────────────
        const translations = {
            en: {
                'app.name': 'PrintFlow ERP',
                'app.sub': 'Digital Printing Suite',
                'nav.dashboard': 'Dashboard',
                'nav.verify': 'Verify Invoice',
                'nav.sales': 'Sales & Payment',
                'nav.sales_label': 'Sales & Payment',
                'nav.invoice': 'Invoice',
                'nav.estimate': 'Estimate',
                'nav.returned': 'Returned Invoice',
                'nav.customers': 'Customers',
                'nav.custstatement': 'Customer Statement',
                'nav.quotation': 'Quotation',
                'nav.deliverychallan': 'Delivery Challan',
                'nav.purchase': 'Purchase',
                'nav.purchase_label': 'Purchase',
                'nav.purchitems': 'Purchase Items',
                'nav.purchreturns': 'Purchase Returns',
                'nav.bills': 'Bills',
                'nav.vendors': 'Vendors',
                'nav.delivvendors': 'Delivery Vendors',
                'nav.product': 'Product & Service',
                'nav.product_label': 'Product & Service',
                'nav.products': 'Products',
                'nav.categories': 'Category',
                'nav.allproducts': 'All Products',
                'nav.damaged': 'Damaged Items',
                'nav.accounting': 'Accounting',
                'nav.accounting_label': 'Accounting',
                'nav.transactions': 'Transactions',
                'nav.chartofaccount': 'Chart of Account',
                'nav.paymentmethods': 'Payment Methods',
                'nav.taxtax': 'Tax List',
                'nav.inventory': 'Inventory',
                'nav.inventory_label': 'Inventory',
                'nav.dispatch': 'Dispatch',
                'nav.delivered': 'Delivered',
                'nav.pending': 'Pending',
                'nav.stockreport': 'Stock Report',
                'nav.branch': 'Branch',
                'nav.reports': 'Reports',
                'nav.reports_label': 'Reports',
                'nav.acctransact': 'Account Transactions',
                'nav.rptstock': 'Stock Report',
                'nav.ledger': 'Ledger',
                'nav.rptcustledger': 'Customer Ledger',
                'nav.rptvendorledger': 'Vendor Ledger',
                'nav.rptsales': 'Sales',
                'nav.rptpurchase': 'Purchases',
                'nav.expense': 'Daily Expense',
                'nav.profitloss': 'Profit & Loss',
                'nav.balancesheet': 'Balance Sheet',
                'nav.admin': 'Administration',
                'nav.admin_label': 'Administration',
                'nav.marketing': 'Marketing',
                'nav.companysettings': 'Company Settings',
                'nav.staffsettings': 'Staff Settings',
                'nav.invoicecust': 'Invoice Customization',
                'nav.invoicesettings': 'Invoice Settings',
                'nav.purchsettings': 'Purchase Settings',
                'nav.vattax': 'VAT & Tax Settings',
                'nav.productunit': 'Product Unit',
                'nav.paymentmethod': 'Payment Method',
                'nav.users': 'Users & Permissions',
                'nav.passwordchange': 'Password Change',
                'nav.collapse': 'Collapse',
                'theme.light': 'Light',
                'theme.dark': 'Dark',
                'lang.en': 'EN',
                'lang.bn': 'বাংলা',
                'topbar.alerts': 'Alerts',
                'topbar.new_invoice': 'New Invoice',
                'dashboard.this_month': 'This Month',
                'dashboard.last_month': 'Last Month',
                'dashboard.this_year': 'This Year',
                'dashboard.custom_range': 'Custom Range',
                'dashboard.total_sales': 'Total Sales',
                'dashboard.vs_last_month': 'vs last month',
                'dashboard.total_received': 'Total Received',
                'dashboard.outstanding': 'Outstanding',
                'dashboard.of_total': 'of total',
                'dashboard.purchases': 'Purchases',
                'dashboard.net_profit': 'Net Profit',
                'dashboard.active_customers': 'Active Customers',
                'dashboard.stock_items': 'Stock Items',
                'dashboard.low_stock': 'low stock',
                'dashboard.pending_orders': 'Pending Orders',
                'dashboard.to_be_dispatched': 'To be dispatched today',
                'dashboard.sales_vs_purchase': 'Sales vs Purchase (Monthly)',
                'dashboard.category_revenue': 'Product Category Revenue',
                'dashboard.recent_invoices': 'Recent Invoices',
                'dashboard.view_all': 'View All',
                'dashboard.low_stock_alerts': 'Low Stock Alerts',
                'invoice.title': 'Invoices',
                'invoice.new': 'New Invoice',
                'invoice.total': 'Total Invoices',
                'invoice.filter': 'Filter',
                'invoice.export': 'Export',
                'invoice.number': 'Invoice #',
                'invoice.date': 'Date',
                'invoice.customer': 'Customer',
                'invoice.items': 'Items',
                'invoice.amount': 'Amount',
                'invoice.paid': 'Paid',
                'invoice.due': 'Due',
                'invoice.status': 'Status',
                'invoice.action': 'Action',
                'invoice.create_new': 'Create New Invoice',
                'invoice.edit': 'Edit Invoice',
                'invoice.no_customer': '— Select Customer —',
                'invoice.walk_in': 'Walk-in Customer',
                'invoice.new_customer': '+ New Customer',
                'invoice.due_date': 'Due Date',
                'invoice.payment_method': 'Payment Method',
                'invoice.line_items': 'Line Items',
                'invoice.description': 'Description',
                'invoice.size': 'Size (ft)',
                'invoice.qty': 'QTY',
                'invoice.total_sft': 'Total S.FT',
                'invoice.price': 'Price (৳)',
                'invoice.amount': 'Amount (৳)',
                'invoice.subtotal': 'Subtotal',
                'invoice.total': 'Total',
                'invoice.add_line': 'Add Line Item',
                'invoice.discount': 'Discount (৳)',
                'invoice.receive_amount': 'Receive Amount (৳)',
                'invoice.note': 'Note',
                'invoice.cancel': 'Cancel',
                'invoice.save_draft': 'Save Draft',
                'invoice.print': 'Print',
                'invoice.whatsapp': 'WhatsApp',
                'invoice.create': 'Create Invoice',
                'invoice.update': 'Update Invoice',
                'invoice.edit_btn': 'Edit',
                'invoice.share': 'Share',
                'status.paid': 'Paid',
                'status.partial': 'Partial',
                'status.due': 'Due',
                'status.draft': 'Draft',
                'status.overdue': 'Overdue',
                'status.critical': 'Critical',
                'status.low': 'Low',
                'status.active': 'Active',
                'status.low_stock': 'Low Stock',
                'status.good': 'Good',
                'verify.title': 'Customer Verification',
                'verify.subtitle': 'Verify invoice authenticity via QR Code scan or Invoice Number',
                'verify.qr': 'QR Code',
                'verify.invoice_no': 'Invoice No.',
                'verify.position_qr': 'Position QR Code within the frame',
                'verify.open_camera': 'Open Camera',
                'verify.or_generate': '— or generate a sample QR —',
                'verify.enter_invoice': 'Enter Invoice Number',
                'verify.verify': 'Verify',
                'verify.verified': 'Invoice Verified ✓',
                'verify.authentic': 'Authentic document from PrintFlow ERP',
                'statement.title': 'Customer Statement',
                'statement.all_customers': 'All Customers',
                'statement.all': 'All Statements',
                'statement.due': 'Due Statement',
                'statement.paid': 'Paid Statement',
                'statement.export': 'Export',
                'statement.total_invoices': 'Total Invoices',
                'statement.total_amount': 'Total Amount',
                'statement.total_paid': 'Total Paid',
                'statement.total_due': 'Total Due',
                'statement.details': 'Statement Details',
                'statement.date': 'Date',
                'statement.invoice': 'Invoice #',
                'statement.customer': 'Customer',
                'statement.description': 'Description',
                'statement.amount': 'Amount',
                'statement.paid': 'Paid',
                'statement.due': 'Due',
                'statement.status': 'Status',
                'customers.title': 'Customers',
                'customers.add': 'Add Customer',
                'customers.add_new': 'Add New Customer',
                'customers.total': 'Total Customers',
                'customers.active': 'Active',
                'customers.credit': 'Credit Balance',
                'customers.avg_order': 'Avg. Order Value',
                'customers.name': 'Customer Name',
                'customers.phone': 'Phone',
                'customers.email': 'Email',
                'customers.balance': 'Balance',
                'customers.orders': 'Total Orders',
                'customers.status': 'Status',
                'customers.action': 'Action',
                'customers.save': 'Save Customer',
                'customers.address': 'Address',
                'products.title': 'Products & Services',
                'products.add': 'Add Product',
                'products.total': 'Total Products',
                'products.in_stock': 'In Stock',
                'products.out_of_stock': 'Out of Stock / Low',
                'products.all_categories': 'All Categories',
                'products.name': 'Product Name',
                'products.category': 'Category',
                'products.unit': 'Unit',
                'products.buy_price': 'Buy Price',
                'products.sell_price': 'Sell Price',
                'products.stock': 'Stock',
                'products.status': 'Status',
                'products.action': 'Action',
                'products.save': 'Save Product',
                'stock.title': 'Stock Report',
                'stock.export': 'Export',
                'stock.total_items': 'Total Items',
                'stock.value': 'Stock Value',
                'stock.low': 'Low Stock',
                'stock.damaged': 'Damaged',
                'stock.item': 'Item',
                'stock.category': 'Category',
                'stock.unit': 'Unit',
                'stock.opening': 'Opening',
                'stock.in': 'In',
                'stock.out': 'Out',
                'stock.damaged': 'Damaged',
                'stock.closing': 'Closing',
                'stock.status': 'Status',
                'pl.title': 'Profit & Loss',
                'pl.generate': 'Generate',
                'pl.revenue': 'Revenue',
                'pl.sales_revenue': 'Sales Revenue',
                'pl.other_income': 'Other Income',
                'pl.total_revenue': 'Total Revenue',
                'pl.expenses': 'Expenses',
                'pl.cog': 'Cost of Goods',
                'pl.salary': 'Staff Salary',
                'pl.rent': 'Rent & Bills',
                'pl.other': 'Other Expenses',
                'pl.total_expenses': 'Total Expenses',
                'pl.net_profit_label': 'Net Profit — June 2026',
                'pl.profit_margin': 'Profit Margin:',
                'transactions.title': 'Transactions',
                'transactions.new': 'New Transaction',
                'transactions.date': 'Date',
                'transactions.ref': 'Ref',
                'transactions.account': 'Account',
                'transactions.description': 'Description',
                'transactions.debit': 'Debit',
                'transactions.credit': 'Credit',
                'transactions.balance': 'Balance',
                'transactions.save': 'Save Transaction',
                'bs.title': 'Balance Sheet',
                'bs.generate': 'Generate',
                'bs.assets': 'Assets',
                'bs.current_assets': 'Current Assets',
                'bs.cash': 'Cash & Cash Equivalent',
                'bs.receivables': 'Accounts Receivables',
                'bs.inventory': 'Inventories',
                'bs.prepayments': 'Vendor Prepayments',
                'bs.total_current': 'Total Current Assets',
                'bs.non_current': 'Non-Current Assets',
                'bs.ppe': 'Property, Plant & Equipment',
                'bs.total_non_current': 'Total Non-Current Assets',
                'bs.total_assets': 'Total Assets',
                'bs.liabilities': 'Liabilities & Equity',
                'bs.current_liabilities': 'Current Liabilities',
                'bs.payable': 'Accounts Payable',
                'bs.customer_prepay': 'Customer Prepayments',
                'bs.credit_card': 'Credit Card',
                'bs.total_current_liabilities': 'Total Current Liabilities',
                'bs.equity': "Shareholders' Equity",
                'bs.capital': 'Capital Balance',
                'bs.retained': 'Retained Earnings',
                'bs.total_equity': 'Total Equity',
                'bs.total_le': 'Total L + E',
                'users.title': 'Users & Permissions',
                'users.add': 'Add User',
                'users.system_users': 'System Users',
                'users.name': 'Name',
                'users.role': 'Role',
                'users.last_login': 'Last Login',
                'users.status': 'Status',
                'users.permissions': 'Role Permissions',
                'users.sales_module': 'Sales Module',
                'users.purchase_module': 'Purchase Module',
                'users.accounting': 'Accounting',
                'users.inventory': 'Inventory',
                'users.reports': 'Reports',
                'users.admin': 'Administration',
                'roles.super_admin': 'Super Admin',
                'roles.manager': 'Manager',
                'roles.accountant': 'Accountant',
                'roles.sales': 'Sales',
                'settings.company': 'Company Settings',
                'settings.save': 'Save',
                'settings.business_info': 'Business Information',
                'settings.company_name': 'Company Name',
                'settings.business_type': 'Business Type',
                'settings.phone': 'Phone',
                'settings.email': 'Email',
                'settings.address': 'Address',
                'settings.financial': 'Financial Settings',
                'settings.currency': 'Currency',
                'settings.fiscal_year': 'Fiscal Year Start',
                'settings.invoice_prefix': 'Invoice Prefix',
                'settings.invoice_start': 'Invoice Start Number',
                'marketing.title': 'Marketing',
                'marketing.sms': 'SMS Campaign',
                'marketing.sms_desc': 'Send bulk SMS to customers',
                'marketing.email': 'Email Campaign',
                'marketing.email_desc': 'Bulk email marketing',
                'marketing.whatsapp': 'WhatsApp Campaign',
                'marketing.whatsapp_desc': 'Send WhatsApp messages',
                'marketing.edit': 'Edit',
                'marketing.share': 'Share',
                'generic.add': 'Add New',
                'generic.edit': 'Edit',
                'generic.share': 'Share',
                'generic.ready': 'This section is ready',
                'generic.data': 'Data will appear here once entries are created.',
                'invoice.edit': 'Edit Invoice',
                'quotation.title': 'Quotations',
                'quotation.new': 'New Quotation',
                'quotation.number': 'Quotation #',
                'quotation.date': 'Date',
                'quotation.customer': 'Customer',
                'quotation.amount': 'Amount',
                'quotation.status': 'Status',
                'quotation.action': 'Action',
                'quotation.items': 'Items',
                'quotation.valid_till': 'Valid Till',
                'quotation.note': 'Note',
                'quotation.save': 'Save Quotation',
                'challan.title': 'Delivery Challans',
                'challan.new': 'New Challan',
                'challan.number': 'Challan #',
                'challan.date': 'Date',
                'challan.customer': 'Customer',
                'challan.items': 'Items',
                'challan.status': 'Status',
                'challan.action': 'Action',
                'challan.delivery_address': 'Delivery Address',
                'challan.delivery_by': 'Delivery By',
                'challan.note': 'Note',
                'challan.save': 'Save Challan',
                'paymentmethods.title': 'Payment Methods',
                'paymentmethods.add': 'Add Method',
                'paymentmethods.name': 'Method Name',
                'paymentmethods.type': 'Type',
                'paymentmethods.details': 'Details',
                'paymentmethods.status': 'Status',
                'paymentmethods.action': 'Action',
                'paymentmethods.active': 'Active',
                'paymentmethods.save': 'Save Method',
                'taxtax.title': 'Tax List',
                'taxtax.add': 'Add Tax',
                'taxtax.name': 'Tax Name',
                'taxtax.rate': 'Rate (%)',
                'taxtax.type': 'Type',
                'taxtax.status': 'Status',
                'taxtax.action': 'Action',
                'taxtax.active': 'Active',
                'taxtax.save': 'Save Tax',
                'invoicesettings.title': 'Invoice Settings',
                'invoicesettings.save': 'Save Settings',
                'invoicesettings.general': 'General Settings',
                'invoicesettings.prefix': 'Invoice Prefix',
                'invoicesettings.start_no': 'Start Number',
                'invoicesettings.due_days': 'Default Due Days',
                'invoicesettings.currency': 'Currency Symbol',
                'invoicesettings.customize': 'Customization',
                'invoicesettings.theme_color': 'Theme Color',
                'invoicesettings.logo': 'Logo URL',
                'invoicesettings.footer_text': 'Footer Text',
                'invoicesettings.show_tax': 'Show Tax on Invoice',
                'passwordchange.title': 'Password Change',
                'passwordchange.current': 'Current Password',
                'passwordchange.new': 'New Password',
                'passwordchange.confirm': 'Confirm New Password',
                'passwordchange.update': 'Update Password',
            },
            bn: {
                'app.name': 'প্রিন্টফ্লো ইআরপি',
                'app.sub': 'ডিজিটাল প্রিন্টিং স্যুট',
                'nav.dashboard': 'ড্যাশবোর্ড',
                'nav.verify': 'ইনভয়েস যাচাই',
                'nav.sales': 'বিক্রয় ও পেমেন্ট',
                'nav.sales_label': 'বিক্রয় ও পেমেন্ট',
                'nav.invoice': 'ইনভয়েস',
                'nav.estimate': 'আনুমানিক',
                'nav.returned': 'ফেরত ইনভয়েস',
                'nav.customers': 'গ্রাহক',
                'nav.custstatement': 'গ্রাহক বিবরণী',
                'nav.quotation': 'কোটােশন',
                'nav.deliverychallan': 'ডেলিভারি চালান',
                'nav.purchase': 'ক্রয়',
                'nav.purchase_label': 'ক্রয়',
                'nav.purchitems': 'ক্রয় আইটেম',
                'nav.purchreturns': 'ক্রয় ফেরত',
                'nav.bills': 'বিল',
                'nav.vendors': 'বিক্রেতা',
                'nav.delivvendors': 'ডেলিভারি বিক্রেতা',
                'nav.product': 'পণ্য ও সেবা',
                'nav.product_label': 'পণ্য ও সেবা',
                'nav.products': 'পণ্য',
                'nav.categories': 'ক্যাটাগরি',
                'nav.allproducts': 'সব পণ্য',
                'nav.damaged': 'ক্ষতিগ্রস্ত আইটেম',
                'nav.accounting': 'হিসাবরক্ষণ',
                'nav.accounting_label': 'হিসাবরক্ষণ',
                'nav.transactions': 'লেনদেন',
                'nav.chartofaccount': 'অ্যাকাউন্ট চার্ট',
                'nav.paymentmethods': 'পেমেন্ট পদ্ধতি',
                'nav.taxtax': 'ট্যাক্স তালিকা',
                'nav.inventory': 'ইনভেন্টরি',
                'nav.inventory_label': 'ইনভেন্টরি',
                'nav.dispatch': 'প্রেরণ',
                'nav.delivered': 'প্রদানকৃত',
                'nav.pending': 'বিচারাধীন',
                'nav.stockreport': 'স্টক রিপোর্ট',
                'nav.branch': 'শাখা',
                'nav.reports': 'রিপোর্ট',
                'nav.reports_label': 'রিপোর্ট',
                'nav.acctransact': 'অ্যাকাউন্ট লেনদেন',
                'nav.rptstock': 'স্টক রিপোর্ট',
                'nav.ledger': 'লেজার',
                'nav.rptcustledger': 'গ্রাহক লেজার',
                'nav.rptvendorledger': 'বিক্রেতা লেজার',
                'nav.rptsales': 'বিক্রয়',
                'nav.rptpurchase': 'ক্রয়',
                'nav.expense': 'দৈনিক খরচ',
                'nav.profitloss': 'লাভ ও ক্ষতি',
                'nav.balancesheet': 'ব্যালেন্স শীট',
                'nav.admin': 'প্রশাসন',
                'nav.admin_label': 'প্রশাসন',
                'nav.marketing': 'মার্কেটিং',
                'nav.companysettings': 'কোম্পানি সেটিংস',
                'nav.staffsettings': 'স্টাফ সেটিংস',
                'nav.invoicecust': 'ইনভয়েস কাস্টমাইজেশন',
                'nav.invoicesettings': 'ইনভয়েস সেটিংস',
                'nav.purchsettings': 'ক্রয় সেটিংস',
                'nav.vattax': 'ভ্যাট ও ট্যাক্স সেটিংস',
                'nav.productunit': 'পণ্য ইউনিট',
                'nav.paymentmethod': 'পেমেন্ট পদ্ধতি',
                'nav.users': 'ব্যবহারকারী ও অনুমতি',
                'nav.passwordchange': 'পাসওয়ার্ড পরিবর্তন',
                'nav.collapse': 'সংকুচিত',
                'theme.light': 'লাইট',
                'theme.dark': 'ডার্ক',
                'lang.en': 'EN',
                'lang.bn': 'বাংলা',
                'topbar.alerts': 'সতর্কতা',
                'topbar.new_invoice': 'নতুন ইনভয়েস',
                'dashboard.this_month': 'এই মাস',
                'dashboard.last_month': 'গত মাস',
                'dashboard.this_year': 'এই বছর',
                'dashboard.custom_range': 'কাস্টম রেঞ্জ',
                'dashboard.total_sales': 'মোট বিক্রয়',
                'dashboard.vs_last_month': 'গত মাসের তুলনায়',
                'dashboard.total_received': 'মোট প্রাপ্ত',
                'dashboard.outstanding': 'বকেয়া',
                'dashboard.of_total': 'মোটের মধ্যে',
                'dashboard.purchases': 'ক্রয়',
                'dashboard.net_profit': 'নিট মুনাফা',
                'dashboard.active_customers': 'সক্রিয় গ্রাহক',
                'dashboard.stock_items': 'স্টক আইটেম',
                'dashboard.low_stock': 'কম স্টক',
                'dashboard.pending_orders': 'বিচারাধীন অর্ডার',
                'dashboard.to_be_dispatched': 'আজ প্রেরণ করা হবে',
                'dashboard.sales_vs_purchase': 'বিক্রয় বনাম ক্রয় (মাসিক)',
                'dashboard.category_revenue': 'পণ্য ক্যাটাগরি আয়',
                'dashboard.recent_invoices': 'সাম্প্রতিক ইনভয়েস',
                'dashboard.view_all': 'সব দেখুন',
                'dashboard.low_stock_alerts': 'কম স্টক সতর্কতা',
                'invoice.title': 'ইনভয়েস',
                'invoice.new': 'নতুন ইনভয়েস',
                'invoice.total': 'মোট ইনভয়েস',
                'invoice.filter': 'ফিল্টার',
                'invoice.export': 'এক্সপোর্ট',
                'invoice.number': 'ইনভয়েস #',
                'invoice.date': 'তারিখ',
                'invoice.customer': 'গ্রাহক',
                'invoice.items': 'আইটেম',
                'invoice.amount': 'পরিমাণ',
                'invoice.paid': 'পরিশোধিত',
                'invoice.due': 'বকেয়া',
                'invoice.status': 'অবস্থা',
                'invoice.action': 'অ্যাকশন',
                'invoice.create_new': 'নতুন ইনভয়েস তৈরি',
                'invoice.edit': 'ইনভয়েস সম্পাদনা',
                'invoice.no_customer': '— গ্রাহক নির্বাচন করুন —',
                'invoice.walk_in': 'ওয়াক-ইন গ্রাহক',
                'invoice.new_customer': '+ নতুন গ্রাহক',
                'invoice.due_date': 'নির্ধারিত তারিখ',
                'invoice.payment_method': 'পেমেন্ট পদ্ধতি',
                'invoice.line_items': 'লাইন আইটেম',
                'invoice.description': 'বিবরণ',
                'invoice.size': 'আকার (ফুট)',
                'invoice.qty': 'পরিমাণ',
                'invoice.total_sft': 'মোট এস.ফুট',
                'invoice.price': 'মূল্য (৳)',
                'invoice.amount': 'পরিমাণ (৳)',
                'invoice.subtotal': 'উপ-মোট',
                'invoice.total': 'মোট',
                'invoice.add_line': 'লাইন আইটেম যোগ করুন',
                'invoice.discount': 'ডিসকাউন্ট (৳)',
                'invoice.receive_amount': 'প্রাপ্ত পরিমাণ (৳)',
                'invoice.note': 'নোট',
                'invoice.cancel': 'বাতিল',
                'invoice.save_draft': 'খসড়া সংরক্ষণ',
                'invoice.print': 'প্রিন্ট',
                'invoice.whatsapp': 'হোয়াটসঅ্যাপ',
                'invoice.create': 'ইনভয়েস তৈরি',
                'invoice.update': 'ইনভয়েস আপডেট',
                'invoice.edit_btn': 'সম্পাদনা',
                'invoice.share': 'শেয়ার',
                'status.paid': 'পরিশোধিত',
                'status.partial': 'আংশিক',
                'status.due': 'বকেয়া',
                'status.draft': 'খসড়া',
                'status.overdue': 'অতিবিদ্ধ',
                'status.critical': 'জরুরি',
                'status.low': 'কম',
                'status.active': 'সক্রিয়',
                'status.low_stock': 'কম স্টক',
                'status.good': 'ভালো',
                'verify.title': 'গ্রাহক যাচাই',
                'verify.subtitle': 'কিউআর কোড স্ক্যান বা ইনভয়েস নম্বরের মাধ্যমে ইনভয়েসের সত্যতা যাচাই করুন',
                'verify.qr': 'কিউআর কোড',
                'verify.invoice_no': 'ইনভয়েস নম্বর',
                'verify.position_qr': 'কিউআর কোডটি ফ্রেমের মধ্যে রাখুন',
                'verify.open_camera': 'ক্যামেরা খুলুন',
                'verify.or_generate': '— অথবা একটি নমুনা কিউআর তৈরি করুন —',
                'verify.enter_invoice': 'ইনভয়েস নম্বর দিন',
                'verify.verify': 'যাচাই',
                'verify.verified': 'ইনভয়েস যাচাই ✓',
                'verify.authentic': 'প্রিন্টফ্লো ইআরপি থেকে প্রামাণ্য ডকুমেন্ট',
                'statement.title': 'গ্রাহক বিবরণী',
                'statement.all_customers': 'সব গ্রাহক',
                'statement.all': 'সব বিবরণী',
                'statement.due': 'বকেয়া বিবরণী',
                'statement.paid': 'পরিশোধিত বিবরণী',
                'statement.export': 'এক্সপোর্ট',
                'statement.total_invoices': 'মোট ইনভয়েস',
                'statement.total_amount': 'মোট পরিমাণ',
                'statement.total_paid': 'মোট পরিশোধিত',
                'statement.total_due': 'মোট বকেয়া',
                'statement.details': 'বিবরণী বিশদ',
                'statement.date': 'তারিখ',
                'statement.invoice': 'ইনভয়েস #',
                'statement.customer': 'গ্রাহক',
                'statement.description': 'বিবরণ',
                'statement.amount': 'পরিমাণ',
                'statement.paid': 'পরিশোধিত',
                'statement.due': 'বকেয়া',
                'statement.status': 'অবস্থা',
                'customers.title': 'গ্রাহক',
                'customers.add': 'গ্রাহক যোগ করুন',
                'customers.add_new': 'নতুন গ্রাহক যোগ করুন',
                'customers.total': 'মোট গ্রাহক',
                'customers.active': 'সক্রিয়',
                'customers.credit': 'ক্রেডিট ব্যালেন্স',
                'customers.avg_order': 'গড় অর্ডার মান',
                'customers.name': 'গ্রাহকের নাম',
                'customers.phone': 'ফোন',
                'customers.email': 'ইমেইল',
                'customers.balance': 'ব্যালেন্স',
                'customers.orders': 'মোট অর্ডার',
                'customers.status': 'অবস্থা',
                'customers.action': 'অ্যাকশন',
                'customers.save': 'গ্রাহক সংরক্ষণ',
                'customers.address': 'ঠিকানা',
                'products.title': 'পণ্য ও সেবা',
                'products.add': 'পণ্য যোগ করুন',
                'products.total': 'মোট পণ্য',
                'products.in_stock': 'স্টকে আছে',
                'products.out_of_stock': 'স্টক শেষ / কম',
                'products.all_categories': 'সব ক্যাটাগরি',
                'products.name': 'পণ্যের নাম',
                'products.category': 'ক্যাটাগরি',
                'products.unit': 'ইউনিট',
                'products.buy_price': 'ক্রয় মূল্য',
                'products.sell_price': 'বিক্রয় মূল্য',
                'products.stock': 'স্টক',
                'products.status': 'অবস্থা',
                'products.action': 'অ্যাকশন',
                'products.save': 'পণ্য সংরক্ষণ',
                'stock.title': 'স্টক রিপোর্ট',
                'stock.export': 'এক্সপোর্ট',
                'stock.total_items': 'মোট আইটেম',
                'stock.value': 'স্টক মান',
                'stock.low': 'কম স্টক',
                'stock.damaged': 'ক্ষতিগ্রস্ত',
                'stock.item': 'আইটেম',
                'stock.category': 'ক্যাটাগরি',
                'stock.unit': 'ইউনিট',
                'stock.opening': 'শুরু',
                'stock.in': 'আগত',
                'stock.out': 'গত',
                'stock.damaged': 'ক্ষতিগ্রস্ত',
                'stock.closing': 'শেষ',
                'stock.status': 'অবস্থা',
                'pl.title': 'লাভ ও ক্ষতি',
                'pl.generate': 'উৎপন্ন',
                'pl.revenue': 'আয়',
                'pl.sales_revenue': 'বিক্রয় আয়',
                'pl.other_income': 'অন্যান্য আয়',
                'pl.total_revenue': 'মোট আয়',
                'pl.expenses': 'খরচ',
                'pl.cog': 'পণ্যের মূল্য',
                'pl.salary': 'স্টাফ বেতন',
                'pl.rent': 'ভাড়া ও বিল',
                'pl.other': 'অন্যান্য খরচ',
                'pl.total_expenses': 'মোট খরচ',
                'pl.net_profit_label': 'নিট মুনাফা — জুন ২০২৬',
                'pl.profit_margin': 'মুনাফার হার:',
                'transactions.title': 'লেনদেন',
                'transactions.new': 'নতুন লেনদেন',
                'transactions.date': 'তারিখ',
                'transactions.ref': 'রেফ',
                'transactions.account': 'অ্যাকাউন্ট',
                'transactions.description': 'বিবরণ',
                'transactions.debit': 'ডেবিট',
                'transactions.credit': 'ক্রেডিট',
                'transactions.balance': 'ব্যালেন্স',
                'transactions.save': 'লেনদেন সংরক্ষণ',
                'bs.title': 'ব্যালেন্স শীট',
                'bs.generate': 'উৎপন্ন',
                'bs.assets': 'সম্পত্তি',
                'bs.current_assets': 'বর্তমান সম্পত্তি',
                'bs.cash': 'নগদ ও সমতুল্য',
                'bs.receivables': 'প্রাপ্য অ্যাকাউন্ট',
                'bs.inventory': 'ইনভেন্টরি',
                'bs.prepayments': 'বিক্রেতা অগ্রিম',
                'bs.total_current': 'মোট বর্তমান সম্পত্তি',
                'bs.non_current': 'অ-বর্তমান সম্পত্তি',
                'bs.ppe': 'জমি, যন্ত্রপাতি ও সরঞ্জাম',
                'bs.total_non_current': 'মোট অ-বর্তমান সম্পত্তি',
                'bs.total_assets': 'মোট সম্পত্তি',
                'bs.liabilities': 'দায় ও ইক্যুইটি',
                'bs.current_liabilities': 'বর্তমান দায়',
                'bs.payable': 'প্রদেয় অ্যাকাউন্ট',
                'bs.customer_prepay': 'গ্রাহক অগ্রিম',
                'bs.credit_card': 'ক্রেডিট কার্ড',
                'bs.total_current_liabilities': 'মোট বর্তমান দায়',
                'bs.equity': 'শেয়ারহোল্ডারদের ইক্যুইটি',
                'bs.capital': 'মূলধন ব্যালেন্স',
                'bs.retained': 'ধারিত আয়',
                'bs.total_equity': 'মোট ইক্যুইটি',
                'bs.total_le': 'মোট দায় + ইক্যুইটি',
                'users.title': 'ব্যবহারকারী ও অনুমতি',
                'users.add': 'ব্যবহারকারী যোগ করুন',
                'users.system_users': 'সিস্টেম ব্যবহারকারী',
                'users.name': 'নাম',
                'users.role': 'ভূমিকা',
                'users.last_login': 'শেষ লগইন',
                'users.status': 'অবস্থা',
                'users.permissions': 'ভূমিকা অনুমতি',
                'users.sales_module': 'বিক্রয় মডিউল',
                'users.purchase_module': 'ক্রয় মডিউল',
                'users.accounting': 'হিসাবরক্ষণ',
                'users.inventory': 'ইনভেন্টরি',
                'users.reports': 'রিপোর্ট',
                'users.admin': 'প্রশাসন',
                'roles.super_admin': 'সুপার অ্যাডমিন',
                'roles.manager': 'ম্যানেজার',
                'roles.accountant': 'অ্যাকাউন্ট্যান্ট',
                'roles.sales': 'বিক্রয়',
                'settings.company': 'কোম্পানি সেটিংস',
                'settings.save': 'সংরক্ষণ',
                'settings.business_info': 'ব্যবসায়িক তথ্য',
                'settings.company_name': 'কোম্পানির নাম',
                'settings.business_type': 'ব্যবসার ধরন',
                'settings.phone': 'ফোন',
                'settings.email': 'ইমেইল',
                'settings.address': 'ঠিকানা',
                'settings.financial': 'আর্থিক সেটিংস',
                'settings.currency': 'মুদ্রা',
                'settings.fiscal_year': 'অর্থবছর শুরু',
                'settings.invoice_prefix': 'ইনভয়েস উপসর্গ',
                'settings.invoice_start': 'ইনভয়েস শুরু নম্বর',
                'marketing.title': 'মার্কেটিং',
                'marketing.sms': 'এসএমএস ক্যাম্পেইন',
                'marketing.sms_desc': 'গ্রাহকদের বাল্ক এসএমএস পাঠান',
                'marketing.email': 'ইমেইল ক্যাম্পেইন',
                'marketing.email_desc': 'বাল্ক ইমেইল মার্কেটিং',
                'marketing.whatsapp': 'হোয়াটসঅ্যাপ ক্যাম্পেইন',
                'marketing.whatsapp_desc': 'হোয়াটসঅ্যাপ বার্তা পাঠান',
                'marketing.edit': 'সম্পাদনা',
                'marketing.share': 'শেয়ার',
                'generic.add': 'নতুন যোগ করুন',
                'generic.edit': 'সম্পাদনা',
                'generic.share': 'শেয়ার',
                'generic.ready': 'এই অংশটি প্রস্তুত',
                'generic.data': 'এন্ট্রি তৈরি হলে ডেটা এখানে প্রদর্শিত হবে।',
                'invoice.edit': 'ইনভয়েস সম্পাদনা',
                'quotation.title': 'কোটােশন',
                'quotation.new': 'নতুন কোটােশন',
                'quotation.number': 'কোটােশন #',
                'quotation.date': 'তারিখ',
                'quotation.customer': 'গ্রাহক',
                'quotation.amount': 'পরিমাণ',
                'quotation.status': 'অবস্থা',
                'quotation.action': 'অ্যাকশন',
                'quotation.items': 'আইটেম',
                'quotation.valid_till': 'বৈধ পর্যন্ত',
                'quotation.note': 'নোট',
                'quotation.save': 'কোটােশন সংরক্ষণ',
                'challan.title': 'ডেলিভারি চালান',
                'challan.new': 'নতুন চালান',
                'challan.number': 'চালান #',
                'challan.date': 'তারিখ',
                'challan.customer': 'গ্রাহক',
                'challan.items': 'আইটেম',
                'challan.status': 'অবস্থা',
                'challan.action': 'অ্যাকশন',
                'challan.delivery_address': 'ডেলিভারি ঠিকানা',
                'challan.delivery_by': 'ডেলিভারি দ্বারা',
                'challan.note': 'নোট',
                'challan.save': 'চালান সংরক্ষণ',
                'paymentmethods.title': 'পেমেন্ট পদ্ধতি',
                'paymentmethods.add': 'পদ্ধতি যোগ করুন',
                'paymentmethods.name': 'পদ্ধতির নাম',
                'paymentmethods.type': 'ধরন',
                'paymentmethods.details': 'বিস্তারিত',
                'paymentmethods.status': 'অবস্থা',
                'paymentmethods.action': 'অ্যাকশন',
                'paymentmethods.active': 'সক্রিয়',
                'paymentmethods.save': 'সংরক্ষণ',
                'taxtax.title': 'ট্যাক্স তালিকা',
                'taxtax.add': 'ট্যাক্স যোগ করুন',
                'taxtax.name': 'ট্যাক্সের নাম',
                'taxtax.rate': 'হার (%)',
                'taxtax.type': 'ধরন',
                'taxtax.status': 'অবস্থা',
                'taxtax.action': 'অ্যাকশন',
                'taxtax.active': 'সক্রিয়',
                'taxtax.save': 'সংরক্ষণ',
                'invoicesettings.title': 'ইনভয়েস সেটিংস',
                'invoicesettings.save': 'সেটিংস সংরক্ষণ',
                'invoicesettings.general': 'সাধারণ সেটিংস',
                'invoicesettings.prefix': 'ইনভয়েস উপসর্গ',
                'invoicesettings.start_no': 'শুরু নম্বর',
                'invoicesettings.due_days': 'ডিফল্ট নির্ধারিত দিন',
                'invoicesettings.currency': 'মুদ্রা প্রতীক',
                'invoicesettings.customize': 'কাস্টমাইজেশন',
                'invoicesettings.theme_color': 'থিম রঙ',
                'invoicesettings.logo': 'লোগো URL',
                'invoicesettings.footer_text': 'ফুটার টেক্সট',
                'invoicesettings.show_tax': 'ইনভয়েসে ট্যাক্স দেখান',
                'passwordchange.title': 'পাসওয়ার্ড পরিবর্তন',
                'passwordchange.current': 'বর্তমান পাসওয়ার্ড',
                'passwordchange.new': 'নতুন পাসওয়ার্ড',
                'passwordchange.confirm': 'নতুন পাসওয়ার্ড নিশ্চিত করুন',
                'passwordchange.update': 'পাসওয়ার্ড আপডেট করুন',
            }
        };

        // ─── HELPER FUNCTIONS ──────────────────────────────────────────
        function getLang() { return currentLang; }

        function t(key) {
            return translations[currentLang] && translations[currentLang][key] ? translations[currentLang][key] : key;
        }

        function formatDate(d) {
            if (!d) return '';
            const dt = new Date(d);
            return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        }

        function todayStr() {
            return new Date().toISOString().split('T')[0];
        }

        // ─── THEME ──────────────────────────────────────────────────────
        function toggleTheme() {
            const html = document.documentElement;
            const icon = document.getElementById('themeIcon');
            const label = document.getElementById('themeLabel');
            if (currentTheme === 'dark') {
                html.setAttribute('data-theme', 'light');
                currentTheme = 'light';
                icon.className = 'ti ti-moon';
                label.textContent = currentLang === 'en' ? 'Dark' : 'ডার্ক';
                localStorage.setItem('printflow-theme', 'light');
            } else {
                html.setAttribute('data-theme', 'dark');
                currentTheme = 'dark';
                icon.className = 'ti ti-sun';
                label.textContent = currentLang === 'en' ? 'Light' : 'লাইট';
                localStorage.setItem('printflow-theme', 'dark');
            }
            updateChartsTheme();
        }

        // ─── LANGUAGE ──────────────────────────────────────────────────
        function toggleLanguage() {
            const html = document.documentElement;
            const label = document.getElementById('langLabel');
            if (currentLang === 'en') {
                currentLang = 'bn';
                html.setAttribute('data-lang', 'bn');
                label.textContent = 'বাংলা';
                localStorage.setItem('printflow-lang', 'bn');
            } else {
                currentLang = 'en';
                html.setAttribute('data-lang', 'en');
                label.textContent = 'EN';
                localStorage.setItem('printflow-lang', 'en');
            }
            const themeLabel = document.getElementById('themeLabel');
            if (themeLabel) {
                themeLabel.textContent = currentTheme === 'dark' ?
                    (currentLang === 'en' ? 'Dark' : 'ডার্ক') :
                    (currentLang === 'en' ? 'Light' : 'লাইট');
            }
            applyTranslations();
            renderAll();
        }

        function applyTranslations() {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[currentLang] && translations[currentLang][key]) {
                    el.textContent = translations[currentLang][key];
                }
            });
            const modalTitle = document.getElementById('modal-invoice-title');
            if (modalTitle) {
                const isEdit = editingInvoiceId !== null;
                modalTitle.textContent = isEdit ?
                    (currentLang === 'en' ? 'Edit Invoice' : 'ইনভয়েস সম্পাদনা') :
                    (currentLang === 'en' ? 'Create New Invoice' : 'নতুন ইনভয়েস তৈরি');
            }
            const actionLabel = document.getElementById('action-label');
            if (actionLabel) {
                actionLabel.textContent = currentLang === 'en' ? 'New Invoice' : 'নতুন ইনভয়েস';
            }
        }

        function renderAll() {
            renderInvoices();
            renderQuotations();
            renderChallans();
            renderCustomers();
            renderStatement();
            renderCategories();
            renderProducts();
            renderStock();
            renderTransactions();
            renderPaymentMethods();
            renderTaxes();
            updateDashboard();
        }

        // ─── NAVIGATION ──────────────────────────────────────────────────
        function toggleNav(key) {
            const sub = document.getElementById('sub-' + key);
            const arr = document.getElementById('arrow-' + key);
            if (!sub) return;
            if (openSections[key]) {
                sub.style.maxHeight = '0';
                if (arr) arr.classList.remove('open');
                openSections[key] = false;
            } else {
                sub.style.maxHeight = sub.scrollHeight + 'px';
                if (arr) arr.classList.add('open');
                openSections[key] = true;
            }
        }

        const pageMap = {
            dashboard: 'page-dashboard',
            invoice: 'page-invoice',
            estimate: 'page-generic',
            returned: 'page-generic',
            customers: 'page-customers',
            custstatement: 'page-custstatement',
            quotation: 'page-quotation',
            deliverychallan: 'page-deliverychallan',
            purchitems: 'page-generic',
            purchreturns: 'page-generic',
            bills: 'page-generic',
            vendors: 'page-generic',
            delivvendors: 'page-generic',
            products: 'page-products',
            categories: 'page-categories',
            allproducts: 'page-products',
            damaged: 'page-generic',
            transactions: 'page-transactions',
            chartofaccount: 'page-generic',
            paymentmethods: 'page-paymentmethods',
            taxtax: 'page-taxtax',
            dispatch: 'page-generic',
            delivered: 'page-generic',
            pending: 'page-generic',
            stockreport: 'page-stockreport',
            branch: 'page-generic',
            acctransact: 'page-generic',
            rptstock: 'page-stockreport',
            ledger: 'page-generic',
            rptcustledger: 'page-generic',
            rptvendorledger: 'page-generic',
            rptsales: 'page-generic',
            rptpurchase: 'page-generic',
            expense: 'page-generic',
            profitloss: 'page-generic',
            balancesheet: 'page-generic',
            marketing: 'page-generic',
            companysettings: 'page-generic',
            staffsettings: 'page-generic',
            invoicecust: 'page-generic',
            invoicesettings: 'page-invoicesettings',
            purchsettings: 'page-generic',
            vattax: 'page-generic',
            productunit: 'page-generic',
            paymentmethod: 'page-generic',
            users: 'page-generic',
            passwordchange: 'page-passwordchange',
            verify: 'page-verify',
        };

        function navigate(key, section, label) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const targetId = pageMap[key] || 'page-generic';
            const target = document.getElementById(targetId);
            if (target) {
                target.classList.add('active');
                if (targetId === 'page-generic') {
                    document.getElementById('generic-title').textContent = label || 'Page';
                }
                if (targetId === 'page-custstatement') renderStatement();
                if (targetId === 'page-invoice') renderInvoices();
                if (targetId === 'page-quotation') renderQuotations();
                if (targetId === 'page-deliverychallan') renderChallans();
                if (targetId === 'page-customers') renderCustomers();
                if (targetId === 'page-products') renderProducts();
                if (targetId === 'page-categories') renderCategories();
                if (targetId === 'page-stockreport') renderStock();
                if (targetId === 'page-transactions') renderTransactions();
                if (targetId === 'page-paymentmethods') renderPaymentMethods();
                if (targetId === 'page-taxtax') renderTaxes();
                if (targetId === 'page-dashboard') updateDashboard();
            }
            const pageTitle = document.getElementById('page-title');
            if (pageTitle) {
                const labelKey = key === 'dashboard' ? 'nav.dashboard' :
                    key === 'invoice' ? 'invoice.title' :
                    key === 'customers' ? 'customers.title' :
                    key === 'products' ? 'products.title' :
                    key === 'stockreport' ? 'stock.title' :
                    key === 'transactions' ? 'transactions.title' :
                    key === 'verify' ? 'verify.title' :
                    key === 'custstatement' ? 'statement.title' :
                    key === 'quotation' ? 'quotation.title' :
                    key === 'deliverychallan' ? 'challan.title' :
                    key === 'paymentmethods' ? 'paymentmethods.title' :
                    key === 'taxtax' ? 'taxtax.title' :
                    key === 'categories' ? 'categories.title' :
                    key === 'invoicesettings' ? 'invoicesettings.title' :
                    key === 'passwordchange' ? 'passwordchange.title' :
                    null;
                if (labelKey && translations[currentLang] && translations[currentLang][labelKey]) {
                    pageTitle.textContent = translations[currentLang][labelKey];
                } else {
                    pageTitle.textContent = label || 'Dashboard';
                }
            }
            document.getElementById('page-path').textContent = section ? section + ' › ' + label : 'PrintFlow ERP';
            const btn = document.getElementById('action-btn');
            const lbl = document.getElementById('action-label');
            const hideKeys = ['verify', 'custstatement', 'quotation', 'deliverychallan', 'paymentmethods', 'taxtax',
                'invoicesettings', 'passwordchange', 'marketing', 'companysettings', 'profitloss', 'balancesheet'
            ];
            if (hideKeys.includes(key)) {
                btn.style.display = 'none';
            } else {
                btn.style.display = '';
                const actionKey = key === 'invoice' ? 'invoice.new' :
                    key === 'customers' ? 'customers.add' :
                    key === 'products' ? 'products.add' :
                    key === 'transactions' ? 'transactions.new' :
                    null;
                if (actionKey && translations[currentLang] && translations[currentLang][actionKey]) {
                    lbl.textContent = translations[currentLang][actionKey];
                } else {
                    lbl.textContent = 'Add New';
                }
            }
            document.querySelectorAll('.nav-sub-item').forEach(i => i.classList.remove('active'));
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            document.getElementById('sidebar').classList.remove('mobile-open');
        }

        // ─── SIDEBAR ──────────────────────────────────────────────────
        function toggleSidebar() {
            const s = document.getElementById('sidebar');
            s.classList.toggle('collapsed');
            const icon = document.getElementById('toggle-icon');
            if (icon) {
                icon.className = s.classList.contains('collapsed') ? 'ti ti-chevron-right' : 'ti ti-chevron-left';
            }
        }

        function toggleMobileSidebar() {
            document.getElementById('sidebar').classList.toggle('mobile-open');
        }

        // ─── MODAL ──────────────────────────────────────────────────────
        function openModal(id) {
            document.getElementById(id).classList.add('open');
            if (id === 'createModal') {
                if (!editingInvoiceId) {
                    lineItems.length = 0;
                    lineItemCounter = 0;
                    renderLineItems();
                    addLineItem();
                    document.getElementById('inv-discount').value = 0;
                    document.getElementById('inv-receive').value = 0;
                    document.getElementById('inv-edit-id').value = '';
                    document.getElementById('modal-invoice-title').textContent =
                        currentLang === 'en' ? 'Create New Invoice' : 'নতুন ইনভয়েস তৈরি';
                    document.querySelector('#createModal .btn-primary').innerHTML =
                        '<i class="ti ti-send"></i> ' + (currentLang === 'en' ? 'Create Invoice' : 'ইনভয়েস তৈরি');
                }
                document.getElementById('inv-date').value = todayStr();
                const due = new Date();
                due.setDate(due.getDate() + 30);
                document.getElementById('inv-due').value = due.toISOString().split('T')[0];
                updateTotals();
                populateCustomerDropdown('inv-customer');
            }
            if (id === 'quotationModal') {
                document.getElementById('qt-date').value = todayStr();
                const valid = new Date();
                valid.setDate(valid.getDate() + 15);
                document.getElementById('qt-valid').value = valid.toISOString().split('T')[0];
                populateCustomerDropdown('qt-customer');
                document.getElementById('qt-edit-id').value = '';
            }
            if (id === 'challanModal') {
                document.getElementById('ch-date').value = todayStr();
                populateCustomerDropdown('ch-customer');
                document.getElementById('ch-edit-id').value = '';
            }
            if (id === 'transactionModal') {
                document.getElementById('txn-date').value = todayStr();
                document.getElementById('txn-edit-id').value = '';
                txnBalance();
            }
            if (id === 'productModal') {
                document.getElementById('prod-edit-id').value = '';
                populateCategoryDropdown('prod-category');
            }
            if (id === 'categoryModal') {
                document.getElementById('cat-edit-id').value = '';
                document.getElementById('cat-name').value = '';
                document.getElementById('cat-active').checked = true;
                document.getElementById('categoryModalTitle').textContent = currentLang === 'en' ? 'Add Category' :
                    'ক্যাটাগরি যোগ করুন';
                populateCategoryParentDropdown();
            }
            if (id === 'paymentMethodModal') {
                document.getElementById('pm-edit-id').value = '';
                document.getElementById('pm-active').checked = true;
            }
            if (id === 'taxModal') {
                document.getElementById('tx-edit-id').value = '';
                document.getElementById('tx-active').checked = true;
            }
        }

        function closeModal(id) {
            document.getElementById(id).classList.remove('open');
        }

        document.querySelectorAll('.modal-overlay').forEach(o => {
            o.addEventListener('click', function(e) {
                if (e.target === this) this.classList.remove('open');
            });
        });

        // ─── CUSTOMER DROPDOWN ────────────────────────────────────────
        function populateCustomerDropdown(selectId) {
            const sel = document.getElementById(selectId);
            if (!sel) return;
            const current = sel.value;
            sel.innerHTML = '<option value="">' + (currentLang === 'en' ? '— Select —' : '— নির্বাচন —') + '</option>';
            db.ref('customers').once('value', snap => {
                const data = snap.val();
                if (data) {
                    Object.keys(data).forEach(key => {
                        const c = data[key];
                        const opt = document.createElement('option');
                        opt.value = c.name || key;
                        opt.textContent = c.name || key;
                        sel.appendChild(opt);
                    });
                }
                if (current) sel.value = current;
            });
        }

        // Loads real categories + sub-categories from Firebase ('categories' node)
        // into any <select>. Sub-categories are shown indented under their parent.
        function populateCategoryDropdown(selectId) {
            const sel = document.getElementById(selectId);
            if (!sel) return;
            const current = sel.value;
            db.ref('categories').orderByChild('name').once('value', snap => {
                const data = snap.val();
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const c = data[key];
                        c._id = key;
                        list.push(c);
                    });
                }
                const tops = list.filter(c => !c.parent).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
                const subsOf = pid => list.filter(c => c.parent === pid).sort((a, b) => (a.name || '')
                    .localeCompare(b.name || ''));

                let html = '';
                if (tops.length === 0) {
                    html = '<option value="">' + (currentLang === 'en' ? 'No categories — add one first' :
                        'কোন ক্যাটাগরি নেই — প্রথমে যোগ করুন') + '</option>';
                } else {
                    tops.forEach(t => {
                        html += `<option value="${t.name}">${t.name}</option>`;
                        subsOf(t._id).forEach(s => {
                            html += `<option value="${s.name}">— ${s.name}</option>`;
                        });
                    });
                }
                sel.innerHTML = html;
                if (current) sel.value = current;
            });
        }

        // ─── CATEGORY & SUB-CATEGORY (Firebase real database) ──────────
        function renderCategories() {
            db.ref('categories').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('category-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const c = data[key];
                        c._id = key;
                        list.push(c);
                    });
                }
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="4" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-category" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No categories yet. Add your first category.' : 'কোন ক্যাটাগরি নেই। প্রথম ক্যাটাগরি যোগ করুন।'}</td></tr>`;
                    return;
                }
                const byId = {};
                list.forEach(c => byId[c._id] = c);
                const tops = list.filter(c => !c.parent).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
                const subsOf = pid => list.filter(c => c.parent === pid).sort((a, b) => (a.name || '')
                    .localeCompare(b.name || ''));

                let html = '';
                const row = (c, isSub) => {
                    const cls = c.active !== false ? 'badge-green' : 'badge-red';
                    const statusLabel = c.active !== false ? (currentLang === 'en' ? 'Active' : 'সক্রিয়') :
                        (currentLang === 'en' ? 'Inactive' : 'নিষ্ক্রিয়');
                    const nameCell = isSub ? `<span style="padding-left:24px;color:var(--text3)">↳ ${c.name || ''}</span>` :
                        `<strong>${c.name || ''}</strong>`;
                    return `
                        <tr>
                            <td>${nameCell}</td>
                            <td>${isSub ? (byId[c.parent] ? byId[c.parent].name : '—') : (currentLang === 'en' ? 'Top Level' : 'টপ লেভেল')}</td>
                            <td><span class="badge ${cls}">${statusLabel}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editCategory('${c._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteCategory('${c._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>`;
                };
                tops.forEach(t => {
                    html += row(t, false);
                    subsOf(t._id).forEach(s => { html += row(s, true); });
                });
                tbody.innerHTML = html;
            });
        }

        function populateCategoryParentDropdown() {
            const sel = document.getElementById('cat-parent');
            if (!sel) return;
            const editId = document.getElementById('cat-edit-id').value;
            db.ref('categories').once('value', snap => {
                const data = snap.val();
                let html = '<option value="">' + (currentLang === 'en' ? '— None (Top Level Category) —' :
                    '— কোনটি না (টপ লেভেল ক্যাটাগরি) —') + '</option>';
                if (data) {
                    Object.keys(data)
                        .filter(key => !data[key].parent && key !== editId) // only top-level, exclude self
                        .sort((a, b) => (data[a].name || '').localeCompare(data[b].name || ''))
                        .forEach(key => {
                            html += `<option value="${key}">${data[key].name}</option>`;
                        });
                }
                sel.innerHTML = html;
            });
        }

        function saveCategory() {
            const name = document.getElementById('cat-name').value.trim();
            const parent = document.getElementById('cat-parent').value || null;
            const active = document.getElementById('cat-active').checked;
            const editId = document.getElementById('cat-edit-id').value;

            if (!name) {
                alert(currentLang === 'en' ? 'Please enter category name.' : 'দয়া করে ক্যাটাগরির নাম দিন।');
                return;
            }

            const data = {
                name: name,
                parent: parent,
                active: active,
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('categories');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('categoryModal');
                        renderCategories(); }
                });
            } else {
                data.created_at = firebase.database.ServerValue.TIMESTAMP;
                ref.push(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('categoryModal');
                        renderCategories(); }
                });
            }
        }

        function editCategory(id) {
            db.ref('categories/' + id).once('value', snap => {
                const c = snap.val();
                if (!c) return;
                document.getElementById('cat-edit-id').value = id;
                document.getElementById('cat-name').value = c.name || '';
                document.getElementById('cat-active').checked = c.active !== false;
                populateCategoryParentDropdown();
                setTimeout(() => { document.getElementById('cat-parent').value = c.parent || ''; }, 150);
                document.getElementById('categoryModalTitle').textContent = currentLang === 'en' ? 'Edit Category' :
                    'ক্যাটাগরি সম্পাদনা';
                openModal('categoryModal');
            });
        }

        function deleteCategory(id) {
            db.ref('categories').orderByChild('parent').equalTo(id).once('value', snap => {
                if (snap.exists()) {
                    alert(currentLang === 'en' ? 'Delete its sub-categories first.' :
                        'প্রথমে এর সাব-ক্যাটাগরি গুলো মুছুন।');
                    return;
                }
                if (!confirm(currentLang === 'en' ? 'Delete this category?' : 'এই ক্যাটাগরি মুছে ফেলবেন?')) return;
                db.ref('categories/' + id).remove(err => {
                    if (err) alert('Error: ' + err.message);
                    else renderCategories();
                });
            });
        }

        // ─── LINE ITEMS ──────────────────────────────────────────────────
        function addLineItem(desc, size, qty, price) {
            lineItemCounter++;
            lineItems.push({
                id: lineItemCounter,
                description: desc || '',
                size: size || '',
                qty: qty || 1,
                price: price || 0,
            });
            renderLineItems();
            updateTotals();
        }

        function removeLineItem(id) {
            const idx = lineItems.findIndex(item => item.id === id);
            if (idx > -1) {
                lineItems.splice(idx, 1);
                renderLineItems();
                updateTotals();
            }
        }

        function updateLineItem(id, field, value) {
            const item = lineItems.find(i => i.id === id);
            if (item) {
                if (field === 'description') item.description = value;
                else if (field === 'size') item.size = value;
                else if (field === 'qty') item.qty = parseFloat(value) || 0;
                else if (field === 'price') item.price = parseFloat(value) || 0;
                renderLineItems();
                updateTotals();
            }
        }

        function calcTotalSft(item) {
            const sizeStr = item.size || '';
            if (sizeStr.includes('x')) {
                const parts = sizeStr.split('x').map(s => parseFloat(s.trim()));
                if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
                    return parts[0] * parts[1] * item.qty;
                }
            }
            return item.qty || 0;
        }

        function renderLineItems() {
            const tbody = document.getElementById('line-items-body');
            if (!tbody) return;
            if (lineItems.length === 0) {
                tbody.innerHTML =
                    `<tr><td colspan="8" style="text-align:center;color:var(--text4);padding:20px 0;font-size:13px;"><i class="ti ti-plus" style="display:block;font-size:28px;margin-bottom:6px;color:var(--text4)"></i>${currentLang === 'en' ? 'Click "Add Line Item" to start' : 'শুরু করতে "লাইন আইটেম যোগ করুন" ক্লিক করুন'}</td></tr>`;
                return;
            }
            let html = '';
            let sl = 0;
            lineItems.forEach(item => {
                sl++;
                const totalSft = calcTotalSft(item);
                const amount = totalSft * item.price;
                html += `
                    <tr data-id="${item.id}">
                        <td class="sl-col">${sl}</td>
                        <td class="desc-col"><input type="text" value="${item.description}" placeholder="${currentLang === 'en' ? 'Description' : 'বিবরণ'}" onchange="updateLineItem(${item.id},'description',this.value)" /></td>
                        <td class="size-col"><input type="text" value="${item.size}" placeholder="e.g. 6x3" onchange="updateLineItem(${item.id},'size',this.value)" /></td>
                        <td class="qty-col"><input type="number" value="${item.qty}" min="0" step="1" onchange="updateLineItem(${item.id},'qty',this.value)" /></td>
                        <td class="total-col"><span style="color:var(--text);font-weight:500">${totalSft.toFixed(2)}</span></td>
                        <td class="price-col"><input type="number" value="${item.price}" min="0" step="0.5" onchange="updateLineItem(${item.id},'price',this.value)" /></td>
                        <td class="amount-col">৳${amount.toFixed(2)}</td>
                        <td class="action-col"><button onclick="removeLineItem(${item.id})" title="${currentLang === 'en' ? 'Remove' : 'সরান'}"><i class="ti ti-x"></i></button></td>
                    </tr>
                `;
            });
            tbody.innerHTML = html;
        }

        function updateTotals() {
            let subtotal = 0;
            lineItems.forEach(item => {
                const totalSft = calcTotalSft(item);
                subtotal += totalSft * item.price;
            });
            const discount = parseFloat(document.getElementById('inv-discount').value) || 0;
            const receive = parseFloat(document.getElementById('inv-receive').value) || 0;
            const total = Math.max(0, subtotal - discount);
            document.getElementById('inv-subtotal').textContent = '৳' + subtotal.toFixed(2);
            document.getElementById('inv-total').textContent = '৳' + total.toFixed(2);
        }

        // ─── TRANSACTION BALANCE ──────────────────────────────────────
        function txnBalance() {
            const debit = parseFloat(document.getElementById('txn-debit').value) || 0;
            const credit = parseFloat(document.getElementById('txn-credit').value) || 0;
            document.getElementById('txn-balance').value = '৳' + (debit - credit).toFixed(2);
        }

        // ─── FIREBASE CRUD HELPERS ──────────────────────────────────────
        function generateId() {
            return db.ref().push().key;
        }

        function getRef(path) {
            return db.ref(path);
        }

        // ─── INVOICES ──────────────────────────────────────────────────
        function renderInvoices() {
            const search = document.getElementById('inv-search')?.value?.toLowerCase() || '';
            db.ref('invoices').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('invoice-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const inv = data[key];
                        inv._id = key;
                        list.push(inv);
                    });
                }
                if (search) {
                    list = list.filter(inv =>
                        (inv.id || '').toLowerCase().includes(search) ||
                        (inv.customer || '').toLowerCase().includes(search)
                    );
                }
                list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="9" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-file" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No invoices found.' : 'কোন ইনভয়েস পাওয়া যায়নি।'}</td></tr>`;
                    return;
                }
                let html = '';
                let total = 0,
                    paid = 0,
                    partial = 0,
                    overdue = 0;
                list.forEach(inv => {
                    const cls = inv.status === 'Paid' ? 'badge-green' :
                        inv.status === 'Overdue' ? 'badge-red' :
                        inv.status === 'Partial' ? 'badge-amber' : 'badge-blue';
                    const statusLabel = currentLang === 'en' ? inv.status :
                        inv.status === 'Paid' ? 'পরিশোধিত' :
                        inv.status === 'Overdue' ? 'অতিবিদ্ধ' :
                        inv.status === 'Partial' ? 'আংশিক' : 'খসড়া';
                    total++;
                    if (inv.status === 'Paid') paid++;
                    else if (inv.status === 'Partial') partial++;
                    else if (inv.status === 'Overdue') overdue++;
                    html += `
                        <tr>
                            <td><strong>${inv.id || 'N/A'}</strong></td>
                            <td>${inv.date || ''}</td>
                            <td>${inv.customer || ''}</td>
                            <td>${inv.items || 0}</td>
                            <td>৳${(inv.amount || 0).toLocaleString()}</td>
                            <td style="color:var(--green)">৳${(inv.paid || 0).toLocaleString()}</td>
                            <td style="color:${(inv.due || 0) > 0 ? 'var(--red)' : 'var(--text3)'}">৳${(inv.due || 0).toLocaleString()}</td>
                            <td><span class="badge ${cls}">${statusLabel}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editInvoice('${inv._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="shareInvoice('${inv._id}')"><i class="ti ti-share"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteInvoice('${inv._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
                document.getElementById('inv-total-count').textContent = total;
                document.getElementById('inv-paid-count').textContent = paid;
                document.getElementById('inv-partial-count').textContent = partial;
                document.getElementById('inv-overdue-count').textContent = overdue;
                updateDashboard();
            });
        }

        function saveInvoice(mode) {
            const customer = document.getElementById('inv-customer').value || 'Walk-in Customer';
            const date = document.getElementById('inv-date').value;
            const due = document.getElementById('inv-due').value;
            const payment = document.getElementById('inv-payment').value;
            const note = document.getElementById('inv-note').value;
            const discount = parseFloat(document.getElementById('inv-discount').value) || 0;
            const receive = parseFloat(document.getElementById('inv-receive').value) || 0;
            const editId = document.getElementById('inv-edit-id').value;

            if (lineItems.length === 0) {
                alert(currentLang === 'en' ? 'Please add at least one line item.' : 'দয়া করে কমপক্ষে একটি লাইন আইটেম যোগ করুন।');
                return;
            }

            let subtotal = 0;
            lineItems.forEach(item => {
                subtotal += calcTotalSft(item) * item.price;
            });
            const total = Math.max(0, subtotal - discount);

            const invoiceData = {
                customer: customer,
                date: date || todayStr(),
                due_date: due,
                payment_method: payment,
                note: note,
                items_count: lineItems.length,
                subtotal: subtotal,
                discount: discount,
                receive: receive,
                total: total,
                paid: receive,
                due: Math.max(0, total - receive),
                status: mode === 'draft' ? 'Draft' : (receive >= total ? 'Paid' : receive > 0 ? 'Partial' :
                    'Pending'),
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('invoices');
            if (editId) {
                ref.child(editId).update(invoiceData, err => {
                    if (err) alert('Error: ' + err.message);
                    else {
                        alert(currentLang === 'en' ? `✅ Invoice updated!` : `✅ ইনভয়েস আপডেট হয়েছে!`);
                        editingInvoiceId = null;
                        document.getElementById('inv-edit-id').value = '';
                        closeModal('createModal');
                        renderInvoices();
                    }
                });
            } else {
                // Generate invoice number
                ref.once('value', snap => {
                    const count = snap.numChildren() + 1;
                    const prefix = document.getElementById('inv-prefix')?.value || 'INV-';
                    const start = parseInt(document.getElementById('inv-start')?.value) || 2401;
                    const id = prefix + String(start + count - 1).padStart(4, '0');
                    invoiceData.id = id;
                    ref.push(invoiceData, err => {
                        if (err) alert('Error: ' + err.message);
                        else {
                            alert(currentLang === 'en' ? `✅ Invoice ${id} created!` :
                                `✅ ${id} ইনভয়েস তৈরি হয়েছে!`);
                            closeModal('createModal');
                            renderInvoices();
                        }
                    });
                });
            }
        }

        function editInvoice(id) {
            db.ref('invoices/' + id).once('value', snap => {
                const inv = snap.val();
                if (!inv) return;
                editingInvoiceId = id;
                document.getElementById('modal-invoice-title').textContent =
                    currentLang === 'en' ? 'Edit Invoice' : 'ইনভয়েস সম্পাদনা';
                document.querySelector('#createModal .btn-primary').innerHTML =
                    '<i class="ti ti-refresh"></i> ' + (currentLang === 'en' ? 'Update Invoice' : 'ইনভয়েস আপডেট');
                document.getElementById('inv-customer').value = inv.customer || '';
                document.getElementById('inv-date').value = inv.date || todayStr();
                document.getElementById('inv-due').value = inv.due_date || '';
                document.getElementById('inv-payment').value = inv.payment_method || 'Cash';
                document.getElementById('inv-discount').value = inv.discount || 0;
                document.getElementById('inv-receive').value = inv.receive || 0;
                document.getElementById('inv-note').value = inv.note || '';
                document.getElementById('inv-edit-id').value = id;
                lineItems.length = 0;
                lineItemCounter = 0;
                // Add sample items based on invoice
                if (inv.items_count) {
                    for (let i = 0; i < Math.min(inv.items_count, 3); i++) {
                        addLineItem('Item ' + (i + 1), '', 1, 0);
                    }
                } else {
                    addLineItem();
                }
                if (lineItems.length === 0) addLineItem();
                openModal('createModal');
                updateTotals();
            });
        }

        function deleteInvoice(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this invoice?' : 'এই ইনভয়েস মুছে ফেলবেন?')) return;
            db.ref('invoices/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderInvoices();
            });
        }

        function shareInvoice(id) {
            db.ref('invoices/' + id).once('value', snap => {
                const inv = snap.val();
                if (!inv) return;
                const msg =
                    `📄 *Invoice ${inv.id || 'N/A'}*\n👤 Customer: ${inv.customer || ''}\n💰 Amount: ৳${(inv.total || 0).toLocaleString()}\n📅 Date: ${inv.date || ''}\n✅ Status: ${inv.status || ''}\n\n🔗 PrintFlow ERP`;
                const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
                window.open(url, '_blank');
            });
        }

        // ─── QUOTATIONS ──────────────────────────────────────────────────
        function renderQuotations() {
            const search = document.getElementById('qt-search')?.value?.toLowerCase() || '';
            db.ref('quotations').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('quotation-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const q = data[key];
                        q._id = key;
                        list.push(q);
                    });
                }
                if (search) {
                    list = list.filter(q =>
                        (q.id || '').toLowerCase().includes(search) ||
                        (q.customer || '').toLowerCase().includes(search)
                    );
                }
                list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="6" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-file-text" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No quotations found.' : 'কোন কোটােশন পাওয়া যায়নি।'}</td></tr>`;
                    return;
                }
                let html = '';
                list.forEach(q => {
                    const cls = q.status === 'Approved' ? 'badge-green' :
                        q.status === 'Sent' ? 'badge-blue' :
                        q.status === 'Expired' ? 'badge-red' : 'badge-amber';
                    html += `
                        <tr>
                            <td><strong>${q.id || 'QT-001'}</strong></td>
                            <td>${q.date || ''}</td>
                            <td>${q.customer || ''}</td>
                            <td>৳${(q.amount || 0).toLocaleString()}</td>
                            <td><span class="badge ${cls}">${q.status || 'Draft'}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editQuotation('${q._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteQuotation('${q._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
            });
        }

        function saveQuotation() {
            const customer = document.getElementById('qt-customer').value;
            const date = document.getElementById('qt-date').value;
            const items = document.getElementById('qt-items').value;
            const amount = parseFloat(document.getElementById('qt-amount').value) || 0;
            const valid = document.getElementById('qt-valid').value;
            const note = document.getElementById('qt-note').value;
            const editId = document.getElementById('qt-edit-id').value;

            if (!customer) {
                alert(currentLang === 'en' ? 'Please select a customer.' : 'দয়া করে একটি গ্রাহক নির্বাচন করুন।');
                return;
            }

            const data = {
                customer: customer,
                date: date || todayStr(),
                items: items,
                amount: amount,
                valid_till: valid,
                note: note,
                status: 'Draft',
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('quotations');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('quotationModal');
                        renderQuotations(); }
                });
            } else {
                ref.once('value', snap => {
                    const count = snap.numChildren() + 1;
                    data.id = 'QT-' + String(100 + count).padStart(3, '0');
                    ref.push(data, err => {
                        if (err) alert('Error: ' + err.message);
                        else { closeModal('quotationModal');
                            renderQuotations(); }
                    });
                });
            }
        }

        function editQuotation(id) {
            db.ref('quotations/' + id).once('value', snap => {
                const q = snap.val();
                if (!q) return;
                document.getElementById('qt-edit-id').value = id;
                document.getElementById('qt-customer').value = q.customer || '';
                document.getElementById('qt-date').value = q.date || todayStr();
                document.getElementById('qt-items').value = q.items || '';
                document.getElementById('qt-amount').value = q.amount || 0;
                document.getElementById('qt-valid').value = q.valid_till || '';
                document.getElementById('qt-note').value = q.note || '';
                openModal('quotationModal');
            });
        }

        function deleteQuotation(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this quotation?' : 'এই কোটােশন মুছে ফেলবেন?')) return;
            db.ref('quotations/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderQuotations();
            });
        }

        // ─── DELIVERY CHALLANS ──────────────────────────────────────────
        function renderChallans() {
            const search = document.getElementById('ch-search')?.value?.toLowerCase() || '';
            db.ref('challans').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('challan-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const c = data[key];
                        c._id = key;
                        list.push(c);
                    });
                }
                if (search) {
                    list = list.filter(c =>
                        (c.id || '').toLowerCase().includes(search) ||
                        (c.customer || '').toLowerCase().includes(search)
                    );
                }
                list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="6" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-truck" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No challans found.' : 'কোন চালান পাওয়া যায়নি।'}</td></tr>`;
                    return;
                }
                let html = '';
                list.forEach(c => {
                    const cls = c.status === 'Delivered' ? 'badge-green' :
                        c.status === 'Dispatched' ? 'badge-blue' : 'badge-amber';
                    html += `
                        <tr>
                            <td><strong>${c.id || 'CH-001'}</strong></td>
                            <td>${c.date || ''}</td>
                            <td>${c.customer || ''}</td>
                            <td>${c.items || ''}</td>
                            <td><span class="badge ${cls}">${c.status || 'Pending'}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editChallan('${c._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteChallan('${c._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
            });
        }

        function saveChallan() {
            const customer = document.getElementById('ch-customer').value;
            const date = document.getElementById('ch-date').value;
            const items = document.getElementById('ch-items').value;
            const address = document.getElementById('ch-address').value;
            const by = document.getElementById('ch-by').value;
            const note = document.getElementById('ch-note').value;
            const editId = document.getElementById('ch-edit-id').value;

            if (!customer) {
                alert(currentLang === 'en' ? 'Please select a customer.' : 'দয়া করে একটি গ্রাহক নির্বাচন করুন।');
                return;
            }

            const data = {
                customer: customer,
                date: date || todayStr(),
                items: items,
                delivery_address: address,
                delivery_by: by,
                note: note,
                status: 'Pending',
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('challans');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('challanModal');
                        renderChallans(); }
                });
            } else {
                ref.once('value', snap => {
                    const count = snap.numChildren() + 1;
                    data.id = 'CH-' + String(100 + count).padStart(3, '0');
                    ref.push(data, err => {
                        if (err) alert('Error: ' + err.message);
                        else { closeModal('challanModal');
                            renderChallans(); }
                    });
                });
            }
        }

        function editChallan(id) {
            db.ref('challans/' + id).once('value', snap => {
                const c = snap.val();
                if (!c) return;
                document.getElementById('ch-edit-id').value = id;
                document.getElementById('ch-customer').value = c.customer || '';
                document.getElementById('ch-date').value = c.date || todayStr();
                document.getElementById('ch-items').value = c.items || '';
                document.getElementById('ch-address').value = c.delivery_address || '';
                document.getElementById('ch-by').value = c.delivery_by || '';
                document.getElementById('ch-note').value = c.note || '';
                openModal('challanModal');
            });
        }

        function deleteChallan(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this challan?' : 'এই চালান মুছে ফেলবেন?')) return;
            db.ref('challans/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderChallans();
            });
        }

        // ─── CUSTOMERS ──────────────────────────────────────────────────
        function renderCustomers() {
            const search = document.getElementById('cust-search')?.value?.toLowerCase() || '';
            db.ref('customers').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('customer-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const c = data[key];
                        c._id = key;
                        list.push(c);
                    });
                }
                if (search) {
                    list = list.filter(c =>
                        (c.name || '').toLowerCase().includes(search) ||
                        (c.phone || '').toLowerCase().includes(search) ||
                        (c.email || '').toLowerCase().includes(search)
                    );
                }
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="7" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-users" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No customers found.' : 'কোন গ্রাহক পাওয়া যায়নি।'}</td></tr>`;
                    return;
                }
                let html = '';
                list.forEach(c => {
                    const cls = c.status === 'Active' ? 'badge-green' : 'badge-amber';
                    html += `
                        <tr>
                            <td>${c.name || ''}</td>
                            <td>${c.phone || ''}</td>
                            <td>${c.email || ''}</td>
                            <td>৳${(c.balance || 0).toLocaleString()}</td>
                            <td>${c.orders || 0}</td>
                            <td><span class="badge ${cls}">${c.status || 'Active'}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editCustomer('${c._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteCustomer('${c._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
                document.getElementById('dash-customers').textContent = list.length;
            });
        }

        function saveCustomer() {
            const name = document.getElementById('cust-name').value.trim();
            const phone = document.getElementById('cust-phone').value.trim();
            const email = document.getElementById('cust-email').value.trim();
            const address = document.getElementById('cust-address').value.trim();

            if (!name) {
                alert(currentLang === 'en' ? 'Please enter customer name.' : 'দয়া করে গ্রাহকের নাম দিন।');
                return;
            }

            const data = {
                name: name,
                phone: phone,
                email: email,
                address: address,
                status: 'Active',
                balance: 0,
                orders: 0,
                created_at: firebase.database.ServerValue.TIMESTAMP
            };

            db.ref('customers').push(data, err => {
                if (err) alert('Error: ' + err.message);
                else {
                    alert(currentLang === 'en' ? `✅ "${name}" added!` : `✅ "${name}" যোগ হয়েছে!`);
                    closeModal('customerModal');
                    renderCustomers();
                    populateCustomerDropdown('inv-customer');
                    populateCustomerDropdown('qt-customer');
                    populateCustomerDropdown('ch-customer');
                }
            });
        }

        function editCustomer(id) {
            db.ref('customers/' + id).once('value', snap => {
                const c = snap.val();
                if (!c) return;
                document.getElementById('cust-name').value = c.name || '';
                document.getElementById('cust-phone').value = c.phone || '';
                document.getElementById('cust-email').value = c.email || '';
                document.getElementById('cust-address').value = c.address || '';
                openModal('customerModal');
                // Override save to update
                const origSave = window.saveCustomer;
                window.saveCustomer = function() {
                    const upd = {
                        name: document.getElementById('cust-name').value.trim(),
                        phone: document.getElementById('cust-phone').value.trim(),
                        email: document.getElementById('cust-email').value.trim(),
                        address: document.getElementById('cust-address').value.trim(),
                        updated_at: firebase.database.ServerValue.TIMESTAMP
                    };
                    db.ref('customers/' + id).update(upd, err => {
                        if (err) alert('Error: ' + err.message);
                        else {
                            alert(currentLang === 'en' ? '✅ Customer updated!' : '✅ গ্রাহক আপডেট হয়েছে!');
                            closeModal('customerModal');
                            renderCustomers();
                            window.saveCustomer = origSave;
                        }
                    });
                };
            });
        }

        function deleteCustomer(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this customer?' : 'এই গ্রাহক মুছে ফেলবেন?')) return;
            db.ref('customers/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderCustomers();
            });
        }

        // ─── CUSTOMER STATEMENT ──────────────────────────────────────
        function renderStatement() {
            const customer = document.getElementById('stmt-customer').value;
            const type = document.getElementById('stmt-type').value;
            const month = document.getElementById('stmt-month').value;

            db.ref('invoices').once('value', snap => {
                const data = snap.val();
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const inv = data[key];
                        inv._id = key;
                        list.push(inv);
                    });
                }

                if (customer !== 'all') {
                    list = list.filter(row => row.customer === customer);
                }
                if (type === 'due') {
                    list = list.filter(row => (row.due || 0) > 0);
                } else if (type === 'paid') {
                    list = list.filter(row => (row.due || 0) === 0 && row.status === 'Paid');
                }
                if (month) {
                    const [year, mon] = month.split('-');
                    list = list.filter(row => {
                        const d = row.date || '';
                        const parts = d.split(' ');
                        const monthMap = { 'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'May': '05',
                            'Jun': '06', 'Jul': '07', 'Aug': '08', 'Sep': '09', 'Oct': '10', 'Nov': '11',
                            'Dec': '12' };
                        const m = parts[1] || '';
                        const y = parts[2] || '';
                        return monthMap[m] === mon && y === year;
                    });
                }

                const tbody = document.getElementById('stmt-tbody');
                if (!tbody) return;
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="8" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-file" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No statements found.' : 'কোন বিবরণী পাওয়া যায়নি।'}</td></tr>`;
                } else {
                    let html = '';
                    list.forEach(row => {
                        const cls = row.status === 'Paid' ? 'badge-green' :
                            row.status === 'Overdue' ? 'badge-red' : 'badge-amber';
                        const statusLabel = currentLang === 'en' ? row.status :
                            row.status === 'Paid' ? 'পরিশোধিত' :
                            row.status === 'Overdue' ? 'অতিবিদ্ধ' :
                            row.status === 'Partial' ? 'আংশিক' : 'খসড়া';
                        html += `
                            <tr>
                                <td>${row.date || ''}</td>
                                <td><strong>${row.id || ''}</strong></td>
                                <td>${row.customer || ''}</td>
                                <td>${row.note || ''}</td>
                                <td>৳${(row.total || 0).toLocaleString()}</td>
                                <td style="color:var(--green)">৳${(row.paid || 0).toLocaleString()}</td>
                                <td style="color:${(row.due || 0) > 0 ? 'var(--red)' : 'var(--text3)'}">৳${(row.due || 0).toLocaleString()}</td>
                                <td><span class="badge ${cls}">${statusLabel}</span></td>
                            </tr>
                        `;
                    });
                    tbody.innerHTML = html;
                }

                const totalInv = list.length;
                const totalAmt = list.reduce((sum, r) => sum + (r.total || 0), 0);
                const totalPaid = list.reduce((sum, r) => sum + (r.paid || 0), 0);
                const totalDue = list.reduce((sum, r) => sum + (r.due || 0), 0);

                document.getElementById('stmt-total-inv').textContent = totalInv;
                document.getElementById('stmt-total-amt').textContent = '৳' + totalAmt.toLocaleString();
                document.getElementById('stmt-total-paid').textContent = '৳' + totalPaid.toLocaleString();
                document.getElementById('stmt-total-due').textContent = '৳' + totalDue.toLocaleString();
                document.getElementById('stmt-count').textContent = totalInv + ' entries';
            });
        }

        // ─── PRODUCTS ──────────────────────────────────────────────────
        function renderProducts() {
            const search = document.getElementById('prod-search')?.value?.toLowerCase() || '';
            const catFilter = document.getElementById('prod-category-filter')?.value || 'all';
            db.ref('products').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('product-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const p = data[key];
                        p._id = key;
                        list.push(p);
                    });
                }
                if (search) {
                    list = list.filter(p =>
                        (p.name || '').toLowerCase().includes(search) ||
                        (p.category || '').toLowerCase().includes(search)
                    );
                }
                if (catFilter !== 'all') {
                    list = list.filter(p => p.category === catFilter);
                }
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="8" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-box" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No products found.' : 'কোন পণ্য পাওয়া যায়নি।'}</td></tr>`;
                    return;
                }
                let html = '';
                list.forEach(p => {
                    const cls = (p.stock || 0) <= 0 ? 'badge-red' :
                        (p.stock || 0) < 10 ? 'badge-amber' : 'badge-green';
                    const statusLabel = (p.stock || 0) <= 0 ? (currentLang === 'en' ? 'Out of Stock' :
                            'স্টক শেষ') :
                        (p.stock || 0) < 10 ? (currentLang === 'en' ? 'Low Stock' : 'কম স্টক') :
                        (currentLang === 'en' ? 'Good' : 'ভালো');
                    html += `
                        <tr>
                            <td>${p.name || ''}</td>
                            <td>${p.category || ''}</td>
                            <td>${p.unit || ''}</td>
                            <td>৳${(p.buy_price || 0).toFixed(2)}</td>
                            <td>৳${(p.sell_price || 0).toFixed(2)}</td>
                            <td>${p.stock || 0}</td>
                            <td><span class="badge ${cls}">${statusLabel}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editProduct('${p._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteProduct('${p._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;

                // Update category filter
                const cats = new Set();
                list.forEach(p => { if (p.category) cats.add(p.category); });
                const filterSel = document.getElementById('prod-category-filter');
                if (filterSel) {
                    const current = filterSel.value;
                    filterSel.innerHTML = '<option value="all">' + (currentLang === 'en' ? 'All Categories' :
                        'সব ক্যাটাগরি') + '</option>';
                    cats.forEach(c => {
                        const opt = document.createElement('option');
                        opt.value = c;
                        opt.textContent = c;
                        filterSel.appendChild(opt);
                    });
                    filterSel.value = current;
                }
            });
        }

        function saveProduct() {
            const name = document.getElementById('prod-name').value.trim();
            const category = document.getElementById('prod-category').value;
            const unit = document.getElementById('prod-unit').value.trim();
            const buy = parseFloat(document.getElementById('prod-buy').value) || 0;
            const sell = parseFloat(document.getElementById('prod-sell').value) || 0;
            const stock = parseInt(document.getElementById('prod-stock').value) || 0;
            const editId = document.getElementById('prod-edit-id').value;

            if (!name) {
                alert(currentLang === 'en' ? 'Please enter product name.' : 'দয়া করে পণ্যের নাম দিন।');
                return;
            }

            const data = {
                name: name,
                category: category,
                unit: unit,
                buy_price: buy,
                sell_price: sell,
                stock: stock,
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('products');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('productModal');
                        renderProducts(); }
                });
            } else {
                data.created_at = firebase.database.ServerValue.TIMESTAMP;
                ref.push(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('productModal');
                        renderProducts(); }
                });
            }
        }

        function editProduct(id) {
            db.ref('products/' + id).once('value', snap => {
                const p = snap.val();
                if (!p) return;
                document.getElementById('prod-edit-id').value = id;
                document.getElementById('prod-name').value = p.name || '';
                document.getElementById('prod-category').value = p.category || 'Printing Services';
                document.getElementById('prod-unit').value = p.unit || '';
                document.getElementById('prod-buy').value = p.buy_price || 0;
                document.getElementById('prod-sell').value = p.sell_price || 0;
                document.getElementById('prod-stock').value = p.stock || 0;
                openModal('productModal');
            });
        }

        function deleteProduct(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this product?' : 'এই পণ্য মুছে ফেলবেন?')) return;
            db.ref('products/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderProducts();
            });
        }

        // ─── STOCK REPORT ──────────────────────────────────────────────
        function renderStock() {
            db.ref('products').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('stock-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const p = data[key];
                        p._id = key;
                        list.push(p);
                    });
                }
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="9" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-package" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No stock items.' : 'কোন স্টক আইটেম নেই।'}</td></tr>`;
                    return;
                }
                let html = '';
                let totalStock = 0;
                list.forEach(p => {
                    const stock = p.stock || 0;
                    totalStock += stock;
                    const cls = stock <= 0 ? 'badge-red' : stock < 10 ? 'badge-amber' : 'badge-green';
                    const statusLabel = stock <= 0 ? (currentLang === 'en' ? 'Critical' : 'জরুরি') :
                        stock < 10 ? (currentLang === 'en' ? 'Low' : 'কম') :
                        (currentLang === 'en' ? 'Good' : 'ভালো');
                    html += `
                        <tr>
                            <td>${p.name || ''}</td>
                            <td>${p.category || ''}</td>
                            <td>${p.unit || ''}</td>
                            <td>${p.opening || 0}</td>
                            <td>${p.stock_in || 0}</td>
                            <td>${p.stock_out || 0}</td>
                            <td>${p.damaged || 0}</td>
                            <td>${stock}</td>
                            <td><span class="badge ${cls}">${statusLabel}</span></td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
                document.getElementById('dash-stock').textContent = totalStock;
            });
        }

        // ─── TRANSACTIONS ──────────────────────────────────────────────
        function renderTransactions() {
            const search = document.getElementById('txn-search')?.value?.toLowerCase() || '';
            db.ref('transactions').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('transaction-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const t = data[key];
                        t._id = key;
                        list.push(t);
                    });
                }
                if (search) {
                    list = list.filter(t =>
                        (t.ref || '').toLowerCase().includes(search) ||
                        (t.description || '').toLowerCase().includes(search) ||
                        (t.account || '').toLowerCase().includes(search)
                    );
                }
                list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="7" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-arrows-exchange" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No transactions.' : 'কোন লেনদেন নেই।'}</td></tr>`;
                    return;
                }
                let html = '';
                let balance = 0;
                list.forEach(t => {
                    const debit = t.debit || 0;
                    const credit = t.credit || 0;
                    balance += debit - credit;
                    html += `
                        <tr>
                            <td>${t.date || ''}</td>
                            <td>${t.ref || ''}</td>
                            <td>${t.account || ''}</td>
                            <td>${t.description || ''}</td>
                            <td style="color:var(--red)">${debit > 0 ? '৳' + debit.toLocaleString() : '—'}</td>
                            <td style="color:var(--green)">${credit > 0 ? '৳' + credit.toLocaleString() : '—'}</td>
                            <td style="color:${balance >= 0 ? 'var(--green)' : 'var(--red)'}">৳${balance.toLocaleString()}</td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
            });
        }

        function saveTransaction() {
            const date = document.getElementById('txn-date').value;
            const account = document.getElementById('txn-account').value;
            const desc = document.getElementById('txn-desc').value;
            const debit = parseFloat(document.getElementById('txn-debit').value) || 0;
            const credit = parseFloat(document.getElementById('txn-credit').value) || 0;
            const editId = document.getElementById('txn-edit-id').value;

            if (!desc) {
                alert(currentLang === 'en' ? 'Please enter description.' : 'দয়া করে বিবরণ দিন।');
                return;
            }

            const data = {
                date: date || todayStr(),
                account: account,
                description: desc,
                debit: debit,
                credit: credit,
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('transactions');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('transactionModal');
                        renderTransactions(); }
                });
            } else {
                ref.once('value', snap => {
                    const count = snap.numChildren() + 1;
                    data.ref = 'TXN-' + String(100 + count).padStart(4, '0');
                    data.created_at = firebase.database.ServerValue.TIMESTAMP;
                    ref.push(data, err => {
                        if (err) alert('Error: ' + err.message);
                        else { closeModal('transactionModal');
                            renderTransactions(); }
                    });
                });
            }
        }

        // ─── PAYMENT METHODS ────────────────────────────────────────────
        function renderPaymentMethods() {
            db.ref('paymentMethods').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('paymentmethod-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const p = data[key];
                        p._id = key;
                        list.push(p);
                    });
                }
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="5" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-credit-card" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No payment methods.' : 'কোন পেমেন্ট পদ্ধতি নেই।'}</td></tr>`;
                    return;
                }
                let html = '';
                list.forEach(p => {
                    const cls = p.active ? 'badge-green' : 'badge-red';
                    const statusLabel = p.active ? (currentLang === 'en' ? 'Active' : 'সক্রিয়') : (currentLang ===
                        'en' ? 'Inactive' : 'নিষ্ক্রিয়');
                    html += `
                        <tr>
                            <td>${p.name || ''}</td>
                            <td>${p.type || ''}</td>
                            <td>${p.details || ''}</td>
                            <td><span class="badge ${cls}">${statusLabel}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editPaymentMethod('${p._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deletePaymentMethod('${p._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
            });
        }

        function savePaymentMethod() {
            const name = document.getElementById('pm-name').value.trim();
            const type = document.getElementById('pm-type').value;
            const details = document.getElementById('pm-details').value.trim();
            const active = document.getElementById('pm-active').checked;
            const editId = document.getElementById('pm-edit-id').value;

            if (!name) {
                alert(currentLang === 'en' ? 'Please enter method name.' : 'দয়া করে পদ্ধতির নাম দিন।');
                return;
            }

            const data = {
                name: name,
                type: type,
                details: details,
                active: active,
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('paymentMethods');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('paymentMethodModal');
                        renderPaymentMethods(); }
                });
            } else {
                data.created_at = firebase.database.ServerValue.TIMESTAMP;
                ref.push(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('paymentMethodModal');
                        renderPaymentMethods(); }
                });
            }
        }

        function editPaymentMethod(id) {
            db.ref('paymentMethods/' + id).once('value', snap => {
                const p = snap.val();
                if (!p) return;
                document.getElementById('pm-edit-id').value = id;
                document.getElementById('pm-name').value = p.name || '';
                document.getElementById('pm-type').value = p.type || 'Cash';
                document.getElementById('pm-details').value = p.details || '';
                document.getElementById('pm-active').checked = p.active !== false;
                openModal('paymentMethodModal');
            });
        }

        function deletePaymentMethod(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this method?' : 'এই পদ্ধতি মুছে ফেলবেন?')) return;
            db.ref('paymentMethods/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderPaymentMethods();
            });
        }

        // ─── TAX LIST ──────────────────────────────────────────────────
        function renderTaxes() {
            db.ref('taxes').once('value', snap => {
                const data = snap.val();
                const tbody = document.getElementById('tax-tbody');
                if (!tbody) return;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const t = data[key];
                        t._id = key;
                        list.push(t);
                    });
                }
                if (list.length === 0) {
                    tbody.innerHTML =
                        `<tr><td colspan="5" style="text-align:center;color:var(--text4);padding:28px 0;"><i class="ti ti-percent" style="font-size:32px;display:block;margin-bottom:8px;color:var(--text4)"></i>${currentLang === 'en' ? 'No taxes defined.' : 'কোন ট্যাক্স সংজ্ঞায়িত নেই।'}</td></tr>`;
                    return;
                }
                let html = '';
                list.forEach(t => {
                    const cls = t.active ? 'badge-green' : 'badge-red';
                    const statusLabel = t.active ? (currentLang === 'en' ? 'Active' : 'সক্রিয়') : (currentLang ===
                        'en' ? 'Inactive' : 'নিষ্ক্রিয়');
                    html += `
                        <tr>
                            <td>${t.name || ''}</td>
                            <td>${t.rate || 0}%</td>
                            <td>${t.type || ''}</td>
                            <td><span class="badge ${cls}">${statusLabel}</span></td>
                            <td>
                                <button class="btn btn-sm btn-ghost" onclick="editTax('${t._id}')"><i class="ti ti-edit"></i></button>
                                <button class="btn btn-sm btn-ghost" onclick="deleteTax('${t._id}')"><i class="ti ti-trash" style="color:var(--red)"></i></button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;
            });
        }

        function saveTax() {
            const name = document.getElementById('tx-name').value.trim();
            const rate = parseFloat(document.getElementById('tx-rate').value) || 0;
            const type = document.getElementById('tx-type').value;
            const active = document.getElementById('tx-active').checked;
            const editId = document.getElementById('tx-edit-id').value;

            if (!name) {
                alert(currentLang === 'en' ? 'Please enter tax name.' : 'দয়া করে ট্যাক্সের নাম দিন।');
                return;
            }

            const data = {
                name: name,
                rate: rate,
                type: type,
                active: active,
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            const ref = db.ref('taxes');
            if (editId) {
                ref.child(editId).update(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('taxModal');
                        renderTaxes(); }
                });
            } else {
                data.created_at = firebase.database.ServerValue.TIMESTAMP;
                ref.push(data, err => {
                    if (err) alert('Error: ' + err.message);
                    else { closeModal('taxModal');
                        renderTaxes(); }
                });
            }
        }

        function editTax(id) {
            db.ref('taxes/' + id).once('value', snap => {
                const t = snap.val();
                if (!t) return;
                document.getElementById('tx-edit-id').value = id;
                document.getElementById('tx-name').value = t.name || '';
                document.getElementById('tx-rate').value = t.rate || 0;
                document.getElementById('tx-type').value = t.type || 'VAT';
                document.getElementById('tx-active').checked = t.active !== false;
                openModal('taxModal');
            });
        }

        function deleteTax(id) {
            if (!confirm(currentLang === 'en' ? 'Delete this tax?' : 'এই ট্যাক্স মুছে ফেলবেন?')) return;
            db.ref('taxes/' + id).remove(err => {
                if (err) alert('Error: ' + err.message);
                else renderTaxes();
            });
        }

        // ─── INVOICE SETTINGS ──────────────────────────────────────────
        function saveInvoiceSettings() {
            const settings = {
                prefix: document.getElementById('inv-prefix').value || 'INV-',
                start_no: parseInt(document.getElementById('inv-start').value) || 2401,
                due_days: parseInt(document.getElementById('inv-due-days').value) || 30,
                currency: document.getElementById('inv-currency').value || '৳',
                theme_color: document.getElementById('inv-theme').value || '#5b8aff',
                logo: document.getElementById('inv-logo').value || '',
                footer: document.getElementById('inv-footer').value || 'Thank you for your business!',
                show_tax: document.getElementById('inv-show-tax').checked,
                updated_at: firebase.database.ServerValue.TIMESTAMP
            };

            db.ref('invoiceSettings').update(settings, err => {
                if (err) alert('Error: ' + err.message);
                else alert(currentLang === 'en' ? '✅ Settings saved!' : '✅ সেটিংস সংরক্ষণ হয়েছে!');
            });
        }

        function loadInvoiceSettings() {
            db.ref('invoiceSettings').once('value', snap => {
                const s = snap.val();
                if (!s) return;
                if (document.getElementById('inv-prefix')) document.getElementById('inv-prefix').value = s.prefix ||
                    'INV-';
                if (document.getElementById('inv-start')) document.getElementById('inv-start').value = s.start_no ||
                    2401;
                if (document.getElementById('inv-due-days')) document.getElementById('inv-due-days').value = s
                    .due_days || 30;
                if (document.getElementById('inv-currency')) document.getElementById('inv-currency').value = s
                    .currency || '৳';
                if (document.getElementById('inv-theme')) document.getElementById('inv-theme').value = s
                    .theme_color || '#5b8aff';
                if (document.getElementById('inv-logo')) document.getElementById('inv-logo').value = s.logo || '';
                if (document.getElementById('inv-footer')) document.getElementById('inv-footer').value = s.footer ||
                    'Thank you for your business!';
                if (document.getElementById('inv-show-tax')) document.getElementById('inv-show-tax').checked = s
                    .show_tax !== false;
            });
        }

        // ─── PASSWORD CHANGE ──────────────────────────────────────────
        function changePassword() {
            const current = document.getElementById('pwd-current').value;
            const newPwd = document.getElementById('pwd-new').value;
            const confirm = document.getElementById('pwd-confirm').value;

            if (!current || !newPwd || !confirm) {
                alert(currentLang === 'en' ? 'Please fill all fields.' : 'দয়া করে সব ঘর পূরণ করুন।');
                return;
            }
            if (newPwd !== confirm) {
                alert(currentLang === 'en' ? 'Passwords do not match.' : 'পাসওয়ার্ড মিলছে না।');
                return;
            }
            if (newPwd.length < 6) {
                alert(currentLang === 'en' ? 'Password must be at least 6 characters.' :
                    'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
                return;
            }

            const user = auth.currentUser;
            if (!user) {
                alert(currentLang === 'en' ? 'Please log in first.' : 'দয়া করে প্রথমে লগইন করুন।');
                return;
            }

            // Re-authenticate
            const credential = firebase.auth.EmailAuthProvider.credential(user.email, current);
            user.reauthenticateWithCredential(credential).then(() => {
                user.updatePassword(newPwd).then(() => {
                    alert(currentLang === 'en' ? '✅ Password changed successfully!' :
                        '✅ পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!');
                    document.getElementById('pwd-current').value = '';
                    document.getElementById('pwd-new').value = '';
                    document.getElementById('pwd-confirm').value = '';
                }).catch(err => alert('Error: ' + err.message));
            }).catch(err => {
                alert(currentLang === 'en' ? 'Current password is incorrect.' :
                    'বর্তমান পাসওয়ার্ড ভুল।');
            });
        }

        // ─── VERIFY ──────────────────────────────────────────────────────
        function switchVerify(mode) {
            document.getElementById('verify-qr-panel').style.display = mode === 'qr' ? 'block' : 'none';
            document.getElementById('verify-inv-panel').style.display = mode === 'inv' ? 'block' : 'none';
            document.getElementById('tab-qr').classList.toggle('active', mode === 'qr');
            document.getElementById('tab-inv').classList.toggle('active', mode === 'inv');
            document.getElementById('verify-result').classList.remove('show');
        }

        function verifyInvoice() {
            const val = document.getElementById('inv-input').value.trim().toUpperCase();
            const result = document.getElementById('verify-result');
            if (!val) {
                result.innerHTML =
                    `<div style="text-align:center;color:var(--red);padding:20px;"><i class="ti ti-alert-circle" style="font-size:36px;display:block;margin-bottom:10px"></i><div style="font-weight:600;font-size:15px">${currentLang === 'en' ? 'Please enter an invoice number.' : 'দয়া করে একটি ইনভয়েস নম্বর দিন।'}</div></div>`;
                result.className = 'verify-result show';
                return;
            }

            db.ref('invoices').orderByChild('id').equalTo(val).once('value', snap => {
                const data = snap.val();
                if (data) {
                    const key = Object.keys(data)[0];
                    const inv = data[key];
                    const cls = inv.status === 'Paid' ? 'badge-green' :
                        inv.status === 'Overdue' ? 'badge-red' :
                        inv.status === 'Partial' ? 'badge-amber' : 'badge-blue';
                    const statusLabel = currentLang === 'en' ? inv.status :
                        inv.status === 'Paid' ? 'পরিশোধিত' :
                        inv.status === 'Overdue' ? 'অতিবিদ্ধ' :
                        inv.status === 'Partial' ? 'আংশিক' : 'খসড়া';
                    result.innerHTML = `
                        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
                            <div style="width:40px;height:40px;background:var(--green-soft);border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid var(--green)">
                                <i class="ti ti-check" style="color:var(--green);font-size:20px"></i>
                            </div>
                            <div>
                                <div style="font-weight:700;color:var(--green);font-size:15px">${currentLang === 'en' ? 'Invoice Verified ✓' : 'ইনভয়েস যাচাই ✓'}</div>
                                <div style="font-size:12px;color:var(--text3)">${currentLang === 'en' ? 'Authentic document from PrintFlow ERP' : 'প্রিন্টফ্লো ইআরপি থেকে প্রামাণ্য ডকুমেন্ট'}</div>
                            </div>
                        </div>
                        <div class="divider"></div>
                        <table style="font-size:13px">
                            <tr><td style="color:var(--text3);padding:5px 0;border:none">${currentLang === 'en' ? 'Invoice No' : 'ইনভয়েস নম্বর'}</td><td style="text-align:right;padding:5px 0;border:none;font-weight:600">${inv.id}</td></tr>
                            <tr><td style="color:var(--text3);padding:5px 0;border:none">${currentLang === 'en' ? 'Customer' : 'গ্রাহক'}</td><td style="text-align:right;padding:5px 0;border:none">${inv.customer || ''}</td></tr>
                            <tr><td style="color:var(--text3);padding:5px 0;border:none">${currentLang === 'en' ? 'Date' : 'তারিখ'}</td><td style="text-align:right;padding:5px 0;border:none">${inv.date || ''}</td></tr>
                            <tr><td style="color:var(--text3);padding:5px 0;border:none">${currentLang === 'en' ? 'Amount' : 'পরিমাণ'}</td><td style="text-align:right;padding:5px 0;border:none;color:var(--green);font-weight:700">৳${(inv.total || 0).toLocaleString()}</td></tr>
                            <tr><td style="color:var(--text3);padding:5px 0;border:none">${currentLang === 'en' ? 'Status' : 'অবস্থা'}</td><td style="text-align:right;padding:5px 0;border:none"><span class="badge ${cls}">${statusLabel}</span></td></tr>
                            <tr><td style="color:var(--text3);padding:5px 0;border:none">${currentLang === 'en' ? 'Items' : 'আইটেম'}</td><td style="text-align:right;padding:5px 0;border:none">${inv.items_count || 0} items</td></tr>
                        </table>
                    `;
                    result.className = 'verify-result show';
                } else {
                    result.innerHTML = `
                        <div style="text-align:center;color:var(--red);padding:20px">
                            <i class="ti ti-alert-circle" style="font-size:36px;display:block;margin-bottom:10px"></i>
                            <div style="font-weight:600;font-size:15px;margin-bottom:4px">${currentLang === 'en' ? 'Invoice not found' : 'ইনভয়েস পাওয়া যায়নি'}</div>
                            <div style="font-size:13px;color:var(--text3)">${currentLang === 'en' ? 'Please check the number and try again.' : 'দয়া করে নম্বরটি চেক করে আবার চেষ্টা করুন।'}</div>
                        </div>
                    `;
                    result.className = 'verify-result show';
                }
            });
        }

        function simulateQRScan() {
            const input = document.getElementById('inv-input');
            if (input) input.value = 'INV-2406';
            switchVerify('inv');
            setTimeout(verifyInvoice, 500);
        }

        // ─── DASHBOARD ──────────────────────────────────────────────────
        function updateDashboard() {
            db.ref('invoices').once('value', snap => {
                const data = snap.val();
                let totalSales = 0,
                    totalReceived = 0,
                    totalDue = 0;
                let pending = 0;
                let list = [];
                if (data) {
                    Object.keys(data).forEach(key => {
                        const inv = data[key];
                        totalSales += inv.total || 0;
                        totalReceived += inv.paid || 0;
                        totalDue += inv.due || 0;
                        if (inv.status === 'Pending' || inv.status === 'Draft') pending++;
                        list.push(inv);
                    });
                }
                document.getElementById('dash-sales').textContent = '৳' + totalSales.toLocaleString();
                document.getElementById('dash-received').textContent = '৳' + totalReceived.toLocaleString();
                document.getElementById('dash-outstanding').textContent = '৳' + totalDue.toLocaleString();
                document.getElementById('dash-pending').textContent = pending;
                document.getElementById('dash-profit').textContent = '৳' + (totalSales - totalReceived).toLocaleString();

                // Recent invoices
                const tbody = document.getElementById('dash-invoice-tbody');
                if (tbody) {
                    const recent = list.sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);
                    if (recent.length === 0) {
                        tbody.innerHTML =
                            `<tr><td colspan="4" style="text-align:center;color:var(--text4);padding:12px 0;">${currentLang === 'en' ? 'No invoices' : 'কোন ইনভয়েস নেই'}</td></tr>`;
                    } else {
                        let html = '';
                        recent.forEach(inv => {
                            const cls = inv.status === 'Paid' ? 'badge-green' :
                                inv.status === 'Overdue' ? 'badge-red' :
                                inv.status === 'Partial' ? 'badge-amber' : 'badge-blue';
                            const statusLabel = currentLang === 'en' ? inv.status :
                                inv.status === 'Paid' ? 'পরিশোধিত' :
                                inv.status === 'Overdue' ? 'অতিবিদ্ধ' :
                                inv.status === 'Partial' ? 'আংশিক' : 'খসড়া';
                            html += `
                                <tr>
                                    <td>${inv.id || 'N/A'}</td>
                                    <td>${inv.customer || ''}</td>
                                    <td>৳${(inv.total || 0).toLocaleString()}</td>
                                    <td><span class="badge ${cls}">${statusLabel}</span></td>
                                </tr>
                            `;
                        });
                        tbody.innerHTML = html;
                    }
                }

                // Low stock alerts
                db.ref('products').once('value', snap2 => {
                    const prods = snap2.val();
                    const stbody = document.getElementById('dash-stock-tbody');
                    if (stbody) {
                        let low = [];
                        if (prods) {
                            Object.keys(prods).forEach(key => {
                                const p = prods[key];
                                if ((p.stock || 0) < 10) {
                                    low.push(p);
                                }
                            });
                        }
                        low.sort((a, b) => (a.stock || 0) - (b.stock || 0));
                        const top = low.slice(0, 5);
                        if (top.length === 0) {
                            stbody.innerHTML =
                                `<tr><td colspan="3" style="text-align:center;color:var(--text4);padding:12px 0;">${currentLang === 'en' ? 'All stock is good' : 'সব স্টক ভালো আছে'}</td></tr>`;
                        } else {
                            let html = '';
                            top.forEach(p => {
                                const cls = (p.stock || 0) <= 0 ? 'badge-red' : 'badge-amber';
                                const label = (p.stock || 0) <= 0 ? (currentLang === 'en' ?
                                    'Critical' : 'জরুরি') : (currentLang === 'en' ? 'Low' :
                                    'কম');
                                html += `
                                    <tr>
                                        <td>${p.name || ''}</td>
                                        <td>${p.stock || 0}</td>
                                        <td><span class="badge ${cls}">${label}</span></td>
                                    </tr>
                                `;
                            });
                            stbody.innerHTML = html;
                        }
                    }
                });
            });
        }

        // ─── CHARTS ──────────────────────────────────────────────────────
        let dashChartInstance = null;
        let catChartInstance = null;

        function updateChartsTheme() {}

        function initCharts() {
            const ctx = document.getElementById('dashChart');
            if (ctx) {
                if (dashChartInstance) dashChartInstance.destroy();
                dashChartInstance = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                        datasets: [{
                            label: currentLang === 'en' ? 'Sales' : 'বিক্রয়',
                            data: [320000, 410000, 380000, 450000, 420000, 482500],
                            borderColor: '#5b8aff',
                            backgroundColor: 'rgba(91,138,255,0.10)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 4,
                            pointBackgroundColor: '#5b8aff',
                            borderWidth: 2.5,
                        }, {
                            label: currentLang === 'en' ? 'Purchase' : 'ক্রয়',
                            data: [180000, 220000, 190000, 240000, 200000, 214800],
                            borderColor: '#a569f7',
                            backgroundColor: 'rgba(165,105,247,0.08)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 4,
                            pointBackgroundColor: '#a569f7',
                            borderWidth: 2.5,
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                labels: { color: getComputedStyle(document.documentElement)
                                        .getPropertyValue('--text2').trim() || '#8fa3c7',
                                    font: { size: 12, family: 'Inter' }, padding: 16 }
                            }
                        },
                        scales: {
                            x: { ticks: { color: getComputedStyle(document.documentElement)
                                    .getPropertyValue('--text3').trim() || '#5a6f94' },
                                grid: { color: 'rgba(255,255,255,0.04)' } },
                            y: { ticks: { color: getComputedStyle(document.documentElement)
                                    .getPropertyValue('--text3').trim() || '#5a6f94',
                                    callback: v => '৳' + (v / 1000).toFixed(0) + 'k' },
                                grid: { color: 'rgba(255,255,255,0.04)' } }
                        },
                        interaction: { intersect: false, mode: 'index' }
                    }
                });
            }
            const ctx2 = document.getElementById('catChart');
            if (ctx2) {
                if (catChartInstance) catChartInstance.destroy();
                const labels = currentLang === 'en' ?
                    ['Banner/Flex', 'Business Cards', 'Brochures', 'Stickers', 'Vinyl/Signage', 'Others'] :
                    ['ব্যানার/ফ্লেক্স', 'বিজনেস কার্ড', 'ব্রোশিওর', 'স্টিকার', 'ভিনাইল/সাইনেজ', 'অন্যান্য'];
                catChartInstance = new Chart(ctx2, {
                    type: 'doughnut',
                    data: {
                        labels: labels,
                        datasets: [{ data: [28, 22, 18, 14, 10, 8], backgroundColor: ['#5b8aff',
                                '#a569f7', '#2ecc71', '#f39c12', '#1dd3b0', '#f06292'
                            ], borderWidth: 0, hoverOffset: 10 }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'right', labels: { color: getComputedStyle(
                                    document.documentElement).getPropertyValue('--text2')
                                    .trim() || '#8fa3c7', font: { size: 11,
                                        family: 'Inter' }, padding: 14,
                                    usePointStyle: true } }
                        },
                        cutout: '68%'
                    }
                });
            }
        }

        // ─── WHATSAPP SHARE ────────────────────────────────────────────
        function shareWhatsApp() {
            const customer = document.getElementById('inv-customer').value || 'Walk-in Customer';
            const total = document.getElementById('inv-total').textContent;
            const date = document.getElementById('inv-date').value;

            if (lineItems.length === 0) {
                alert(currentLang === 'en' ? 'No items to share.' : 'শেয়ার করার জন্য কোন আইটেম নেই।');
                return;
            }

            let itemsList = '';
            lineItems.forEach((item, idx) => {
                const sft = calcTotalSft(item);
                const amt = sft * item.price;
                itemsList += `${idx+1}. ${item.description || '—'} — ${item.qty} × ৳${item.price} = ৳${amt.toFixed(2)}\n`;
            });

            const msg =
                `📄 *PrintFlow ERP — Invoice*\n\n👤 *Customer:* ${customer}\n📅 *Date:* ${date}\n\n📋 *Items:*\n${itemsList}\n💰 *Total:* ${total}\n\n🔗 Powered by PrintFlow ERP Pro`;
            const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
            window.open(url, '_blank');
        }

        // ─── PRINT INVOICE ─────────────────────────────────────────────
        function printInvoice() {
            const customer = document.getElementById('inv-customer').value || 'Walk-in Customer';
            const date = document.getElementById('inv-date').value;
            const total = document.getElementById('inv-total').textContent;
            const discount = document.getElementById('inv-discount').value || 0;

            if (lineItems.length === 0) {
                alert(currentLang === 'en' ? 'No items to print.' : 'প্রিন্ট করার জন্য কোন আইটেম নেই।');
                return;
            }

            let itemsHtml = '';
            lineItems.forEach((item, idx) => {
                const sft = calcTotalSft(item);
                const amt = sft * item.price;
                itemsHtml +=
                    `<tr><td>${idx+1}</td><td>${item.description || '—'}</td><td>${item.size || '—'}</td><td>${item.qty}</td><td>${sft.toFixed(2)}</td><td>৳${item.price}</td><td>৳${amt.toFixed(2)}</td></tr>`;
            });

            const content = `
                <html><head><title>PrintFlow Invoice</title>
                <style>
                    body{font-family:Arial;padding:30px;max-width:800px;margin:auto;background:#fff;color:#000}
                    .header{text-align:center;margin-bottom:25px;border-bottom:2px solid #333;padding-bottom:15px}
                    .header h1{font-size:24px;margin:0;color:#2c3e50}
                    .header p{margin:4px 0;color:#666}
                    table{width:100%;border-collapse:collapse;margin:15px 0}
                    th,td{padding:8px 10px;border:1px solid #ccc;text-align:left}
                    th{background:#f0f0f0;font-weight:700}
                    .total-row{font-weight:bold;font-size:16px}
                    .footer{text-align:center;margin-top:30px;font-size:12px;color:#888;border-top:1px solid #ddd;padding-top:15px}
                    .detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:15px 0;padding:12px;background:#f9f9f9;border-radius:6px}
                    .detail-grid .label{color:#666;font-weight:600}
                </style>
                </head>
                <body>
                    <div class="header"><h1>🧾 PrintFlow ERP</h1><p>Digital Printing Suite — Invoice</p></div>
                    <div class="detail-grid">
                        <div><span class="label">Customer:</span> ${customer}</div>
                        <div><span class="label">Date:</span> ${date}</div>
                        <div><span class="label">Payment:</span> ${document.getElementById('inv-payment').value}</div>
                        <div><span class="label">Status:</span> Pending</div>
                    </div>
                    <table>
                        <thead><tr><th>SL</th><th>Description</th><th>Size (ft)</th><th>QTY</th><th>Total S.FT</th><th>Price (৳)</th><th>Amount (৳)</th></tr></thead>
                        <tbody>${itemsHtml}</tbody>
                        <tfoot>
                            <tr><td colspan="6" style="text-align:right;font-weight:600">Subtotal</td><td>${document.getElementById('inv-subtotal').textContent}</td></tr>
                            ${discount > 0 ? `<tr><td colspan="6" style="text-align:right;font-weight:600;color:var(--red)">Discount</td><td style="color:var(--red)">-৳${discount}</td></tr>` : ''}
                            <tr class="total-row"><td colspan="6" style="text-align:right;font-size:18px;color:#2c3e50">Total</td><td style="font-size:18px;color:#2c3e50">${total}</td></tr>
                        </tfoot>
                    </table>
                    <div style="margin:10px 0;padding:10px;background:#f9f9f9;border-radius:4px;font-size:13px">
                        <strong>Note:</strong> ${document.getElementById('inv-note').value || '—'}
                    </div>
                    <div class="footer"><p>Thank you for your business! • Generated by PrintFlow ERP Pro</p></div>
                </body></html>
            `;

            const win = window.open('', '_blank');
            if (win) {
                win.document.write(content);
                win.document.close();
                win.print();
            }
        }

        // ─── INIT ──────────────────────────────────────────────────────
        window.addEventListener('load', function() {
            // Load saved preferences
            const savedTheme = localStorage.getItem('printflow-theme');
            const savedLang = localStorage.getItem('printflow-lang');

            if (savedTheme) {
                currentTheme = savedTheme;
                document.documentElement.setAttribute('data-theme', savedTheme);
                const icon = document.getElementById('themeIcon');
                const label = document.getElementById('themeLabel');
                if (icon) icon.className = savedTheme === 'dark' ? 'ti ti-sun' : 'ti ti-moon';
                if (label) label.textContent = savedTheme === 'dark' ? (savedLang === 'en' ? 'Light' : 'লাইট') :
                    (savedLang === 'en' ? 'Dark' : 'ডার্ক');
            }

            if (savedLang) {
                currentLang = savedLang;
                document.documentElement.setAttribute('data-lang', savedLang);
                const label = document.getElementById('langLabel');
                if (label) label.textContent = savedLang === 'en' ? 'EN' : 'বাংলা';
            }

            applyTranslations();

            // QR Code
            const canvas = document.getElementById('qrcode');
            if (canvas && typeof QRCode !== 'undefined') {
                try {
                    QRCode.toCanvas(canvas, 'PRINTFLOW:INV-2406', { width: 160, color: { dark: '#5b8aff',
                            light: '#121a2b' } });
                } catch (e) { /* fallback */ }
            }

            // Mobile menu
            const mBtn = document.getElementById('mobile-menu-btn');
            if (window.innerWidth <= 768) {
                mBtn.style.display = 'flex';
            }
            window.addEventListener('resize', function() {
                if (window.innerWidth <= 768) {
                    mBtn.style.display = 'flex';
                } else {
                    mBtn.style.display = 'none';
                    document.getElementById('sidebar').classList.remove('mobile-open');
                }
            });

            // Load data
            renderAll();
            loadInvoiceSettings();
            initCharts();
            populateCustomerDropdown('inv-customer');
            populateCustomerDropdown('qt-customer');
            populateCustomerDropdown('ch-customer');

            // Click outside sidebar on mobile
            document.addEventListener('click', function(e) {
                const sidebar = document.getElementById('sidebar');
                const menuBtn = document.getElementById('mobile-menu-btn');
                if (window.innerWidth <= 768 && sidebar.classList.contains('mobile-open')) {
                    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
                        sidebar.classList.remove('mobile-open');
                    }
                }
            });

            // Auth state listener
            auth.onAuthStateChanged(user => {
                if (user) {
                    console.log('✅ Logged in as:', user.email);
                    document.getElementById('wp-status').textContent = '● Connected';
                    document.getElementById('wp-status').style.color = 'var(--green)';
                } else {
                    console.log('🔐 Not logged in — using anonymous mode');
                    auth.signInAnonymously().catch(err => console.warn('Anon auth:', err));
                    document.getElementById('wp-status').textContent = '● Anonymous';
                    document.getElementById('wp-status').style.color = 'var(--amber)';
                }
            });

            console.log('🚀 PrintFlow ERP Pro v3.0 loaded!');
            console.log('📦 Theme:', currentTheme, '| Language:', currentLang);
            console.log('🔥 Firebase:', firebaseConfig.databaseURL);
        });

        // ─── KEYBOARD SHORTCUTS ──────────────────────────────────────
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && document.getElementById('inv-input') === document.activeElement) {
                verifyInvoice();
            }
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
            }
        });

        // ─── EXPOSE GLOBALLY ──────────────────────────────────────────
        window.navigate = navigate;
        window.toggleNav = toggleNav;
        window.toggleSidebar = toggleSidebar;
        window.toggleMobileSidebar = toggleMobileSidebar;
        window.toggleTheme = toggleTheme;
        window.toggleLanguage = toggleLanguage;
        window.openModal = openModal;
        window.closeModal = closeModal;
        window.addLineItem = addLineItem;
        window.removeLineItem = removeLineItem;
        window.updateLineItem = updateLineItem;
        window.updateTotals = updateTotals;
        window.saveInvoice = saveInvoice;
        window.editInvoice = editInvoice;
        window.deleteInvoice = deleteInvoice;
        window.shareInvoice = shareInvoice;
        window.printInvoice = printInvoice;
        window.shareWhatsApp = shareWhatsApp;
        window.verifyInvoice = verifyInvoice;
        window.switchVerify = switchVerify;
        window.simulateQRScan = simulateQRScan;
        window.renderStatement = renderStatement;
        window.renderInvoices = renderInvoices;
        window.renderQuotations = renderQuotations;
        window.renderChallans = renderChallans;
        window.renderCustomers = renderCustomers;
        window.renderProducts = renderProducts;
        window.renderCategories = renderCategories;
        window.saveCategory = saveCategory;
        window.editCategory = editCategory;
        window.deleteCategory = deleteCategory;
        window.populateCategoryParentDropdown = populateCategoryParentDropdown;
        window.renderStock = renderStock;
        window.renderTransactions = renderTransactions;
        window.renderPaymentMethods = renderPaymentMethods;
        window.renderTaxes = renderTaxes;
        window.saveQuotation = saveQuotation;
        window.editQuotation = editQuotation;
        window.deleteQuotation = deleteQuotation;
        window.saveChallan = saveChallan;
        window.editChallan = editChallan;
        window.deleteChallan = deleteChallan;
        window.saveCustomer = saveCustomer;
        window.editCustomer = editCustomer;
        window.deleteCustomer = deleteCustomer;
        window.saveProduct = saveProduct;
        window.editProduct = editProduct;
        window.deleteProduct = deleteProduct;
        window.saveTransaction = saveTransaction;
        window.txnBalance = txnBalance;
        window.savePaymentMethod = savePaymentMethod;
        window.editPaymentMethod = editPaymentMethod;
        window.deletePaymentMethod = deletePaymentMethod;
        window.saveTax = saveTax;
        window.editTax = editTax;
        window.deleteTax = deleteTax;
        window.saveInvoiceSettings = saveInvoiceSettings;
        window.changePassword = changePassword;
        window.populateCustomerDropdown = populateCustomerDropdown;
        window.onCustomerSelect = function() {
            const sel = document.getElementById('inv-customer');
            if (sel.value === 'new') {
                closeModal('createModal');
                document.getElementById('customerModal').classList.add('open');
                sel.value = '';
            }
        };
