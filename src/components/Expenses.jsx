import React, { useState } from 'react';
import { Receipt, Users, Plus, Trash2, X, Banknote, Check } from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'المصاريف والرواتب',
    subtitle: 'تسجيل النفقات التشغيلية للمستودع وإدارة رواتب الموظفين',
    tabExpenses: 'المصاريف التشغيلية',
    tabPayroll: 'رواتب الموظفين',
    totalGeneral: 'إجمالي المصاريف والرواتب',
    totalOperating: 'المصاريف التشغيلية',
    totalSalaries: 'الرواتب المدفوعة',
    addExpense: 'إضافة مصروف',
    addEmployee: 'إضافة موظف',
    paySalary: 'صرف راتب',
    date: 'التاريخ',
    category: 'التصنيف',
    description: 'البيان / الوصف',
    amount: 'المبلغ (FCFA)',
    empName: 'اسم الموظف',
    empRole: 'المسمى الوظيفي',
    monthlySalary: 'الراتب الشهري (FCFA)',
    paidTotal: 'إجمالي المدفوع',
    month: 'الشهر',
    save: 'حفظ',
    cancel: 'إلغاء',
    emptyExpenses: 'لا توجد مصاريف مسجلة بعد',
    emptyEmployees: 'لا يوجد موظفون مسجلون بعد',
    noPayments: 'لا توجد دفعات مسجلة',
    deleteConfirm: 'هل أنت متأكد من الحذف؟',
    toastSaved: 'تم الحفظ بنجاح',
    catPlaceholder: 'مثال: تعبئة، إيجار، صيانة',
    monthPlaceholder: 'مثال: 2026-12',
  },
  fr: {
    title: 'Dépenses & Salaires',
    subtitle: 'Enregistrez les charges d’exploitation et gérez la paie du personnel',
    tabExpenses: 'Charges d’Exploitation',
    tabPayroll: 'Salaires du Personnel',
    totalGeneral: 'Total Charges & Salaires',
    totalOperating: 'Total Charges',
    totalSalaries: 'Salaires Versés',
    addExpense: 'Nouvelle Dépense',
    addEmployee: 'Nouvel Employé',
    paySalary: 'Payer',
    date: 'Date',
    category: 'Catégorie',
    description: 'Description',
    amount: 'Montant (FCFA)',
    empName: 'Nom de l’employé',
    empRole: 'Poste / Rôle',
    monthlySalary: 'Salaire mensuel (FCFA)',
    paidTotal: 'Total versé',
    month: 'Mois',
    save: 'Enregistrer',
    cancel: 'Annuler',
    emptyExpenses: 'Aucune dépense enregistrée',
    emptyEmployees: 'Aucun employé enregistré',
    noPayments: 'Aucun paiement enregistré',
    deleteConfirm: 'Confirmer la suppression ?',
    toastSaved: 'Enregistré avec succès',
    catPlaceholder: 'Ex: Emballage, Loyer, Maintenance',
    monthPlaceholder: 'Ex: 2026-12',
  },
  en: {
    title: 'Expenses & Payroll',
    subtitle: 'Record operating expenses and manage monthly staff salary payments',
    tabExpenses: 'Operating Expenses',
    tabPayroll: 'Staff Payroll',
    totalGeneral: 'Total Expenses & Payroll',
    totalOperating: 'Operating Expenses',
    totalSalaries: 'Paid Salaries',
    addExpense: 'Add Expense',
    addEmployee: 'Add Employee',
    paySalary: 'Pay Salary',
    date: 'Date',
    category: 'Category',
    description: 'Description',
    amount: 'Amount (FCFA)',
    empName: 'Employee Name',
    empRole: 'Role / Position',
    monthlySalary: 'Monthly Salary (FCFA)',
    paidTotal: 'Total Paid',
    month: 'Month',
    save: 'Save',
    cancel: 'Cancel',
    emptyExpenses: 'No expenses recorded yet',
    emptyEmployees: 'No employees recorded yet',
    noPayments: 'No payments recorded',
    deleteConfirm: 'Are you sure you want to delete this?',
    toastSaved: 'Saved successfully',
    catPlaceholder: 'e.g. Packaging, Rent, Maintenance',
    monthPlaceholder: 'e.g. 2026-12',
  },
};

