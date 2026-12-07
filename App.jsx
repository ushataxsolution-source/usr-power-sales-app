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
      const existingIds = new Set(parsed.map(e => e.id));
      const newDefaults = defaultData.filter(e => !existingIds.has(e.id));
      return [...parsed, ...newDefaults];
    }
    return parsed;
  } catch (e) {
    return defaultData;
  }
};

// 12-Hour Session Expiry Check Helper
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

  const currentEmp = employees.find(e => e.id === loggedEmpId) || employees[0];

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
    const foundEmp = employees.find(emp => emp.id.trim().toUpperCase() === loginIdInput.trim().toUpperCase());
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
      setEmployees(employees.map(emp => emp.id === foundEmp.id ? { ...emp, failedAttempts: 0 } : emp));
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
      setEmployees(employees.map(emp => emp.id === foundEmp.id ? { ...emp, failedAttempts: updatedAttempts, isBlocked: isNowBlocked } : emp));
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
      setEmployees(employees.filter(e => e.id !== empId));
      alert('Employee deleted successfully.');
    }
  };

  const handleSaveEmployeeCredentials = (e) => {
    e.preventDefault();
    if (!editingEmpModal) return;
    setEmployees(employees.map(emp => emp.id === editingEmpModal.id ? { ...emp, pass: newPasswordInput, isBlocked: false, failedAttempts: 0 } : emp));
    alert(`Password updated & account unblocked for ${editingEmpModal.name}!`);
    setEditingEmpModal(null);
    setNewPasswordInput('');
  };

  const handleSaveEmployeeProfile = (e) => {
    e.preventDefault();
    if (!editProfileModal) return;
    setEmployees(employees.map(emp => emp.id === editProfileModal.id ? { ...editProfileModal } : emp));
    alert(`Employee profile for ${editProfileModal.name} updated successfully!`);
    setEditProfileModal(null);
  };

  const handleAgreementSubmit = (e) => {
    e.preventDefault();
    const createdAgreement = {
      id: `AGR-2026-${Math.floor(Math.random() * 900 + 100)}`,
      ...newAgreement,
      totalInvestment: calculatedTotalInvestment,
      submittedBy: `${currentEmp.name} [${currentEmp.id}]`,
      submittedEmpId: currentEmp.id,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending Verification'
    };
    setAgreements([createdAgreement, ...agreements]);
    setIsAgreementModalOpen(false);
    alert('Official Partnership Agreement Form submitted successfully! Total Investment: ₹' + calculatedTotalInvestment.toLocaleString('en-IN'));
  };

  const handleApproveAgreement = (agrId) => {
    setAgreements(agreements.map(a => a.id === agrId ? { ...a, status: 'Approved & Signed' } : a));
    alert('Partnership Agreement Approved Successfully!');
  };

  const markTodayAttendance = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const alreadyMarked = attendanceList.some(a => a.empId === currentEmp.id && a.date === todayStr);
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
    alert('Attendance Marked Successfully for Today!');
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
    alert('Leave Application Submitted Successfully!');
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
    setEmployees(prev => [...prev, createdEmp]);
    setIsAddEmpModalOpen(false);
    setNewEmp({ id: '', pass: '', name: '', designation: 'Sales Executive', phone: '', joiningDate: new Date().toISOString().split('T')[0], totalLeaves: 30, territory: 'Mumbai Suburban Division', target: '500000', primaryVertical: 'USR POWER LUBE' });
    alert(`Employee (${createdEmp.name} - ID: ${createdEmp.id}) Created Successfully!`);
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
            setNewDcr(prev => ({ 
              ...prev, 
              lat: lat, 
              lng: lng, 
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
            setNewDcr(prev => ({ 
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
    const empObj = employees.find(emp => emp.id === assignedId);
    const createdLead = {
      ...newLead,
      assignedToId: assignedId,
      assignedToName: empObj ? empObj.name : currentEmp.name,
      vertical: authRole === 'admin' ? newLead.vertical : currentEmp.primaryVertical,
      id: `LD-${Math.floor(Math.random() * 900 + 100)}`,
      lastFollowup: new Date().toISOString().split('T')[0],
      investmentAmount: Number(newLead.investmentAmount) || 0
    };
    setLeads([createdLead, ...leads]);
    setIsLeadModalOpen(false);
    setNewLead({ clientName: '', clientType: 'Distributor', contactPerson: '', phone: '', place: '', status: 'Hot', stage: 'Contacted', investmentAmount: '', assignedToId: 'USR-EMP-101', vertical: 'USR POWER LUBE', nextFollowup: new Date().toISOString().split('T')[0], remark: '' });
    alert('Lead Added Successfully!');
  };

  const handleAddDcr = (e) => {
    e.preventDefault();
    if (!newDcr.photoVerified || !newDcr.photoUrl) {
      alert('Mandatory Error: Live Mobile Camera GPS Photo Audit is required before submitting DCR!');
      return;
    }
    const targetId = authRole === 'admin' ? newDcr.empId : currentEmp.id;
    const empObj = employees.find(emp => emp.id === targetId);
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
    alert('DCR Submitted Successfully with Live GPS & Timestamp Audit!');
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
    alert('Daily Travel Log Saved Successfully!');
  };

  const submitWeeklyTravelClaim = (weekCycleName) => {
    const empDailyLogs = dailyTravelList.filter(d => d.empId === currentEmp.id && d.weekCycle === weekCycleName && d.status === 'Pending Submit');
    if (empDailyLogs.length === 0) {
      alert('No pending daily travel logs found for this week!');
      return;
    }
    const totalKmSum = empDailyLogs.reduce((acc, curr) => acc + curr.km, 0);
    const totalAmtSum = empDailyLogs.reduce((acc, curr) => acc + curr.amount, 0);
    const routesCombined = empDailyLogs.map(l => `${l.route} (${l.purpose})`).join(' | ');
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
    setDailyTravelList(dailyTravelList.map(d => (d.empId === currentEmp.id && d.weekCycle === weekCycleName) ? { ...d, status: 'Submitted Weekly' } : d));
    alert(`Weekly Travelling Claim submitted successfully! Amount: ₹${totalAmtSum}`);
  };

  const visibleLeads = authRole === 'admin' ? leads : leads.filter(l => l.assignedToId === currentEmp.id || l.vertical === currentEmp.primaryVertical);
  const visibleDcrs = authRole === 'admin' ? dcrs : dcrs.filter(d => d.empId === currentEmp.id || d.vertical === currentEmp.primaryVertical);
  const visibleAgreements = authRole === 'admin' ? agreements : agreements.filter(a => a.submittedEmpId === currentEmp.id);
  const visibleAttendance = authRole === 'admin' ? attendanceList : attendanceList.filter(a => a.empId === currentEmp.id);
  const visibleLeaves = authRole === 'admin' ? leaveList : leaveList.filter(l => l.empId === currentEmp.id);
  const visibleDailyTravel = authRole === 'admin' ? dailyTravelList : dailyTravelList.filter(d => d.empId === currentEmp.id);
  const visibleTravelClaims = authRole === 'admin' ? travelClaims : travelClaims.filter(t => t.empId === currentEmp.id);

  const totalSalesTarget = authRole === 'admin' ? employees.reduce((acc, curr) => acc + curr.target, 0) : currentEmp.target;
  const totalSalesAchieved = authRole === 'admin' ? employees.reduce((acc, curr) => acc + curr.achieved, 0) : currentEmp.achieved;
  const totalLeadsValue = visibleLeads.reduce((acc, curr) => acc + (curr.investmentAmount || curr.estimatedValue), 0);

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
            <button onClick={() => { setLoginType('employee'); setLoginError(''); refreshCaptcha(); }} className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 ${loginType === 'employee' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}>
              <User className="w-4 h-4" />
              <span>Employee Portal</span>
            </button>
            <button onClick={() => { setLoginType('admin'); setLoginError(''); refreshCaptcha(); }} className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 ${loginType === 'admin' ? 'bg-amber-600 text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}>
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Master Login</span>
            </button>
          </div>

          <div className="p-6">
            {loginType === 'employee' ? (
              <form onSubmit={handleEmployeeLogin} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Employee ID</label>
                  <input required type="text" value={loginIdInput} onChange={e => setLoginIdInput(e.target.value)} placeholder="e.g. USR-EMP-101" className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono uppercase outline-none" />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Password</label>
                  <input required type="password" value={loginPassInput} onChange={e => setLoginPassInput(e.target.value)} placeholder="Enter password..." className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl outline-none" />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Security CAPTCHA Verification</label>
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-900 text-amber-400 font-mono font-extrabold tracking-widest px-4 py-3 rounded-xl select-none text-base shadow-inner border border-slate-700 flex-1 text-center">{captchaCode}</div>
                    <button type="button" onClick={refreshCaptcha} className="p-3 bg-slate-100 hover:bg-slate-200 border rounded-xl text-slate-600 transition"><RefreshCw className="w-4 h-4" /></button>
                  </div>
                  <input required type="text" value={captchaInput} onChange={e => setCaptchaInput(e.target.value)} placeholder="Enter CAPTCHA code above..." className="w-full mt-2 p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono outline-none" />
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
                  <input required type="password" value={loginPassInput} onChange={e => setLoginPassInput(e.target.value)} placeholder="Enter admin password..." className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl outline-none" autoFocus />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Security CAPTCHA Verification</label>
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-900 text-amber-400 font-mono font-extrabold tracking-widest px-4 py-3 rounded-xl select-none text-base shadow-inner border border-slate-700 flex-1 text-center">{captchaCode}</div>
                    <button type="button" onClick={refreshCaptcha} className="p-3 bg-slate-100 hover:bg-slate-200 border rounded-xl text-slate-600 transition"><RefreshCw className="w-4 h-4" /></button>
                  </div>
                  <input required type="text" value={captchaInput} onChange={e => setCaptchaInput(e.target.value)} placeholder="Enter CAPTCHA code above..." className="w-full mt-2 p-3 bg-slate-50 border border-slate-300 rounded-xl font-mono outline-none" />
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
    
