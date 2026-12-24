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

  const [showExpModal, setShowExpModal] = useState(false);
  const [expDate, setExpDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [expCat, setExpCat] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('');

  const [showEmpModal, setShowEmpModal] = useState(false);
  const [empName, setEmpName] = useState('');
  const [empRole, setEmpRole] = useState('');
  const [empSalary, setEmpSalary] = useState('');

  const [payEmp, setPayEmp] = useState(null);
  const [payDate, setPayDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [payMonth, setPayMonth] = useState(() => new Date().toISOString().slice(0, 7));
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
    'w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-sm';

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {toast && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 bg-[#143326] dark:bg-[#111B17] text-white px-4 py-2.5 rounded-lg shadow-lg border border-[#9E7D45]/40">
          <Check className="w-4 h-4 text-[#C6A46C]" strokeWidth={2} />
          <span className="text-xs font-semibold">{c.toastSaved}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#143326] dark:text-[#ECEFED] tracking-tight">
            {c.title}
          </h2>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] mt-0.5">{c.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setExpDate(new Date().toISOString().split('T')[0]);
              setShowExpModal(true);
            }}
            className="h-9 inline-flex items-center gap-1.5 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {c.addExpense}
          </button>
          <button
            type="button"
            onClick={() => setShowEmpModal(true)}
            className="h-9 inline-flex items-center gap-1.5 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#18221D] dark:text-[#ECEFED] hover:bg-[#FAF9F6] dark:hover:bg-[#172520] font-semibold text-xs transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#9E7D45]" />
            {c.addEmployee}
          </button>
        </div>
      </div>

      {/* Unified Summary Strip */}
      <div className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#E6E2DA] dark:divide-[#1F2E28]">
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalOperating}</span>
          <p dir="ltr" className="text-lg font-bold tabular-nums text-[#9E7D45] dark:text-[#C6A46C] mt-1 text-start">
            {formatCurrency(kpis.totalOperatingExpenses)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalSalaries}</span>
          <p dir="ltr" className="text-lg font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {formatCurrency(kpis.totalPaidSalaries)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalGeneral}</span>
          <p dir="ltr" className="text-lg font-bold tabular-nums text-rose-600 dark:text-rose-400 mt-1 text-start">
            {formatCurrency(kpis.totalGeneralExpenses)}
          </p>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="inline-flex p-1 rounded-lg bg-[#EFECE4] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28]">
        <button
          type="button"
          onClick={() => setSubTab('expenses')}
          className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-md text-xs font-semibold transition cursor-pointer ${
            subTab === 'expenses'
              ? 'bg-white dark:bg-[#111B17] text-[#143326] dark:text-[#ECEFED] shadow-2xs'
              : 'text-[#5B6660] dark:text-[#8E9C94] hover:text-[#18221D] dark:hover:text-[#ECEFED]'
          }`}
        >
          <Receipt className="w-3.5 h-3.5" strokeWidth={1.65} />
          {c.tabExpenses} ({expenses.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('payroll')}
          className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-md text-xs font-semibold transition cursor-pointer ${
            subTab === 'payroll'
              ? 'bg-white dark:bg-[#111B17] text-[#143326] dark:text-[#ECEFED] shadow-2xs'
              : 'text-[#5B6660] dark:text-[#8E9C94] hover:text-[#18221D] dark:hover:text-[#ECEFED]'
          }`}
        >
          <Users className="w-3.5 h-3.5" strokeWidth={1.65} />
          {c.tabPayroll} ({employees.length})
        </button>
      </div>

      {/* Content */}
      {subTab === 'expenses' ? (
        expenses.length === 0 ? (
          <div className="bg-white dark:bg-[#111B17] rounded-xl border border-dashed border-[#D5CFC2] dark:border-[#24362E] p-10 text-center space-y-2">
            <Receipt className="w-7 h-7 mx-auto text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.5} />
            <p className="text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94]">{c.emptyExpenses}</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#FAF9F6] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] text-[11px] font-semibold uppercase tracking-wide border-b border-[#E6E2DA] dark:border-[#1F2E28]">
                    <th className="p-3.5">{c.date}</th>
                    <th className="p-3.5">{c.category}</th>
                    <th className="p-3.5">{c.description}</th>
                    <th className="p-3.5">{c.amount}</th>
                    <th className="p-3.5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28]">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-[#FAF9F6] dark:hover:bg-[#172520]/60 transition">
                      <td className="p-3.5 tabular-nums text-xs text-[#7A847E] dark:text-[#7E8D85]">{exp.date}</td>
                      <td className="p-3.5">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] text-[#18221D] dark:text-[#C6A46C]">
                          {exp.category || '—'}
                        </span>
                      </td>
                      <td className="p-3.5 font-medium text-[#18221D] dark:text-[#ECEFED]">{exp.description || '—'}</td>
                      <td className="p-3.5 tabular-nums font-bold text-rose-600 dark:text-rose-400" dir="ltr">
                        {formatCurrency(exp.amount)}
                      </td>
                      <td className="p-3.5 text-end">
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(c.deleteConfirm)) deleteExpense(exp.id);
                          }}
                          className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#7A847E] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.65} />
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
        <div className="bg-white dark:bg-[#111B17] rounded-xl border border-dashed border-[#D5CFC2] dark:border-[#24362E] p-10 text-center space-y-2">
          <Users className="w-7 h-7 mx-auto text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.5} />
          <p className="text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94]">{c.emptyEmployees}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {employees.map((emp) => {
            const paid = (emp.payments || []).reduce((s, p) => s + Number(p.amount || 0), 0);
            return (
              <div
                key={emp.id}
                className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] p-5 shadow-[0_1px_2px_rgba(17,24,20,0.03)] space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{emp.name}</h3>
                    <p className="text-xs font-medium text-[#9E7D45] dark:text-[#C6A46C]">{emp.role || '—'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(c.deleteConfirm)) deleteEmployee(emp.id);
                    }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#7A847E] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.65} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                  <div>
                    <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.monthlySalary}</span>
                    <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] text-sm inline-block">
                      {formatCurrency(emp.monthlySalary)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.paidTotal}</span>
                    <span dir="ltr" className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 text-sm inline-block">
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
                  className="w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] hover:bg-[#EFECE4] dark:hover:bg-[#172520] text-[#143326] dark:text-emerald-400 border border-[#E6E2DA] dark:border-[#1F2E28] text-xs font-semibold transition cursor-pointer"
                >
                  <Banknote className="w-3.5 h-3.5" strokeWidth={1.65} />
                  {c.paySalary}
                </button>

                {(emp.payments || []).length === 0 ? (
                  <p className="text-[11px] text-[#8A948E] dark:text-[#5D6B63]">{c.noPayments}</p>
                ) : (
                  <div className="space-y-1.5 max-h-36 overflow-y-auto">
                    {emp.payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between text-xs px-3 py-1.5 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613]"
                      >
                        <span className="tabular-nums text-[#7A847E] dark:text-[#7E8D85]">
                          {p.month || p.date}
                        </span>
                        <div className="flex items-center gap-2">
                          <span dir="ltr" className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                            {formatCurrency(p.amount)}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteEmployeePayment(emp.id, p.id)}
                            className="text-[#8A948E] hover:text-rose-600 cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addExpense}</h3>
              <button type="button" onClick={() => setShowExpModal(false)} className="p-1.5 rounded-lg text-[#7A847E] cursor-pointer">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
                <input type="date" required value={expDate} onChange={(e) => setExpDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.category}</label>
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
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.description}</label>
                <input type="text" value={expDesc} onChange={(e) => setExpDesc(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowExpModal(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] dark:bg-[#9E7D45] text-white text-xs font-semibold cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addEmployee}</h3>
              <button type="button" onClick={() => setShowEmpModal(false)} className="p-1.5 rounded-lg text-[#7A847E] cursor-pointer">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.empName}</label>
                <input type="text" required value={empName} onChange={(e) => setEmpName(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.empRole}</label>
                <input type="text" value={empRole} onChange={(e) => setEmpRole(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.monthlySalary}</label>
                <input
                  type="number"
                  required
                  min="0"
                  dir="ltr"
                  value={empSalary}
                  onChange={(e) => setEmpSalary(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowEmpModal(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] dark:bg-[#9E7D45] text-white text-xs font-semibold cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <div>
                <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.paySalary}</h3>
                <p className="text-xs text-[#9E7D45] dark:text-[#C6A46C] font-semibold">{payEmp.name}</p>
              </div>
              <button type="button" onClick={() => setPayEmp(null)} className="p-1.5 rounded-lg text-[#7A847E] cursor-pointer">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handlePaySalary} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
                <input type="date" required value={payDate} onChange={(e) => setPayDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.month}</label>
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
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setPayEmp(null)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] dark:bg-[#9E7D45] text-white text-xs font-semibold cursor-pointer"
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