export default function Expenses() {
  const {
    expenses,
    employees,
    kpis,
    lang,
    formatCurrency,
    addExpense,
    deleteExpense,
    addEmployee,
    deleteEmployee,
    addEmployeePayment,
    deleteEmployeePayment,
  } = useERP();
  const c = COPY[lang] || COPY.ar;

  const [subTab, setSubTab] = useState('expenses');
  const [toast, setToast] = useState(false);

  // Expense modal
  const [showExpModal, setShowExpModal] = useState(false);
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);
  const [expCat, setExpCat] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('');

  // Employee modal
  const [showEmpModal, setShowEmpModal] = useState(false);
  const [empName, setEmpName] = useState('');
  const [empRole, setEmpRole] = useState('');
  const [empSalary, setEmpSalary] = useState('');

  // Pay salary modal
  const [payEmp, setPayEmp] = useState(null);
  const [payDate, setPayDate] = useState(new Date().toISOString().split('T')[0]);
  const [payMonth, setPayMonth] = useState(new Date().toISOString().slice(0, 7));
  const [payAmount, setPayAmount] = useState('');

  const triggerToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!expAmount || Number(expAmount) <= 0) return;
    addExpense({ date: expDate, category: expCat, description: expDesc, amount: Number(expAmount) });
    setExpCat('');
    setExpDesc('');
    setExpAmount('');
    setShowExpModal(false);
    triggerToast();
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!empName.trim()) return;
    addEmployee({ name: empName, role: empRole, monthlySalary: Number(empSalary || 0) });
    setEmpName('');
    setEmpRole('');
    setEmpSalary('');
    setShowEmpModal(false);
    triggerToast();
  };

  const handlePaySalary = (e) => {
    e.preventDefault();
    if (!payEmp || !payAmount || Number(payAmount) <= 0) return;
    addEmployeePayment(payEmp.id, { date: payDate, month: payMonth, amount: Number(payAmount) });
    setPayEmp(null);
    triggerToast();
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] text-sm';

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-300">
      {toast && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 bg-[#1B4332] dark:bg-[#11211B] text-white px-5 py-3 rounded-2xl shadow-xl border border-[#B08D57]/40">
          <Check className="w-4 h-4 text-[#D4B47C]" />
          <span className="text-sm font-bold">{c.toastSaved}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1B4332] dark:text-[#D4B47C]">{c.title}</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A69E] mt-1">{c.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setExpDate(new Date().toISOString().split('T')[0]);
              setShowExpModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-xs sm:text-sm shadow-md transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {c.addExpense}
          </button>
          <button
            type="button"
            onClick={() => setShowEmpModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-[#1B4332]/30 dark:border-[#C6A46C]/30 bg-white dark:bg-[#11211B] text-[#1B4332] dark:text-[#D4B47C] hover:bg-slate-50 dark:hover:bg-[#172D24] font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {c.addEmployee}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.totalOperating}</span>
          <p dir="ltr" className="text-xl font-black font-mono text-amber-700 dark:text-amber-300 mt-1 text-start">
            {formatCurrency(kpis.totalOperatingExpenses)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.totalSalaries}</span>
          <p dir="ltr" className="text-xl font-black font-mono text-blue-800 dark:text-blue-400 mt-1 text-start">
            {formatCurrency(kpis.totalPaidSalaries)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.totalGeneral}</span>
          <p dir="ltr" className="text-xl font-black font-mono text-rose-600 dark:text-rose-400 mt-1 text-start">
            {formatCurrency(kpis.totalGeneralExpenses)}
          </p>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="inline-flex p-1 rounded-2xl bg-white dark:bg-[#11211B] border border-slate-200 dark:border-[#C6A46C]/20">
        <button
          type="button"
          onClick={() => setSubTab('expenses')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
            subTab === 'expenses'
              ? 'bg-[#1B4332] dark:bg-[#B08D57] text-white shadow-xs'
              : 'text-slate-600 dark:text-[#94A69E] hover:text-slate-900 dark:hover:text-[#F3F5F4]'
          }`}
        >
          <Receipt className="w-4 h-4" />
          {c.tabExpenses} ({expenses.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('payroll')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
            subTab === 'payroll'
              ? 'bg-[#1B4332] dark:bg-[#B08D57] text-white shadow-xs'
              : 'text-slate-600 dark:text-[#94A69E] hover:text-slate-900 dark:hover:text-[#F3F5F4]'
          }`}
        >
          <Users className="w-4 h-4" />
          {c.tabPayroll} ({employees.length})
        </button>
      </div>

      {/* Content */}
      {subTab === 'expenses' ? (
        expenses.length === 0 ? (
          <div className="bg-white dark:bg-[#11211B] rounded-3xl border border-dashed border-slate-300 dark:border-[#C6A46C]/25 p-10 text-center space-y-2">
            <Receipt className="w-8 h-8 mx-auto text-slate-400" />
            <p className="text-sm font-bold text-slate-600 dark:text-[#94A69E]">{c.emptyExpenses}</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#11211B] rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead>
                  <tr className="bg-[#FAF8F3] dark:bg-[#0E1B16] text-slate-700 dark:text-[#F3F5F4] text-xs font-bold border-b border-slate-200 dark:border-[#C6A46C]/15">
                    <th className="p-3.5">{c.date}</th>
                    <th className="p-3.5">{c.category}</th>
                    <th className="p-3.5">{c.description}</th>
                    <th className="p-3.5">{c.amount}</th>
                    <th className="p-3.5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#C6A46C]/10">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-[#FAF8F3]/60 dark:hover:bg-[#172D24]/40 transition">
                      <td className="p-3.5 font-mono text-xs text-slate-500 dark:text-[#94A69E]">{exp.date}</td>
                      <td className="p-3.5">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-[#0E1B16] text-slate-700 dark:text-[#D4B47C]">
                          {exp.category || '—'}
                        </span>
                      </td>
                      <td className="p-3.5 font-semibold text-slate-800 dark:text-[#F3F5F4]">{exp.description || '—'}</td>
                      <td className="p-3.5 font-mono font-bold text-rose-600 dark:text-rose-400" dir="ltr">
                        {formatCurrency(exp.amount)}
                      </td>
                      <td className="p-3.5 text-end">
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(c.deleteConfirm)) deleteExpense(exp.id);
                          }}
                          className="p-1.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : employees.length === 0 ? (
        <div className="bg-white dark:bg-[#11211B] rounded-3xl border border-dashed border-slate-300 dark:border-[#C6A46C]/25 p-10 text-center space-y-2">
          <Users className="w-8 h-8 mx-auto text-slate-400" />
          <p className="text-sm font-bold text-slate-600 dark:text-[#94A69E]">{c.emptyEmployees}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {employees.map((emp) => {
            const paid = (emp.payments || []).reduce((s, p) => s + Number(p.amount || 0), 0);
            return (
              <div
                key={emp.id}
                className="bg-white dark:bg-[#11211B] rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 p-5 shadow-xs space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-[#F3F5F4]">{emp.name}</h3>
                    <p className="text-xs font-semibold text-[#B08D57] dark:text-[#D4B47C]">{emp.role || '—'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(c.deleteConfirm)) deleteEmployee(emp.id);
                    }}
                    className="p-1.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100 dark:border-[#C6A46C]/10">
                  <div>
                    <span className="text-slate-400 dark:text-[#94A69E] block">{c.monthlySalary}</span>
                    <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-[#F3F5F4] text-sm inline-block">
                      {formatCurrency(emp.monthlySalary)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 dark:text-[#94A69E] block">{c.paidTotal}</span>
                    <span dir="ltr" className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-sm inline-block">
                      {formatCurrency(paid)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPayDate(new Date().toISOString().split('T')[0]);
                    setPayMonth(new Date().toISOString().slice(0, 7));
                    setPayAmount(String(emp.monthlySalary || ''));
                    setPayEmp(emp);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40 text-xs font-bold transition cursor-pointer"
                >
                  <Banknote className="w-4 h-4" />
                  {c.paySalary}
                </button>

                {(emp.payments || []).length === 0 ? (
                  <p className="text-[11px] text-slate-400 dark:text-[#647870]">{c.noPayments}</p>
                ) : (
                  <div className="space-y-1.5 max-h-36 overflow-y-auto">
                    {emp.payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between text-xs px-3 py-1.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0E1B16]"
                      >
                        <span className="font-mono text-slate-500 dark:text-[#94A69E]">
                          {p.month || p.date}
                        </span>
                        <div className="flex items-center gap-2">
                          <span dir="ltr" className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                            {formatCurrency(p.amount)}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteEmployeePayment(emp.id, p.id)}
                            className="text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Expense Modal */}
      {showExpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addExpense}</h3>
              <button type="button" onClick={() => setShowExpModal(false)} className="p-1.5 rounded-xl text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.date}</label>
                <input type="date" required value={expDate} onChange={(e) => setExpDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.category}</label>
                <input
                  type="text"
                  required
                  value={expCat}
                  onChange={(e) => setExpCat(e.target.value)}
                  placeholder={c.catPlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.description}</label>
                <input type="text" value={expDesc} onChange={(e) => setExpDesc(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExpModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] dark:bg-[#B08D57] text-white text-xs font-bold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Modal */}
      {showEmpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addEmployee}</h3>
              <button type="button" onClick={() => setShowEmpModal(false)} className="p-1.5 rounded-xl text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.empName}</label>
                <input type="text" required value={empName} onChange={(e) => setEmpName(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.empRole}</label>
                <input type="text" value={empRole} onChange={(e) => setEmpRole(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.monthlySalary}</label>
                <input
                  type="number"
                  required
                  min="0"
                  dir="ltr"
                  value={empSalary}
                  onChange={(e) => setEmpSalary(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEmpModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] dark:bg-[#B08D57] text-white text-xs font-bold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pay Salary Modal */}
      {payEmp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.paySalary}</h3>
                <p className="text-xs text-[#B08D57] dark:text-[#D4B47C] font-semibold">{payEmp.name}</p>
              </div>
              <button type="button" onClick={() => setPayEmp(null)} className="p-1.5 rounded-xl text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePaySalary} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.date}</label>
                <input type="date" required value={payDate} onChange={(e) => setPayDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.month}</label>
                <input
                  type="text"
                  dir="ltr"
                  value={payMonth}
                  onChange={(e) => setPayMonth(e.target.value)}
                  placeholder={c.monthPlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPayEmp(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] dark:bg-[#B08D57] text-white text-xs font-bold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
