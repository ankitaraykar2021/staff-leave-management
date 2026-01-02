export const MOCK_DB = {
  departments: [
    { id: 1, name: 'Computer Science' },
    { id: 2, name: 'Information Technology' }
  ],

  users: [
    {
      id: 1,
      role: 'HOD',
      name: 'Ankita Rayakar',
      username: 'hod_araykar',
      password: '123456',
      email: 'hod@neo.com',
      departmentId: 1
    },
    {
      id: 2,
      role: 'STAFF',
      name: 'Marty',
      username: 'staff_marty',
      password: '123456',
      email: 'staff@neo.com',
      departmentId: 1
    },
    {
      id: 3,
      role: 'HOD',
      name: 'Bob Deno',
      username: 'hod_bob',
      password: '123456',
      email: 'hodbob@neo.com',
      departmentId: 2
    },
    {
      id: 4,
      role: 'STAFF',
      name: 'Luis Lara',
      username: 'staff_luis',
      password: '123456',
      email: 'lara@neo.com',
      departmentId: 2
    },
  ],

  leaves: [
     {
      "id": 1,
      "staffId": 2,
      "fromDate": "2026-01-01",
      "toDate": "2026-01-10",
      "reason": "Personal",
      "status": "PENDING"
    },
     {
      "id": 2,
      "staffId": 4,
      "fromDate": "2026-01-01",
      "toDate": "2026-01-10",
      "reason": "Personal",
      "status": "Approved"
    }
  ]
};