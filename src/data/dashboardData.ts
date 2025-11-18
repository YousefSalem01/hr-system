export const dashboardData = {
  welcomeSection: {
    title: "Hello, Mohamed 👋",
    subtitle: "Welcome to your HR management dashboard"
  },

  statsCards: [
    {
      label: "Total Employees",
      value: 124,
      change: "+5.2%",
      changeType: "increase" as const,
      icon: "mdi:account-group-outline"
    },
    {
      label: "Present Today",
      value: 118,
      change: "+2.1%",
      changeType: "increase" as const,
      icon: "mdi:account-check-outline"
    },
    {
      label: "Pending Leaves",
      value: 8,
      change: "-12.5%",
      changeType: "decrease" as const,
      icon: "mdi:calendar-clock-outline"
    },
    {
      label: "Monthly Payroll",
      value: "AED 125K",
      change: "+8.3%",
      changeType: "increase" as const,
      icon: "mdi:currency-usd"
    }
  ],

  departmentDistribution: {
    title: "Department Distribution",
    description: "Employee distribution by department",
    chartData: [
      { department: "Engineering", percentage: 45, color: "#4C8DFF" },
      { department: "Marketing", percentage: 20, color: "#3ECF8E" },
      { department: "Sales", percentage: 25, color: "#FFA940" },
      { department: "HR", percentage: 10, color: "#FF6D6D" }
    ]
  },

  recentActivities: {
    title: "Recent Activities",
    items: [
      { name: "Ahmed Maged", type: "Annual leave request", status: "Pending" as const },
      { name: "Mustafa Raffat", type: "Sick leave request", status: "Approved" as const },
      { name: "Sarah Medhat", type: "Sick leave request", status: "Approved" as const },
      { name: "Laila Noor", type: "Maternity leave request", status: "Rejected" as const },
      { name: "Ali Zidan", type: "Annual leave request", status: "Rejected" as const },
      { name: "Khaled Elmasry", type: "Study leave request", status: "Rejected" as const }
    ]
  },

  employeesTable: {
    title: "Employees",
    columns: ["Employee", "Role"],
    employees: [
      {
        name: "Olivia Rhye",
        username: "@olivia",
        role: "Product Designer",
        avatar: "https://ui-avatars.com/api/?name=Olivia+Rhye&background=E0E7FF&color=4338CA"
      },
      {
        name: "Phoenix Baker",
        username: "@phoenix",
        role: "Product Manager",
        avatar: "https://ui-avatars.com/api/?name=Phoenix+Baker&background=FEE2E2&color=991B1B"
      },
      {
        name: "Lana Steiner",
        username: "@lana",
        role: "Frontend Developer",
        avatar: "https://ui-avatars.com/api/?name=Lana+Steiner&background=DBEAFE&color=1E40AF"
      },
      {
        name: "Demi Wilkinson",
        username: "@demi",
        role: "Backend Developer",
        avatar: "https://ui-avatars.com/api/?name=Demi+Wilkinson&background=FEF3C7&color=92400E"
      },
      {
        name: "Candice Wu",
        username: "@candice",
        role: "Fullstack Developer",
        avatar: "https://ui-avatars.com/api/?name=Candice+Wu&background=FCE7F3&color=831843"
      },
      {
        name: "Natali Craig",
        username: "@natali",
        role: "UX Designer",
        avatar: "https://ui-avatars.com/api/?name=Natali+Craig&background=D1FAE5&color=065F46"
      }
    ]
  }
};

export type DashboardData = typeof dashboardData;

