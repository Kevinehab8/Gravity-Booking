// Portfolio Demo Data Seeder (shared between index1.html and dashboard.html)
(function () {
  function buildDemoUsers() {
    const now = new Date().toISOString();
    return {
      admin: {
        username: "admin",
        password: "1234",
        role: "Team Leader",
        createdAt: now,
        createdBy: "System"
      },
      sara: {
        username: "sara",
        password: "1234",
        role: "Team Leader",
        createdAt: now,
        createdBy: "admin"
      },
      mentor: {
        username: "mentor",
        password: "1234",
        role: "Mentor",
        createdAt: now,
        createdBy: "admin"
      },
      omar: {
        username: "omar",
        password: "1234",
        role: "Mentor",
        createdAt: now,
        createdBy: "sara"
      }
    };
  }

  function buildDemoDashboardData() {
    const now = Date.now();
    const hour = 60 * 60 * 1000;
    const day = 24 * hour;

    const sampleLogs = [
      // Today
      { offset: 0.4 * hour, username: "admin", customerName: "Youssef Group", code: "GC-101", phone: "01012345678", BB: true, L: true, M: false, Locker: true, timeType: "1HR", timeSlot: "2 To 3" },
      { offset: 0.9 * hour, username: "mentor", customerName: "Nour Family", code: "GC-102", phone: "01122334455", BB: false, L: true, M: true, Locker: false, timeType: "30M", timeSlot: "1:30 To 2" },
      { offset: 1.3 * hour, username: "mentor", customerName: "Karim Squad", code: "NP", phone: "01234567890", BB: true, L: false, M: true, Locker: true, timeType: "1HR", timeSlot: "3 To 4" },
      { offset: 1.8 * hour, username: "omar", customerName: "Salma Birthday", code: "GC-104", phone: "01099887766", BB: true, L: true, M: true, Locker: true, timeType: "1HR", timeSlot: "4 To 5" },
      { offset: 2.2 * hour, username: "sara", customerName: "Tarek Team", code: "GC-105", phone: "01555667788", BB: false, L: true, M: false, Locker: true, timeType: "30M", timeSlot: "12:30 To 1" },
      { offset: 2.7 * hour, username: "mentor", customerName: "Hana Kids", code: "GC-106", phone: "01033445566", BB: true, L: false, M: false, Locker: false, timeType: "30M", timeSlot: "12 To 12:30" },
      { offset: 3.1 * hour, username: "omar", customerName: "Ali Friends", code: "NP", phone: "01144556677", BB: false, L: false, M: true, Locker: true, timeType: "1HR", timeSlot: "12 To 1" },
      { offset: 3.6 * hour, username: "admin", customerName: "Mona Group", code: "GC-108", phone: "01277889900", BB: true, L: true, M: false, Locker: false, timeType: "30M", timeSlot: "11:30 To 12" },
      // Yesterday
      { offset: day + 1 * hour, username: "sara", customerName: "Ziad Club", code: "GC-091", phone: "01011223344", BB: true, L: true, M: true, Locker: true, timeType: "1HR", timeSlot: "5 To 6" },
      { offset: day + 2 * hour, username: "mentor", customerName: "Laila Party", code: "GC-092", phone: "01199881122", BB: true, L: false, M: true, Locker: false, timeType: "30M", timeSlot: "4 To 4:30" },
      { offset: day + 3 * hour, username: "omar", customerName: "Hassan Crew", code: "GC-093", phone: "01266554433", BB: false, L: true, M: true, Locker: true, timeType: "1HR", timeSlot: "6 To 7" },
      { offset: day + 4 * hour, username: "admin", customerName: "Farida Group", code: "GC-094", phone: "01512349876", BB: true, L: true, M: false, Locker: true, timeType: "30M", timeSlot: "3:30 To 4" },
      { offset: day + 5 * hour, username: "omar", customerName: "Mostafa Kids", code: "NP", phone: "01087654321", BB: true, L: false, M: false, Locker: false, timeType: "30M", timeSlot: "2:30 To 3" },
      { offset: day + 6 * hour, username: "sara", customerName: "Dina Family", code: "GC-096", phone: "01123456789", BB: false, L: true, M: true, Locker: true, timeType: "1HR", timeSlot: "7 To 8" }
    ];

    const roles = {
      admin: "Team Leader",
      sara: "Team Leader",
      mentor: "Mentor",
      omar: "Mentor"
    };

    const loginCounts = {
      admin: 4,
      sara: 3,
      mentor: 5,
      omar: 4
    };

    const accounts = {};
    const logs = [];

    sampleLogs
      .slice()
      .reverse()
      .forEach((item, idx) => {
        const ts = new Date(now - item.offset).toISOString();
        const u = item.username;
        if (!accounts[u]) {
          accounts[u] = {
            username: u,
            role: roles[u] || "Mentor",
            loginCount: loginCounts[u] || 1,
            firstLogin: ts,
            lastLogin: ts,
            BB: 0,
            L: 0,
            M: 0,
            Locker: 0,
            "30M": 0,
            "1HR": 0,
            braceletsPrinted: 0
          };
        }

        const acc = accounts[u];
        if (ts > acc.lastLogin) acc.lastLogin = ts;
        acc.braceletsPrinted += 1;
        if (item.BB) acc.BB += 1;
        if (item.L) acc.L += 1;
        if (item.M) acc.M += 1;
        if (item.Locker) acc.Locker += 1;
        if (item.timeType === "30M") acc["30M"] += 1;
        if (item.timeType === "1HR") acc["1HR"] += 1;

        logs.push({
          id: `demo-${idx + 1}`,
          timestamp: ts,
          username: u,
          customerName: item.customerName,
          code: item.code,
          phone: item.phone,
          BB: item.BB,
          L: item.L,
          M: item.M,
          Locker: item.Locker,
          timeType: item.timeType,
          timeSlot: item.timeSlot
        });
      });

    return { accounts, logs };
  }

  window.seedDemoData = function (force) {
    const alreadySeeded = localStorage.getItem("gravity_demo_initialized") === "true";
    if (!force && alreadySeeded) {
      return;
    }

    const demoUsers = buildDemoUsers();
    let existingUsers = {};
    try {
      existingUsers = JSON.parse(localStorage.getItem("gravity_users")) || {};
    } catch {
      existingUsers = {};
    }

    const mergedUsers = force ? demoUsers : Object.assign({}, demoUsers, existingUsers);
    localStorage.setItem("gravity_users", JSON.stringify(mergedUsers));

    let existingDashboard = null;
    try {
      existingDashboard = JSON.parse(localStorage.getItem("gravity_dashboard_data"));
    } catch {
      existingDashboard = null;
    }

    const hasExistingData =
      existingDashboard &&
      existingDashboard.accounts &&
      Object.keys(existingDashboard.accounts).length > 0;

    if (force || !hasExistingData) {
      localStorage.setItem("gravity_dashboard_data", JSON.stringify(buildDemoDashboardData()));
    }

    localStorage.setItem("gravity_demo_initialized", "true");
  };
})();
