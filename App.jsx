import React, { useState, useRef, useEffect } from 'react';
import {
  Users, MapPin, PhoneCall, TrendingUp, Camera, Calendar, Plus,
  Search, Filter, CheckCircle, Clock, Award,
  Navigation, DollarSign, UserPlus, Eye, FileText, Check, X, RefreshCw, Briefcase, Tag,
  Lock, Unlock, Download, ShieldCheck, Trash2, Edit3, LogOut, Key, User, CheckSquare, ArrowRight, CalendarDays, Bus, ShieldAlert, MessageSquare, FileSpreadsheet, Printer
} from 'lucide-react';

const INITIAL_EMPLOYEES = [
  { id: 'USR-EMP-101', pass: '1011', name: 'Rohan Sharma', designation: 'Senior Sales Executive', phone: '9820012345', joiningDate: '2025-04-10', totalLeaves: 30, usedLeaves: 4, territory: 'Mumbai Metropolitan Region', target: 800000, achieved: 640000, primaryVertical: 'USR POWER LUBE', failedAttempts: 0, isBlocked: false },
  { id: 'USR-EMP-102', pass: '1022', name: 'Amit Kumar', designation: 'Area Sales Manager', phone: '9821123456', joiningDate: '2025-06-15', totalLeaves: 30, usedLeaves: 2, territory: 'Pune & PCMC Cluster', target: 650000, achieved: 580000, primaryVertical: 'TURBO OIL', failedAttempts: 0, isBlocked: false }
];

const INITIAL_ATTENDANCE = [
  { id: 'ATT-1', empId: 'USR-EMP-101', empName: 'Rohan Sharma', date: '2026-11-02', checkInTime: '09:15 AM', status: 'Present', location: 'Mumbai HQ Hub' }
];

const INITIAL_LEAVES = [
  { id: 'LEV-1', empId: 'USR-EMP-101', empName: 'Rohan Sharma', leaveType: 'Casual Leave (CL)', fromDate: '2026-11-10', toDate: '2026-11-11', reason: 'Family Function in Mumbai', status: 'Approved' }
];

const INITIAL_DAILY_TRAVEL = [
  { id: 'DTRV-1', empId: 'USR-EMP-101', empName: 'Rohan Sharma', date: '2026-11-01', mode: 'Company Two-Wheeler', km: 45, amount: 350, route: 'Andheri to Thane Dealer Route', purpose: 'Primary dealer network expansion & stock inspection', remarks: 'Visited 4 major retail points successfully.', weekCycle: 'Nov 01 - Nov 07, 2026', status: 'Submitted Weekly' }
];

const INITIAL_TRAVEL_CLAIMS = [
  { id: 'TRV-101', empId: 'USR-EMP-101', empName: 'Rohan Sharma', weekRange: 'Nov 01 - Nov 07, 2026', totalKm: 100, totalAmount: 800, purpose: 'Mumbai & Thane Dealer Route Visits', status: 'Approved' }
];

const INITIAL_LEADS = [
  {
    id: 'LD-101',
    clientName: 'Sahyadri Auto Spares & Lubricants',
    clientType: 'Super Distributor / Super Stockist',
    contactPerson: 'Suresh Patil',
    phone: '9820012345',
    place: 'Vashi Turbhe Road, Navi Mumbai',
    status: 'Hot',
    stage: 'Negotiation',
    estimatedValue: 180000,
    investmentAmount: 1500000,
    assignedToId: 'USR-EMP-102',
    assignedToName: 'Amit Kumar',
    vertical: 'USR POWER LUBE',
    nextFollowup: '2026-11-05',
    remark: 'High interest in bulk synthetic engine oil dealership setup.'
  }
];

const INITIAL_DCR = [
  {
    id: 'DCR-501',
    empId: 'USR-EMP-102',
    empName: 'Amit Kumar',
    vertical: 'TURBO OIL',
    clientName: 'Pune Logistics & Fleet Services',
    clientType: 'C&FA / Fleet Institutional',
    place: 'Hinjewadi',
    phone: '9821123456',
    visitTime: '10:30 AM',
    callType: 'Field Visit',
    outcome: 'Order Confirmed',
    notes: 'Finalized annual supply contract for heavy-duty commercial fleet.',
    investmentAmount: 300000,
    nextDate: '2026-11-10',
    lat: '18.5204 N',
    lng: '73.8567 E',
    address: 'Hinjewadi Phase 1, Pune',
    photoVerified: true,
    photoUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80',
    timestampTag: '02/11/2026, 10:30:15 am',
    remark: 'Client agreed to advance payment terms & signed initial paperwork.'
  }
];

const INITIAL_AGREEMENTS = [
  {
    id: 'AGR-2026-01',
    distributorName: 'Sahyadri Auto Spares & Lubricants',
    constitution: 'Proprietorship',
    proprietorName: 'Suresh Patil',
    phone: '9820012345',
    address: 'Vashi Turbhe Road, Navi Mumbai, Maharashtra - 400703',
    immovableProperties: 'Commercial Shop No 12, Vashi Market',
    sisterConcernName: 'Patil Enterprises',
    sisterTurnover: '50 Lakhs',
    adminStaffCount: '2',
    salesStaffCount: '4',
    techStaffCount: '1',
    gstn: '27AAAAA0000A1Z5',
    transportCompany: 'VRL Logistics Ltd, Mumbai',
    railwayStation: 'Vashi Railway Station',
    territory: 'Navi Mumbai & Thane Region',
    investmentAutomotive: 1000000,
    investmentFourStroke: 200000,
    investmentPassenger: 150000,
    investmentHeavyDuty: 100000,
    investmentLcvHcv: 50000,
    totalInvestment: 1500000,
    submittedBy: 'Amit Kumar [USR-EMP-102]',
    submittedEmpId: 'USR-EMP-102',
    date: '2026-11-02',
    status: 'Approved & Signed'
  }
];

const loadSavedData = (key, defaultData) => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return defaultData;
    const parsed = JSON.parse(saved);
    if (key === 'usr_employees') {
      const existingIds = new Set(parsed.map((e) => e.id));
      const newDefaults = defaultData.filter((e) => !existingIds.has(e.id));
      return [...parsed, ...newDefaults];
    }
    return parsed;
  } catch (e) {
    return defaultData;
  }
};

