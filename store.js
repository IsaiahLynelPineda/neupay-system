const STORAGE_KEY = 'neupay_campus_db_v4';

const defaultDB = {
    activeCardUid: 'CARD_88A12B',
    students: {
        'CARD_88A12B': {
            name: 'John Doe',
            studentId: '2026-10492',
            cardUid: 'CARD_88A12B',
            program: 'College of Informatics - BSIT',
            pin: '1234',
            balance: 1450.00,
            dailyLimit: 500,
            vault1: 200,
            vault2: 150,
            isLocked: false
        },
        'CARD_44F90E': {
            name: 'Maria Santos',
            studentId: '2026-10815',
            cardUid: 'CARD_44F90E',
            program: 'College of Accountancy - BSA',
            pin: '1234',
            balance: 2120.00,
            dailyLimit: 600,
            vault1: 350,
            vault2: 100,
            isLocked: false
        },
        'CARD_71C39D': {
            name: 'Alex Reyes',
            studentId: '2026-11204',
            cardUid: 'CARD_71C39D',
            program: 'College of Engineering - BSCE',
            pin: '1234',
            balance: 320.00,
            dailyLimit: 300,
            vault1: 100,
            vault2: 50,
            isLocked: false
        }
    },
    transactions: [
        {
            cardUid: 'CARD_88A12B',
            studentName: 'John Doe',
            merchant: 'Main Canteen — Stall 3',
            terminal: 'POS-CANTEEN-01',
            type: 'Meal Purchase',
            time: 'Today, 12:15 PM',
            amount: -85.00
        },
        {
            cardUid: 'CARD_88A12B',
            studentName: 'John Doe',
            merchant: 'University Bookstore',
            terminal: 'POS-BOOK-02',
            type: 'Supplies Purchase',
            time: 'Today, 10:30 AM',
            amount: -180.00
        },
        {
            cardUid: 'CARD_88A12B',
            studentName: 'John Doe',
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

function getActiveStudent(db) {
    return db.students[db.activeCardUid] || db.students['CARD_88A12B'];
}

function getTodaySpent(db, cardUid) {
    return db.transactions
        .filter(t => t.cardUid === cardUid && t.amount < 0 && t.type !== 'Auto-Stash')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
}

function formatPHP(val) {
    return '₱' + Math.abs(val).toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function playTapSound(success = true) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = success ? 'sine' : 'sawtooth';
        osc.frequency.setValueAtTime(success ? 880 : 220, ctx.currentTime);
        if (success) osc.frequency.setValueAtTime(1320, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
    } catch (e) {}
}