const STORAGE_KEY = 'neupay_campus_db_v3';

const defaultDB = {
    student: {
        name: 'John Doe',
        studentId: '2026-10492',
        cardUid: 'CARD_88A12B',
        program: 'College of Informatics - BSIT',
        balance: 1450.00,
        isLocked: false
    },
    transactions: [
        {
            merchant: 'Main Canteen — Stall 3',
            terminal: 'POS-CANTEEN-01',
            type: 'Meal Purchase',
            time: 'Today, 12:15 PM',
            amount: -85.00
        },
        {
            merchant: 'University Bookstore',
            terminal: 'POS-BOOK-02',
            type: 'Supplies Purchase',
            time: 'Today, 10:30 AM',
            amount: -180.00
        },
        {
            merchant: 'Cashier Window 2 Top-up',
            terminal: 'CSH-WINDOW-02',
            type: 'Cash Reload',
            time: 'Today, 9:10 AM',
            amount: 1000.00
        }
    ]
};

function getDB() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDB));
        return JSON.parse(JSON.stringify(defaultDB));
    }
    return JSON.parse(raw);
}

function saveDB(db) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function formatPHP(val) {
    return '₱' + Math.abs(val).toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}