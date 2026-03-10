/**
 * Al-Amin Data Storage File
 * This file serves as a permanent backup for your system data.
 * Even if the browser clears its cache, you can restore your data from here.
 */

window.edu_initial_data = {
    students: [
        { id: 999, name: 'طالب تجريبي (تأكيد الحفظ)', phone: '01000000000', grade: 301, groupId: 1, qrCode: 'TEST999', points: 100, joinDate: new Date().toISOString() }
    ],
    attendance: [],
    exams: [],
    scores: [],
    expenses: [],
    handouts: [],
    studentHandouts: [],
    materials: [],
    quizzes: [],
    rewards: [],
    payments: [],
    waQueue: [],
    groups: [
        { id: 1, name: 'المجموعة التجريبية', time: '10:00 AM', grade: 301 }
    ],

    // System Settings
    gradesList: [
        { id: 101, name: 'الأول الابتدائي', icon: 'fa-child' },
        { id: 102, name: 'الثاني الابتدائي', icon: 'fa-child' },
        { id: 103, name: 'الثالث الابتدائي', icon: 'fa-child' },
        { id: 104, name: 'الرابع الابتدائي', icon: 'fa-book-open' },
        { id: 105, name: 'الخامس الابتدائي', icon: 'fa-book-open' },
        { id: 106, name: 'السادس الابتدائي', icon: 'fa-book-open' },
        { id: 201, name: 'الأول الإعدادي', icon: 'fa-user-graduate' },
        { id: 202, name: 'الثاني الإعدادي', icon: 'fa-user-graduate' },
        { id: 203, name: 'الثالث الإعدادي', icon: 'fa-user-graduate' },
        { id: 301, name: 'الأول الثانوي', icon: 'fa-university' },
        { id: 302, name: 'الثاني الثانوي', icon: 'fa-flask' },
        { id: 303, name: 'الثالث الثانوي', icon: 'fa-graduation-cap' }
    ]
};