const getInitialAuth = (key) => {
  try {
    const authTime = localStorage.getItem('usr_auth_time');
    const role = localStorage.getItem('usr_auth_role');
    if (!role || !authTime) return key === 'role' ? null : '';

    const hoursElapsed = (Date.now() - Number(authTime)) / (1000 * 60 * 60);
    if (hoursElapsed > 12) {
      localStorage.removeItem('usr_auth_role');
      localStorage.removeItem('usr_logged_emp_id');
      localStorage.removeItem('usr_auth_time');
      return key === 'role' ? null : '';
    }
    return key === 'role' ? role : (localStorage.getItem('usr_logged_emp_id') || '');
  } catch (e) {
    return key === 'role' ? null : '';
  }
};

const formatINR = (num) => '₹' + (Number(num) || 0).toLocaleString('en-IN');

export default function App() {
  const [authRole, setAuthRole] = useState(() => getInitialAuth('role'));
  const [loggedEmpId, setLoggedEmpId] = useState(() => getInitialAuth('empId'));

  const [loginType, setLoginType] = useState('employee');
  const [loginIdInput, setLoginIdInput] = useState('');
  const [loginPassInput, setLoginPassInput] = useState('');

  const [captchaCode, setCaptchaCode] = useState('4829');
  const [captchaInput, setCaptchaInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  const [employees, setEmployees] = useState(() => loadSavedData('usr_employees', INITIAL_EMPLOYEES));
  const [attendanceList, setAttendanceList] = useState(() => loadSavedData('usr_attendance', INITIAL_ATTENDANCE));
  const [leaveList, setLeaveList] = useState(() => loadSavedData('usr_leaves', INITIAL_LEAVES));
  const [dailyTravelList, setDailyTravelList] = useState(() => loadSavedData('usr_daily_travel', INITIAL_DAILY_TRAVEL));
  const [travelClaims, setTravelClaims] = useState(() => loadSavedData('usr_travel_claims', INITIAL_TRAVEL_CLAIMS));
  const [leads, setLeads] = useState(() => loadSavedData('usr_leads', INITIAL_LEADS));
  const [dcrs, setDcrs] = useState(() => loadSavedData('usr_dcrs', INITIAL_DCR));
  const [agreements, setAgreements] = useState(() => loadSavedData('usr_agreements', INITIAL_AGREEMENTS));

  useEffect(() => { localStorage.setItem('usr_employees', JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem('usr_attendance', JSON.stringify(attendanceList)); }, [attendanceList]);
  useEffect(() => { localStorage.setItem('usr_leaves', JSON.stringify(leaveList)); }, [leaveList]);
  useEffect(() => { localStorage.setItem('usr_daily_travel', JSON.stringify(dailyTravelList)); }, [dailyTravelList]);
  useEffect(() => { localStorage.setItem('usr_travel_claims', JSON.stringify(travelClaims)); }, [travelClaims]);
  useEffect(() => { localStorage.setItem('usr_leads', JSON.stringify(leads)); }, [leads]);
  useEffect(() => { localStorage.setItem('usr_dcrs', JSON.stringify(dcrs)); }, [dcrs]);
  useEffect(() => { localStorage.setItem('usr_agreements', JSON.stringify(agreements)); }, [agreements]);

  useEffect(() => {
    if (authRole) {
      localStorage.setItem('usr_auth_role', authRole);
      localStorage.setItem('usr_logged_emp_id', loggedEmpId);
      if (!localStorage.getItem('usr_auth_time')) {
        localStorage.setItem('usr_auth_time', Date.now().toString());
      }
    } else {
      localStorage.removeItem('usr_auth_role');
      localStorage.removeItem('usr_logged_emp_id');
      localStorage.removeItem('usr_auth_time');
    }
  }, [authRole, loggedEmpId]);

  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isDcrModalOpen, setIsDcrModalOpen] = useState(false);
  const [isDailyTravelModalOpen, setIsDailyTravelModalOpen] = useState(false);
  const [isAddEmpModalOpen, setIsAddEmpModalOpen] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isAgreementModalOpen, setIsAgreementModalOpen] = useState(false);
  const [viewAgreementDetail, setViewAgreementDetail] = useState(null);

  const [editingEmpModal, setEditingEmpModal] = useState(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [editProfileModal, setEditProfileModal] = useState(null);

  const [newAgreement, setNewAgreement] = useState({
    distributorName: '',
    constitution: 'Proprietorship',
    proprietorName: '',
    proprietorAddress: '',
    phone: '',
    immovableProperties: '',
    sisterConcernName: '',
    sisterAddress: '',
    sisterBusiness: '',
    sisterTurnover: '',
    adminStaffCount: '2',
    salesStaffCount: '4',
    techStaffCount: '1',
    gstn: '',
    transportCompany: '',
    railwayStation: '',
    officeSpaceSqFt: '500',
    godownSpaceSqFt: '1000',
    showroomAddress: '',
    territory: '',
    investmentAutomotive: '1000000',
    investmentFourStroke: '200000',
    investmentPassenger: '150000',
    investmentHeavyDuty: '100000',
    investmentLcvHcv: '50000'
  });

  const calculatedTotalInvestment =
    (Number(newAgreement.investmentAutomotive) || 0) +
    (Number(newAgreement.investmentFourStroke) || 0) +
    (Number(newAgreement.investmentPassenger) || 0) +
    (Number(newAgreement.investmentHeavyDuty) || 0) +
    (Number(newAgreement.investmentLcvHcv) || 0);

  const [newLead, setNewLead] = useState({
    clientName: '',
    clientType: 'Distributor',
    contactPerson: '',
    phone: '',
    place: '',
    status: 'Hot',
    stage: 'Contacted',
    investmentAmount: '',
    assignedToId: 'USR-EMP-101',
    vertical: 'USR POWER LUBE',
    nextFollowup: new Date().toISOString().split('T')[0],
    remark: ''
  });

  const [newDcr, setNewDcr] = useState({
    empId: 'USR-EMP-101',
    clientName: '',
    clientType: 'Dealer',
    place: '',
    phone: '',
    vertical: 'USR POWER LUBE',
    callType: 'Field Visit',
    outcome: 'Order Confirmed',
    notes: '',
    investmentAmount: '',
    nextDate: new Date().toISOString().split('T')[0],
    lat: '19.0760 N',
    lng: '72.8777 E',
    address: 'Andheri West, Mumbai',
    photoVerified: false,
    photoUrl: null,
    timestampTag: '',
    remark: ''
  });

  const [newDailyTravel, setNewDailyTravel] = useState({
    date: new Date().toISOString().split('T')[0],
    mode: 'Company Two-Wheeler',
    km: '',
    amount: '',
    route: '',
    purpose: '',
    remarks: '',
    weekCycle: 'Nov 01 - Nov 07, 2026'
  });

  const [newEmp, setNewEmp] = useState({
    id: '', pass: '', name: '', designation: 'Sales Executive', phone: '', joiningDate: new Date().toISOString().split('T')[0], totalLeaves: 30, territory: 'Mumbai Suburban Division', target: '500000', primaryVertical: 'USR POWER LUBE'
  });

  const [newLeave, setNewLeave] = useState({
    leaveType: 'Earned Leave (EL) / Privilege Leave (PL)',
    fromDate: '',
    toDate: '',
    reason: ''
  });

  const [capturingGpsPhoto, setCapturingGpsPhoto] = useState(false);
  const fileInputRef = useRef(null);

  const currentEmp = employees.find((e) => e.id === loggedEmpId) || employees[0];

  const refreshCaptcha = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000).toString();
    setCaptchaCode(randomNum);
    setCaptchaInput('');
  };

  const handleEmployeeLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    if (captchaInput.trim() !== captchaCode) {
      setLoginError('Invalid CAPTCHA code! Please re-enter.');
      refreshCaptcha();
      return;
    }
    const foundEmp = employees.find((emp) => emp.id.trim().toUpperCase() === loginIdInput.trim().toUpperCase());
    if (!foundEmp) {
      setLoginError('Employee ID not found!');
      refreshCaptcha();
      return;
    }
    if (foundEmp.isBlocked) {
      setLoginError('Account is BLOCKED due to failed attempts! Contact Admin.');
      return;
    }
    if (foundEmp.pass === loginPassInput.trim()) {
      setEmployees(employees.map((emp) => (emp.id === foundEmp.id ? { ...emp, failedAttempts: 0 } : emp)));
      setAuthRole('employee');
      setLoggedEmpId(foundEmp.id);
      localStorage.setItem('usr_auth_time', Date.now().toString());
      setLoginIdInput('');
      setLoginPassInput('');
      setCaptchaInput('');
      setActiveTab('dashboard');
    } else {
      const updatedAttempts = (foundEmp.failedAttempts || 0) + 1;
      const isNowBlocked = updatedAttempts >= 6;
      setEmployees(employees.map((emp) => (emp.id === foundEmp.id ? { ...emp, failedAttempts: updatedAttempts, isBlocked: isNowBlocked } : emp)));
      if (isNowBlocked) {
        setLoginError('Account BLOCKED! You exceeded 6 incorrect password attempts.');
      } else {
        setLoginError(`Incorrect Password! Attempt ${updatedAttempts} of 6.`);
      }
      refreshCaptcha();
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    if (captchaInput.trim() !== captchaCode) {
      setLoginError('Invalid CAPTCHA code! Please re-enter.');
      refreshCaptcha();
      return;
    }
    if (loginPassInput === '70212@Usrpowermhadmin') {
      setAuthRole('admin');
      localStorage.setItem('usr_auth_time', Date.now().toString());
      setLoginPassInput('');
      setCaptchaInput('');
      setActiveTab('admin-manage');
    } else {
      setLoginError('Invalid Admin Password!');
      refreshCaptcha();
    }
  };

  const handleLogout = () => {
    setAuthRole(null);
    setLoggedEmpId('');
    localStorage.removeItem('usr_auth_role');
    localStorage.removeItem('usr_logged_emp_id');
    localStorage.removeItem('usr_auth_time');
    refreshCaptcha();
  };

  const handleDeleteEmployee = (empId) => {
    if (window.confirm(`Are you sure you want to delete employee ID: ${empId}?`)) {
      setEmployees(employees.filter((e) => e.id !== empId));
    }
  };

  const handleSaveEmployeeCredentials = (e) => {
    e.preventDefault();
    if (!editingEmpModal) return;
    setEmployees(employees.map((emp) => (emp.id === editingEmpModal.id ? { ...emp, pass: newPasswordInput, isBlocked: false, failedAttempts: 0 } : emp)));
    setEditingEmpModal(null);
    setNewPasswordInput('');
  };

  const handleSaveEmployeeProfile = (e) => {
    e.preventDefault();
    if (!editProfileModal) return;
    setEmployees(employees.map((emp) => (emp.id === editProfileModal.id ? { ...editProfileModal } : emp)));
    setEditProfileModal(null);
  };

  const handleAgreementSubmit = (e) => {
    e.preventDefault();
    const createdAgreement = {
      id: `AGR-2026-${Math.floor(Math.random() * 900 + 100)}`,
      ...newAgreement,
      address: newAgreement.proprietorAddress || newAgreement.showroomAddress || 'Maharashtra',
      totalInvestment: calculatedTotalInvestment,
      submittedBy: `${currentEmp.name} [${currentEmp.id}]`,
      submittedEmpId: currentEmp.id,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    };
    setAgreements([createdAgreement, ...agreements]);
    setIsAgreementModalOpen(false);
  };

  const handleApproveAgreement = (agrId) => {
    setAgreements(agreements.map((a) => (a.id === agrId ? { ...a, status: 'Approved & Signed' } : a)));
  };

  const handleLeaveAction = (leaveId, status) => {
    setLeaveList(leaveList.map((l) => (l.id === leaveId ? { ...l, status } : l)));
  };

  const handleTravelAction = (claimId, status) => {
    setTravelClaims(travelClaims.map((t) => (t.id === claimId ? { ...t, status } : t)));
  };

  const markTodayAttendance = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const alreadyMarked = attendanceList.some((a) => a.empId === currentEmp.id && a.date === todayStr);
    if (alreadyMarked) {
      alert('Attendance for today is already marked!');
      return;
    }
    const newAtt = {
      id: `ATT-${Date.now()}`,
      empId: currentEmp.id,
      empName: currentEmp.name,
      date: todayStr,
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Present',
      location: currentEmp.territory
    };
    setAttendanceList([newAtt, ...attendanceList]);
  };

  const handleApplyLeave = (e) => {
    e.preventDefault();
    const createdLeave = {
      id: `LEV-${Date.now()}`,
      empId: currentEmp.id,
      empName: currentEmp.name,
      ...newLeave,
      status: 'Pending'
    };
    setLeaveList([createdLeave, ...leaveList]);
    setIsLeaveModalOpen(false);
    setNewLeave({ leaveType: 'Earned Leave (EL) / Privilege Leave (PL)', fromDate: '', toDate: '', reason: '' });
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const empIdFormatted = (newEmp.id || `USR-EMP-${Math.floor(Math.random() * 900 + 100)}`).trim().toUpperCase();
    const createdEmp = {
      id: empIdFormatted,
      pass: newEmp.pass.trim() || '1234',
      name: newEmp.name.trim(),
      designation: newEmp.designation || 'Sales Executive',
      phone: newEmp.phone || '9820012345',
      joiningDate: newEmp.joiningDate,
      totalLeaves: Number(newEmp.totalLeaves) || 30,
      usedLeaves: 0,
      territory: newEmp.territory,
      target: Number(newEmp.target) || 500000,
      achieved: 0,
      primaryVertical: newEmp.primaryVertical,
      failedAttempts: 0,
      isBlocked: false
    };
    setEmployees((prev) => [...prev, createdEmp]);
    setIsAddEmpModalOpen(false);
    setNewEmp({ id: '', pass: '', name: '', designation: 'Sales Executive', phone: '', joiningDate: new Date().toISOString().split('T')[0], totalLeaves: 30, territory: 'Mumbai Suburban Division', target: '500000', primaryVertical: 'USR POWER LUBE' });
  };

  const captureRealGpsPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCapturingGpsPhoto(true);
    const currentDateTime = new Date().toLocaleString();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4) + ' N';
          const lng = position.coords.longitude.toFixed(4) + ' E';
          const reader = new FileReader();
          reader.onloadend = () => {
            setNewDcr((prev) => ({
              ...prev,
              lat,
              lng,
              address: `GPS Verified Location (Lat: ${lat}, Lng: ${lng})`,
              photoVerified: true,
              photoUrl: reader.result,
              timestampTag: currentDateTime
            }));
            setCapturingGpsPhoto(false);
          };
          reader.readAsDataURL(file);
        },
        () => {
          const reader = new FileReader();
          reader.onloadend = () => {
            setNewDcr((prev) => ({
              ...prev,
              lat: '19.0760 N',
              lng: '72.8777 E',
              address: 'Mumbai HQ Hub (Default Fallback)',
              photoVerified: true,
              photoUrl: reader.result,
              timestampTag: currentDateTime
            }));
            setCapturingGpsPhoto(false);
          };
          reader.readAsDataURL(file);
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    } else {
      setCapturingGpsPhoto(false);
      alert('Geolocation is not supported by your device browser.');
    }
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    const assignedId = authRole === 'admin' ? newLead.assignedToId : currentEmp.id;
    const empObj = employees.find((emp) => emp.id === assignedId);
    const createdLead = {
      ...newLead,
      assignedToId: assignedId,
      assignedToName: empObj ? empObj.name : currentEmp.name,
      vertical: authRole === 'admin' ? newLead.vertical : currentEmp.primaryVertical,
      id: `LD-${Math.floor(Math.random() * 900 + 100)}`,
      lastFollowup: new Date().toISOString().split('T')[0],
      investmentAmount: Number(newLead.investmentAmount) || 0,
      estimatedValue: Number(newLead.investmentAmount) || 0
    };
    setLeads([createdLead, ...leads]);
    setIsLeadModalOpen(false);
    setNewLead({ clientName: '', clientType: 'Distributor', contactPerson: '', phone: '', place: '', status: 'Hot', stage: 'Contacted', investmentAmount: '', assignedToId: 'USR-EMP-101', vertical: 'USR POWER LUBE', nextFollowup: new Date().toISOString().split('T')[0], remark: '' });
  };

  const handleAddDcr = (e) => {
    e.preventDefault();
    if (!newDcr.photoVerified || !newDcr.photoUrl) {
      alert('Mandatory Error: Live Mobile Camera GPS Photo Audit is required before submitting DCR!');
      return;
    }
    const targetId = authRole === 'admin' ? newDcr.empId : currentEmp.id;
    const empObj = employees.find((emp) => emp.id === targetId);
    const createdDcr = {
      ...newDcr,
      empId: targetId,
      empName: empObj ? empObj.name : currentEmp.name,
      vertical: authRole === 'admin' ? newDcr.vertical : currentEmp.primaryVertical,
      id: `DCR-${Math.floor(Math.random() * 900 + 100)}`,
      visitTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      investmentAmount: Number(newDcr.investmentAmount) || 0
    };
    setDcrs([createdDcr, ...dcrs]);
    setIsDcrModalOpen(false);
    setNewDcr({ empId: 'USR-EMP-101', clientName: '', clientType: 'Dealer', place: '', phone: '', vertical: 'USR POWER LUBE', callType: 'Field Visit', outcome: 'Order Confirmed', notes: '', investmentAmount: '', nextDate: new Date().toISOString().split('T')[0], lat: '19.0760 N', lng: '72.8777 E', address: 'Andheri West, Mumbai', photoVerified: false, photoUrl: null, timestampTag: '', remark: '' });
  };

  const handleAddDailyTravel = (e) => {
    e.preventDefault();
    const createdLog = {
      id: `DTRV-${Date.now()}`,
      empId: currentEmp.id,
      empName: currentEmp.name,
      ...newDailyTravel,
      km: Number(newDailyTravel.km) || 0,
      amount: Number(newDailyTravel.amount) || 0,
      status: 'Pending Submit'
    };
    setDailyTravelList([createdLog, ...dailyTravelList]);
    setIsDailyTravelModalOpen(false);
    setNewDailyTravel({ date: new Date().toISOString().split('T')[0], mode: 'Company Two-Wheeler', km: '', amount: '', route: '', purpose: '', remarks: '', weekCycle: 'Nov 01 - Nov 07, 2026' });
  };

  const submitWeeklyTravelClaim = (weekCycleName) => {
    const empDailyLogs = dailyTravelList.filter((d) => d.empId === currentEmp.id && d.weekCycle === weekCycleName && d.status === 'Pending Submit');
    if (empDailyLogs.length === 0) {
      alert('No pending daily travel logs found for this week!');
      return;
    }
    const totalKmSum = empDailyLogs.reduce((acc, curr) => acc + curr.km, 0);
    const totalAmtSum = empDailyLogs.reduce((acc, curr) => acc + curr.amount, 0);
    const routesCombined = empDailyLogs.map((l) => `${l.route} (${l.purpose})`).join(' | ');
    const newClaim = {
      id: `TRV-${Date.now()}`,
      empId: currentEmp.id,
      empName: currentEmp.name,
      weekRange: weekCycleName,
      totalKm: totalKmSum,
      totalAmount: totalAmtSum,
      purpose: routesCombined,
      status: 'Pending'
    };
    setTravelClaims([newClaim, ...travelClaims]);
    setDailyTravelList(dailyTravelList.map((d) => (d.empId === currentEmp.id && d.weekCycle === weekCycleName ? { ...d, status: 'Submitted Weekly' } : d)));
  };

  const visibleLeads = authRole === 'admin' ? leads : leads.filter((l) => l.assignedToId === currentEmp.id || l.vertical === currentEmp.primaryVertical);
  const visibleDcrs = authRole === 'admin' ? dcrs : dcrs.filter((d) => d.empId === currentEmp.id || d.vertical === currentEmp.primaryVertical);
  const visibleAgreements = authRole === 'admin' ? agreements : agreements.filter((a) => a.submittedEmpId === currentEmp.id);
  const visibleAttendance = authRole === 'admin' ? attendanceList : attendanceList.filter((a) => a.empId === currentEmp.id);
  const visibleLeaves = authRole === 'admin' ? leaveList : leaveList.filter((l) => l.empId === currentEmp.id);
  const visibleDailyTravel = authRole === 'admin' ? dailyTravelList : dailyTravelList.filter((d) => d.empId === currentEmp.id);
  const visibleTravelClaims = authRole === 'admin' ? travelClaims : travelClaims.filter((t) => t.empId === currentEmp.id);

  const totalSalesTarget = authRole === 'admin' ? employees.reduce((acc, curr) => acc + curr.target, 0) : currentEmp.target;
  const totalSalesAchieved = authRole === 'admin' ? employees.reduce((acc, curr) => acc + curr.achieved, 0) : currentEmp.achieved;
  const totalLeadsValue = visibleLeads.reduce((acc, curr) => acc + (curr.investmentAmount || curr.estimatedValue || 0), 0);

  if (!authRole) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-indigo-900 to-slate-900 p-6 text-white text-center space-y-2">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-extrabold text-base tracking-wide">USR POWER INDUSTRIES</h1>
            <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-semibold">OFFICIAL SALES PORTAL • MAHARASHTRA</p>
          </div>

          <div className="flex border-b border-slate-200 bg-slate-50 p-2 gap-2">
            <button
              type="button"
              onClick={() => { setLoginType('employee'); setLoginError(''); refreshCaptcha(); }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 ${loginType === 'employee' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}
            >
              <User className="w-4 h-4" />
              <span>Employee Portal</span>
            </button>
            <button
              type="button"
              onClick={() => { setLoginType('admin'); setLoginError(''); refreshCaptcha(); }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 ${loginType === 'admin' ? 'bg-amber-600 text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Master Login</span>
            </button>
          </div>

          <div className="p-6">
            {loginType === 'employee' ? (
              <form onSubmit={handleEmployeeLogin} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Employee ID</label>
                  <input required type="text" value={loginIdInput} onChange={(e) => setLoginIdInput(e.target.value)} placeholder="e.g. USR-EMP-101" className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono uppercase outline-none" />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Password</label>
                  <input required type="password" value={loginPassInput} onChange={(e) => setLoginPassInput(e.target.value)} placeholder="Enter password..." className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl outline-none" />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Security CAPTCHA Verification</label>
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-900 text-amber-400 font-mono font-extrabold tracking-widest px-4 py-3 rounded-xl select-none text-base shadow-inner border border-slate-700 flex-1 text-center">{captchaCode}</div>
                    <button type="button" onClick={refreshCaptcha} className="p-3 bg-slate-100 hover:bg-slate-200 border rounded-xl text-slate-600 transition"><RefreshCw className="w-4 h-4" /></button>
                  </div>
                  <input required type="text" value={captchaInput} onChange={(e) => setCaptchaInput(e.target.value)} placeholder="Enter CAPTCHA code above..." className="w-full mt-2 p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono outline-none" />
                </div>
                {loginError && <p className="text-red-600 font-semibold text-[11px] bg-red-50 p-2.5 rounded-lg border border-red-200">{loginError}</p>}
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold transition shadow-md flex items-center justify-center space-x-2">
                  <span>Login to Employee Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Admin Security Password / PIN</label>
                  <input required type="password" value={loginPassInput} onChange={(e) => setLoginPassInput(e.target.value)} placeholder="Enter admin password..." className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl outline-none" autoFocus />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Security CAPTCHA Verification</label>
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-900 text-amber-400 font-mono font-extrabold tracking-widest px-4 py-3 rounded-xl select-none text-base shadow-inner border border-slate-700 flex-1 text-center">{captchaCode}</div>
                    <button type="button" onClick={refreshCaptcha} className="p-3 bg-slate-100 hover:bg-slate-200 border rounded-xl text-slate-600 transition"><RefreshCw className="w-4 h-4" /></button>
                  </div>
                  <input required type="text" value={captchaInput} onChange={(e) => setCaptchaInput(e.target.value)} placeholder="Enter CAPTCHA code above..." className="w-full mt-2 p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono outline-none" />
                </div>
                {loginError && <p className="text-red-600 font-semibold text-[11px] bg-red-50 p-2.5 rounded-lg border border-red-200">{loginError}</p>}
                <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-bold transition shadow-md flex items-center justify-center space-x-2">
                  <span>Unlock Admin Control Center</span>
                  <ShieldCheck className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'dcr', label: 'Field DCR', icon: MapPin },
    { id: 'travel', label: 'Travel & Claims', icon: Bus },
    { id: 'agreements', label: 'Agreements', icon: FileText },
    { id: 'attendance', label: 'Attendance & Leave', icon: Calendar },
    ...(authRole === 'admin' ? [{ id: 'admin-manage', label: 'Admin Team', icon: ShieldCheck }] : [])
  ];

  const achievementPct = totalSalesTarget > 0 ? Math.min(100, Math.round((totalSalesAchieved / totalSalesTarget) * 100)) : 0;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="p-5 border-b border-slate-800">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-extrabold text-sm tracking-wide">USR POWER</p>
                <p className="text-[10px] text-indigo-300 uppercase">{authRole === 'admin' ? 'Admin Master' : currentEmp.id}</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 mt-3 font-medium">
              {authRole === 'admin' ? 'Corporate Control View' : `${currentEmp.name} • ${currentEmp.primaryVertical}`}
            </p>
          </div>

          <nav className="p-3 space-y-1 text-xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl font-semibold transition ${isActive ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-7 space-y-6 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search leads, clients, DCRs, or agreements..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <button type="button" onClick={() => setIsLeadModalOpen(true)} className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center space-x-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Lead</span>
            </button>
            <button type="button" onClick={() => setIsDcrModalOpen(true)} className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center space-x-1">
              <Camera className="w-3.5 h-3.5" />
              <span>New DCR</span>
            </button>
            <button type="button" onClick={() => setIsAgreementModalOpen(true)} className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5" />
              <span>Agreement Form</span>
            </button>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">Sales Target</p>
                <p className="text-xl font-extrabold mt-1">{formatINR(totalSalesTarget)}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">Achieved ({achievementPct}%)</p>
                <p className="text-xl font-extrabold text-emerald-600 mt-1">{formatINR(totalSalesAchieved)}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">Pipeline Value ({visibleLeads.length} Leads)</p>
                <p className="text-xl font-extrabold text-indigo-600 mt-1">{formatINR(totalLeadsValue)}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">Field DCRs Logged</p>
                <p className="text-xl font-extrabold text-amber-600 mt-1">{visibleDcrs.length}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="font-bold text-sm mb-3">Recent Field DCRs</h2>
              <div className="space-y-3 text-xs">
                {visibleDcrs.map((item) => (
                  <div key={item.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-800">{item.clientName} <span className="text-indigo-600">({item.vertical})</span></p>
                      <p className="text-slate-600 mt-0.5">{item.place} • {item.outcome} • By {item.empName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-700">{formatINR(item.investmentAmount)}</p>
                      <p className="text-[11px] text-slate-500">{item.timestampTag || item.visitTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-sm">Distributor & Dealer Leads</h2>
              <button type="button" onClick={() => setIsLeadModalOpen(true)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold">+ Add Lead</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {visibleLeads
                .filter((l) => !searchTerm || l.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || l.place.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((lead) => (
                  <div key={lead.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                    <div className="flex justify-between items-start">
                      <p className="font-extrabold text-sm text-slate-900">{lead.clientName}</p>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">{lead.status} • {lead.stage}</span>
                    </div>
                    <p className="text-slate-600">{lead.clientType} • {lead.contactPerson} ({lead.phone})</p>
                    <p className="text-slate-600">{lead.place} • Vertical: <strong>{lead.vertical}</strong></p>
                    <p className="font-bold text-emerald-700">Est. Investment: {formatINR(lead.investmentAmount || lead.estimatedValue)}</p>
                    {lead.remark && <p className="text-slate-500 italic">{lead.remark}</p>}
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === 'dcr' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-sm">Daily Call Reports (GPS & Photo Verified)</h2>
              <button type="button" onClick={() => setIsDcrModalOpen(true)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-bold">+ Log DCR</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {visibleDcrs.map((dcr) => (
                <div key={dcr.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  {dcr.photoUrl && (
                    <img src={dcr.photoUrl} alt={dcr.clientName} className="w-full h-36 object-cover rounded-lg border" />
                  )}
                  <div className="flex justify-between font-bold">
                    <span>{dcr.clientName}</span>
                    <span className="text-emerald-700">{dcr.outcome}</span>
                  </div>
                  <p className="text-slate-600">{dcr.place} • {dcr.lat}, {dcr.lng}</p>
                  <p className="text-slate-500 text-[11px]">By {dcr.empName} • {dcr.timestampTag || dcr.visitTime}</p>
                  {dcr.notes && <p className="text-slate-700">{dcr.notes}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'travel' && (
          <div className="space-y-6 text-xs">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h2 className="font-bold text-sm">Daily Travel Logs</h2>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setIsDailyTravelModalOpen(true)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl font-bold">+ Add Daily Log</button>
                  {authRole === 'employee' && (
                    <button type="button" onClick={() => submitWeeklyTravelClaim('Nov 01 - Nov 07, 2026')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl font-bold">Submit Weekly Claim</button>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                {visibleDailyTravel.map((log) => (
                  <div key={log.id} className="p-3 bg-slate-50 rounded-xl border flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-bold">{log.route} <span className="text-slate-500 font-normal">({log.date})</span></p>
                      <p className="text-slate-600">{log.mode} • {log.km} KM • {log.purpose}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-indigo-700">{formatINR(log.amount)}</p>
                      <span className="text-[11px] font-semibold text-slate-600">{log.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h2 className="font-bold text-sm">Weekly Travel Claims</h2>
              {visibleTravelClaims.map((claim) => (
                <div key={claim.id} className="p-3.5 bg-slate-50 rounded-xl border flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <p className="font-bold">{claim.weekRange} — {claim.empName}</p>
                    <p className="text-slate-600">{claim.totalKm} KM • {formatINR(claim.totalAmount)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full font-bold text-[11px] bg-amber-100 text-amber-800">{claim.status}</span>
                    {authRole === 'admin' && claim.status === 'Pending' && (
                      <button type="button" onClick={() => handleTravelAction(claim.id, 'Approved')} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold">Approve</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'agreements' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-sm">Distributor Partnership Agreements</h2>
              <button type="button" onClick={() => setIsAgreementModalOpen(true)} className="px-3 py-1.5 bg-amber-600 text-white rounded-xl font-bold">+ New Agreement</button>
            </div>
            <div className="space-y-3">
              {visibleAgreements.map((agr) => (
                <div key={agr.id} className="p-4 bg-slate-50 rounded-xl border flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <p className="font-bold text-sm">{agr.distributorName} <span className="text-slate-500 text-xs">({agr.id})</span></p>
                    <p className="text-slate-600">Proprietor: {agr.proprietorName} • Territory: {agr.territory} • Total Investment: <strong>{formatINR(agr.totalInvestment)}</strong></p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-bold">{agr.status}</span>
                    <button type="button" onClick={() => setViewAgreementDetail(agr)} className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 rounded-lg font-bold">View</button>
                    {authRole === 'admin' && agr.status !== 'Approved & Signed' && (
                      <button type="button" onClick={() => handleApproveAgreement(agr.id)} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold">Approve</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-6 text-xs">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-sm">Attendance Log</h2>
                {authRole === 'employee' && (
                  <button type="button" onClick={markTodayAttendance} className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl font-bold">Mark Today Present</button>
                )}
              </div>
              {visibleAttendance.map((att) => (
                <div key={att.id} className="p-3 bg-slate-50 rounded-xl border flex justify-between">
                  <span><strong>{att.empName}</strong> ({att.empId}) • {att.date}</span>
                  <span className="text-emerald-700 font-bold">{att.status} ({att.checkInTime})</span>
                </div>
              ))}
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-sm">Leave Requests</h2>
                {authRole === 'employee' && (
                  <button type="button" onClick={() => setIsLeaveModalOpen(true)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl font-bold">+ Apply Leave</button>
                )}
              </div>
              {visibleLeaves.map((lev) => (
                <div key={lev.id} className="p-3 bg-slate-50 rounded-xl border flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <p className="font-bold">{lev.empName} — {lev.leaveType}</p>
                    <p className="text-slate-600">{lev.fromDate} to {lev.toDate} • {lev.reason}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-slate-200 font-bold">{lev.status}</span>
                    {authRole === 'admin' && lev.status === 'Pending' && (
                      <>
                        <button type="button" onClick={() => handleLeaveAction(lev.id, 'Approved')} className="px-2 py-1 bg-emerald-600 text-white rounded-lg font-bold">Approve</button>
                        <button type="button" onClick={() => handleLeaveAction(lev.id, 'Rejected')} className="px-2 py-1 bg-red-600 text-white rounded-lg font-bold">Reject</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'admin-manage' && authRole === 'admin' && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-sm">Sales Team & Access Control</h2>
              <button type="button" onClick={() => setIsAddEmpModalOpen(true)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl font-bold">+ Add Employee</button>
            </div>
            <div className="space-y-3">
              {employees.map((emp) => (
                <div key={emp.id} className="p-4 bg-slate-50 rounded-xl border flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <p className="font-bold text-sm">{emp.name} <span className="font-mono text-xs text-indigo-700">({emp.id})</span></p>
                    <p className="text-slate-600">{emp.designation} • {emp.territory} • Target: {formatINR(emp.target)}</p>
                    <p className="text-[11px] font-semibold mt-0.5">{emp.isBlocked ? 'Status: BLOCKED' : 'Status: Active'}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => setEditProfileModal({ ...emp })} className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 rounded-lg font-bold">Edit</button>
                    <button type="button" onClick={() => { setEditingEmpModal(emp); setNewPasswordInput(emp.pass); }} className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-bold">Reset Pass / Unblock</button>
                    <button type="button" onClick={() => handleDeleteEmployee(emp.id)} className="px-2.5 py-1 bg-red-100 text-red-700 rounded-lg font-bold">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Add Lead Modal */}
      {isLeadModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAddLead} className="bg-white rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>Add New Lead</span>
              <button type="button" onClick={() => setIsLeadModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="text" placeholder="Client / Firm Name" value={newLead.clientName} onChange={(e) => setNewLead({ ...newLead, clientName: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Contact Person" value={newLead.contactPerson} onChange={(e) => setNewLead({ ...newLead, contactPerson: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Phone Number" value={newLead.phone} onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Location / City" value={newLead.place} onChange={(e) => setNewLead({ ...newLead, place: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="number" placeholder="Estimated Investment (₹)" value={newLead.investmentAmount} onChange={(e) => setNewLead({ ...newLead, investmentAmount: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="text" placeholder="Remarks" value={newLead.remark} onChange={(e) => setNewLead({ ...newLead, remark: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold">Save Lead</button>
          </form>
        </div>
      )}

      {/* Add DCR Modal */}
      {isDcrModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAddDcr} className="bg-white rounded-2xl p-6 w-full max-w-md space-y-3 text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>New Field DCR (GPS + Photo Required)</span>
              <button type="button" onClick={() => setIsDcrModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="text" placeholder="Client Name" value={newDcr.clientName} onChange={(e) => setNewDcr({ ...newDcr, clientName: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Place / Market Area" value={newDcr.place} onChange={(e) => setNewDcr({ ...newDcr, place: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="number" placeholder="Order / Investment Value (₹)" value={newDcr.investmentAmount} onChange={(e) => setNewDcr({ ...newDcr, investmentAmount: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <textarea placeholder="Visit Notes" value={newDcr.notes} onChange={(e) => setNewDcr({ ...newDcr, notes: e.target.value })} className="w-full p-2.5 border rounded-xl" rows={2} />
            <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={captureRealGpsPhoto} className="hidden" />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full py-2.5 bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2">
              <Camera className="w-4 h-4" />
              <span>{capturingGpsPhoto ? 'Capturing GPS & Photo...' : newDcr.photoVerified ? 'Photo & GPS Captured ✓' : 'Capture Live GPS Photo'}</span>
            </button>
            {newDcr.photoUrl && <img src={newDcr.photoUrl} alt="Preview" className="w-full h-32 object-cover rounded-xl border" />}
            <button type="submit" className="w-full py-2.5 bg-emerald-600 text-white rounded-xl font-bold">Submit DCR</button>
          </form>
        </div>
      )}

      {/* Daily Travel Modal */}
      {isDailyTravelModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAddDailyTravel} className="bg-white rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>Add Daily Travel Log</span>
              <button type="button" onClick={() => setIsDailyTravelModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="date" value={newDailyTravel.date} onChange={(e) => setNewDailyTravel({ ...newDailyTravel, date: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Route (e.g. Andheri to Thane)" value={newDailyTravel.route} onChange={(e) => setNewDailyTravel({ ...newDailyTravel, route: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <div className="grid grid-cols-2 gap-2">
              <input required type="number" placeholder="Distance (KM)" value={newDailyTravel.km} onChange={(e) => setNewDailyTravel({ ...newDailyTravel, km: e.target.value })} className="w-full p-2.5 border rounded-xl" />
              <input required type="number" placeholder="Expense (₹)" value={newDailyTravel.amount} onChange={(e) => setNewDailyTravel({ ...newDailyTravel, amount: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            </div>
            <input required type="text" placeholder="Purpose of Visit" value={newDailyTravel.purpose} onChange={(e) => setNewDailyTravel({ ...newDailyTravel, purpose: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold">Save Travel Log</button>
          </form>
        </div>
      )}

      {/* Agreement Modal */}
      {isAgreementModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAgreementSubmit} className="bg-white rounded-2xl p-6 w-full max-w-lg space-y-3 text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>New Partnership Agreement Form</span>
              <button type="button" onClick={() => setIsAgreementModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="text" placeholder="Distributor Firm Name" value={newAgreement.distributorName} onChange={(e) => setNewAgreement({ ...newAgreement, distributorName: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Proprietor / Partner Name" value={newAgreement.proprietorName} onChange={(e) => setNewAgreement({ ...newAgreement, proprietorName: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Phone Number" value={newAgreement.phone} onChange={(e) => setNewAgreement({ ...newAgreement, phone: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Territory / District" value={newAgreement.territory} onChange={(e) => setNewAgreement({ ...newAgreement, territory: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" placeholder="Automotive Investment (₹)" value={newAgreement.investmentAutomotive} onChange={(e) => setNewAgreement({ ...newAgreement, investmentAutomotive: e.target.value })} className="w-full p-2.5 border rounded-xl" />
              <input type="number" placeholder="4-Stroke Investment (₹)" value={newAgreement.investmentFourStroke} onChange={(e) => setNewAgreement({ ...newAgreement, investmentFourStroke: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            </div>
            <p className="font-bold text-emerald-700">Calculated Total Investment: {formatINR(calculatedTotalInvestment)}</p>
            <button type="submit" className="w-full py-2.5 bg-amber-600 text-white rounded-xl font-bold">Submit Agreement</button>
          </form>
        </div>
      )}

      {/* View Agreement Modal */}
      {viewAgreementDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-2 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>{viewAgreementDetail.id}</span>
              <button type="button" onClick={() => setViewAgreementDetail(null)}><X className="w-4 h-4" /></button>
            </div>
            <p><strong>Firm:</strong> {viewAgreementDetail.distributorName}</p>
            <p><strong>Proprietor:</strong> {viewAgreementDetail.proprietorName}</p>
            <p><strong>Territory:</strong> {viewAgreementDetail.territory}</p>
            <p><strong>Total Investment:</strong> {formatINR(viewAgreementDetail.totalInvestment)}</p>
            <p><strong>Status:</strong> {viewAgreementDetail.status}</p>
          </div>
        </div>
      )}

      {/* Leave Modal */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleApplyLeave} className="bg-white rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>Apply for Leave</span>
              <button type="button" onClick={() => setIsLeaveModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <select value={newLeave.leaveType} onChange={(e) => setNewLeave({ ...newLeave, leaveType: e.target.value })} className="w-full p-2.5 border rounded-xl">
              <option>Earned Leave (EL) / Privilege Leave (PL)</option>
              <option>Casual Leave (CL)</option>
              <option>Sick Leave (SL)</option>
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input required type="date" value={newLeave.fromDate} onChange={(e) => setNewLeave({ ...newLeave, fromDate: e.target.value })} className="w-full p-2.5 border rounded-xl" />
              <input required type="date" value={newLeave.toDate} onChange={(e) => setNewLeave({ ...newLeave, toDate: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            </div>
            <input required type="text" placeholder="Reason" value={newLeave.reason} onChange={(e) => setNewLeave({ ...newLeave, reason: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold">Submit Leave</button>
          </form>
        </div>
      )}

      {/* Add Employee Modal */}
      {isAddEmpModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAddEmployee} className="bg-white rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>Add Sales Employee</span>
              <button type="button" onClick={() => setIsAddEmpModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="text" placeholder="Full Name" value={newEmp.name} onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="text" placeholder="Employee ID (e.g. USR-EMP-103)" value={newEmp.id} onChange={(e) => setNewEmp({ ...newEmp, id: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="text" placeholder="Initial Password" value={newEmp.pass} onChange={(e) => setNewEmp({ ...newEmp, pass: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" placeholder="Territory" value={newEmp.territory} onChange={(e) => setNewEmp({ ...newEmp, territory: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="number" placeholder="Monthly Target (₹)" value={newEmp.target} onChange={(e) => setNewEmp({ ...newEmp, target: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold">Create Employee</button>
          </form>
        </div>
      )}

      {/* Reset Password / Unblock Modal */}
      {editingEmpModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleSaveEmployeeCredentials} className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-3 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>Reset Password — {editingEmpModal.name}</span>
              <button type="button" onClick={() => setEditingEmpModal(null)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="text" value={newPasswordInput} onChange={(e) => setNewPasswordInput(e.target.value)} className="w-full p-2.5 border rounded-xl" />
            <button type="submit" className="w-full py-2.5 bg-amber-600 text-white rounded-xl font-bold">Save & Unblock</button>
          </form>
        </div>
      )}

      {/* Edit Employee Profile Modal */}
      {editProfileModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleSaveEmployeeProfile} className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-3 text-xs">
            <div className="flex justify-between items-center font-bold text-sm">
              <span>Edit Profile — {editProfileModal.id}</span>
              <button type="button" onClick={() => setEditProfileModal(null)}><X className="w-4 h-4" /></button>
            </div>
            <input required type="text" value={editProfileModal.name} onChange={(e) => setEditProfileModal({ ...editProfileModal, name: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input required type="text" value={editProfileModal.territory} onChange={(e) => setEditProfileModal({ ...editProfileModal, territory: e.target.value })} className="w-full p-2.5 border rounded-xl" />
            <input type="number" value={editProfileModal.target} onChange={(e) => setEditProfileModal({ ...editProfileModal, target: Number(e.target.value) || 0 })} className="w-full p-2.5 border rounded-xl" />
            <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold">Update Profile</button>
          </form>
        </div>
      )}
    </div>
  );
}
