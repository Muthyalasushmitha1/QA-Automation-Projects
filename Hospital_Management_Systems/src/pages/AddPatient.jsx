
import React, { useEffect, useMemo, useState } from "react";
import "../styles/AddPatient.css";

/* ====== Constants & Options ====== */
const LS_KEY = "patients";

const MEDICAL_OPTIONS = ["Diabetes", "BP", "Heart Disease", "Asthma", "Other"];

const DOCTORS = [
  { name: "Dr. Sharma", department: "Cardiology" },
  { name: "Dr. Iyer", department: "General Medicine" },
  { name: "Dr. Patel", department: "ENT" },
];

const initialForm = {
  fullName: "",
  gender: "",
  dob: "",
  age: "",
  bloodGroup: "",
  photoFile: null,
  photoPreview: "",

  email: "",
  phone: "",
  emergencyPhone: "",
  address: "",
  city: "",
  state: "",
  zip: "",

  conditions: [], // now an array
  allergies: "",
  medications: "",
  heightCm: "",
  weightKg: "",

  admissionType: "",
  doctor: "",
  department: "",
  appointmentDateTime: "",
  roomRequired: false,
};

/* ====== Small reusable components ====== */

const TextInput = ({ label, name, value, onChange, type = "text", required, error, placeholder, readOnly }) => (
  <div className="field">
    <label>
      {label} {required && <span className="required-star">*</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      readOnly={readOnly}
    />
    {error && <small className="error-text">{error}</small>}
  </div>
);

const SelectInput = ({ label, name, value, onChange, options = [], required, error }) => (
  <div className="field">
    <label>
      {label} {required && <span className="required-star">*</span>}
    </label>
    <select id={name} name={name} value={value} onChange={onChange}>
      <option value="">{`Select ${label}`}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
    {error && <small className="error-text">{error}</small>}
  </div>
);

const CheckboxGroup = ({ label, options = [], selected = [], onChange }) => (
  <div className="field field-full">
    <label>{label}</label>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {options.map((opt) => {
        const isChecked = selected.includes(opt);
        return (
          <label key={opt} style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input
              type="checkbox"
              value={opt}
              checked={isChecked}
              onChange={(e) => {
                const checked = e.target.checked;
                if (checked) onChange([...selected, opt]);
                else onChange(selected.filter((s) => s !== opt));
              }}
            />
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
  </div>
);

/* ====== Main component ====== */
const AddPatient = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ type: "", message: "" });

  // patients state (keeps in sync with localStorage)
  const [patients, setPatients] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // sync across tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === LS_KEY) {
        try {
          setPatients(JSON.parse(e.newValue || "[]"));
        } catch {
          setPatients([]);
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // age auto-calc when dob changes
  useEffect(() => {
    if (!form.dob) {
      setForm((f) => ({ ...f, age: "" }));
      return;
    }
    const dobDate = new Date(form.dob);
    if (isNaN(dobDate.getTime())) {
      setForm((f) => ({ ...f, age: "" }));
      return;
    }
    const today = new Date();
    let age = today.getFullYear() - dobDate.getFullYear();
    const m = today.getMonth() - dobDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) age--;
    setForm((f) => ({ ...f, age: String(age >= 0 ? age : "") }));
  }, [form.dob]);

  // derive department when doctor changes
  useEffect(() => {
    if (!form.doctor) return;
    const found = DOCTORS.find((d) => d.name === form.doctor);
    if (found && found.department !== form.department) {
      setForm((f) => ({ ...f, department: found.department }));
    }
    // if doctor cleared, do not override manual department
    // user can still change department manually if needed
  }, [form.doctor]); // eslint-disable-line

  /* ====== Helpers ====== */

  const showToast = (type, message, timeout = 2500) => {
    setToast({ type, message });
    setTimeout(() => setToast({ type: "", message: "" }), timeout);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // special-case doctor so we can derive department (also handled by effect)
    if (name === "doctor") {
      setForm((prev) => ({ ...prev, [name]: value }));
      return;
    }

    if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: checked }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  /* ====== Photo upload ====== */
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isValidType =
      file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/jpg";
    if (!isValidType) {
      showToast("error", "Only JPG or PNG images are allowed");
      return;
    }
    const isValidSize = file.size <= 2 * 1024 * 1024; // 2MB
    if (!isValidSize) {
      showToast("error", "Image must be under 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, photoFile: file, photoPreview: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setForm((prev) => ({ ...prev, photoFile: null, photoPreview: "" }));
  };

  /* ====== Validation ====== */
  const validate = () => {
    const errs = {};

    // full name
    if (!form.fullName || form.fullName.trim().length < 3) errs.fullName = "Full name must be at least 3 characters";

    // gender
    if (!form.gender) errs.gender = "Gender is required";

    // dob
    if (!form.dob) errs.dob = "Date of birth is required";

    // blood group
    if (!form.bloodGroup) errs.bloodGroup = "Blood group is required";

    // email
    if (!form.email) errs.email = "Email is required";
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) errs.email = "Enter a valid email address";
    }

    // phone
    if (!form.phone) errs.phone = "Phone number is required";
    else {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(form.phone)) errs.phone = "Phone must be exactly 10 digits";
    }

    // emergency optional
    if (form.emergencyPhone) {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(form.emergencyPhone)) errs.emergencyPhone = "Emergency contact must be 10 digits";
    }

    // address / city / state / zip
    if (!form.address) errs.address = "Address is required";
    if (!form.city) errs.city = "City is required";
    if (!form.state) errs.state = "State is required";

    if (!form.zip) errs.zip = "ZIP Code is required";
    else {
      const zipRegex = /^\d{6}$/;
      if (!zipRegex.test(form.zip)) errs.zip = "ZIP Code must be exactly 6 digits";
    }

    // medical: at least one medical detail or checkbox selection
    const hasAnyMedical =
      (form.conditions && form.conditions.length > 0) ||
      (form.allergies && form.allergies.trim().length > 0) ||
      (form.medications && form.medications.trim().length > 0);

    if (!hasAnyMedical) errs.medicalSummary = "Add at least one medical detail (Conditions, Allergies, or Medications)";

    // height/weight numeric
    if (form.heightCm && !/^\d+(\.\d+)?$/.test(String(form.heightCm))) errs.heightCm = "Height must be numeric";
    if (form.weightKg && !/^\d+(\.\d+)?$/.test(String(form.weightKg))) errs.weightKg = "Weight must be numeric";

    // duplicates check (live patients state)
    const emailExists = patients.some((p) => p.email === form.email);
    const phoneExists = patients.some((p) => p.phone === form.phone);
    if (emailExists) errs.email = "Email already exists";
    if (phoneExists) errs.phone = "Phone number already exists";

    setErrors(errs);
    return errs;
  };

  /* ====== canSave quick check (no side effects) ====== */
  const canSave = useMemo(() => {
    const nameOk = form.fullName && form.fullName.trim().length >= 3;
    const genderOk = !!form.gender;
    const dobOk = !!form.dob;
    const bloodOk = !!form.bloodGroup;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email || "");
    const phoneOk = /^\d{10}$/.test(form.phone || "");
    const addressOk = !!form.address;
    const cityOk = !!form.city;
    const stateOk = !!form.state;
    const zipOk = /^\d{6}$/.test(form.zip || "");

    const hasMedical = (form.conditions && form.conditions.length > 0) || (form.allergies && form.allergies.trim().length > 0) || (form.medications && form.medications.trim().length > 0);

    return nameOk && genderOk && dobOk && bloodOk && emailOk && phoneOk && addressOk && cityOk && stateOk && zipOk && hasMedical;
  }, [
    form.fullName,
    form.gender,
    form.dob,
    form.bloodGroup,
    form.email,
    form.phone,
    form.address,
    form.city,
    form.state,
    form.zip,
    form.conditions,
    form.allergies,
    form.medications,
  ]);

  /* ====== Generate patient id ====== */
  const generatePatientId = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `PAT-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
  };

  /* ====== Submit handler ====== */
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      showToast("error", "Please fix validation errors");
      return;
    }

    const newPatient = {
      patientId: generatePatientId(),
      ...form,
      conditionsList: form.conditions.slice(), // already array
      createdAt: new Date().toISOString(),
    };

    try {
      const next = [...patients, newPatient];
      localStorage.setItem(LS_KEY, JSON.stringify(next));
      setPatients(next);
      showToast("success", "Patient added successfully");
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to save patient");
    }
  };

  /* ====== JSX ====== */
  return (
    <div className="add-patient-wrapper">
      <div className="add-patient-container">
        <div className="header">
          <h1 className="page-title">
            Add Patient <span>(Admin Dashboard)</span>
          </h1>
        </div>

        {toast.message && (
          <div
            className={`toast ${toast.type === "success" ? "toast-success" : "toast-error"}`}
            style={{
              position: "fixed",
              top: 16,
              right: 16,
              padding: "10px 14px",
              borderRadius: 6,
              color: "#fff",
              background: toast.type === "success" ? "#16a34a" : "#dc2626",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              zIndex: 50,
            }}
          >
            {toast.message}
          </div>
        )}

        <form className="form" onSubmit={handleSubmit}>
          {/* Personal */}
          <div className="card">
            <h2>Personal Information</h2>

            <div className="grid">
              <TextInput label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} required error={errors.fullName} />
              <SelectInput label="Gender" name="gender" value={form.gender} onChange={handleChange} options={["Male", "Female", "Other"]} required error={errors.gender} />
              <TextInput label="Date of Birth" name="dob" type="date" value={form.dob} onChange={handleChange} required error={errors.dob} />
              <TextInput label="Age" name="age" value={form.age} readOnly />
              <SelectInput label="Blood Group" name="bloodGroup" value={form.bloodGroup} onChange={handleChange} options={["A+","A-","B+","B-","O+","O-","AB+","AB-"]} required error={errors.bloodGroup} />

              <div className="photo-upload-wrapper">
                <label>Upload Photo</label>
                <div className="photo-preview">
                  {form.photoPreview ? (
                    <img src={form.photoPreview} alt="Profile Preview" style={{ height: "80px", width: "80px", borderRadius: "50%", objectFit: "cover" }} />
                  ) : (
                    <span className="camera-icon">📷</span>
                  )}
                </div>
                <input type="file" accept="image/*" onChange={handlePhotoChange} />
                <button type="button" className="remove-photo" onClick={removePhoto}>
                  Remove Photo
                </button>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="card">
            <h2>Contact Information</h2>
            <div className="grid">
              <TextInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} required error={errors.email} />
              <TextInput label="Phone Number" name="phone" value={form.phone} onChange={handleChange} required error={errors.phone} />
              <TextInput label="Emergency Contact Number (Optional)" name="emergencyPhone" value={form.emergencyPhone} onChange={handleChange} error={errors.emergencyPhone} />
              <TextInput label="Address" name="address" value={form.address} onChange={handleChange} required error={errors.address} />
              <TextInput label="City" name="city" value={form.city} onChange={handleChange} required error={errors.city} />
              <TextInput label="State" name="state" value={form.state} onChange={handleChange} required error={errors.state} />
              <TextInput label="ZIP Code" name="zip" value={form.zip} onChange={handleChange} required error={errors.zip} />
            </div>
          </div>

          {/* Medical */}
          <div className="card">
            <h2>Medical Information</h2>
            <div className="grid">
              <CheckboxGroup label="Existing Medical Conditions" options={MEDICAL_OPTIONS} selected={form.conditions} onChange={(arr) => setForm((p) => ({ ...p, conditions: arr }))} />
              <TextInput label="Allergies (Optional)" name="allergies" value={form.allergies} onChange={handleChange} />
              <TextInput label="Current Medications (Optional)" name="medications" value={form.medications} onChange={handleChange} />
              <TextInput label="Height (cm) (Optional)" name="heightCm" type="number" value={form.heightCm} onChange={handleChange} error={errors.heightCm} />
              <TextInput label="Weight (kg) (Optional)" name="weightKg" type="number" value={form.weightKg} onChange={handleChange} error={errors.weightKg} />
              {errors.medicalSummary && (
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <small className="error-text">{errors.medicalSummary}</small>
                </div>
              )}
            </div>
          </div>

          {/* Admission */}
          <div className="card">
            <h2>Admission Details (Optional)</h2>
            <div className="grid">
              <SelectInput label="Admission Type" name="admissionType" value={form.admissionType} onChange={handleChange} options={["OPD", "Emergency", "General Admission"]} />
              <div className="field">
                <label>Doctor Assigned</label>
                <select name="doctor" value={form.doctor} onChange={handleChange}>
                  <option value="">Select Doctor</option>
                  {DOCTORS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Department</label>
                <select name="department" value={form.department} onChange={handleChange}>
                  <option value="">Select Department</option>
                  {[...new Set(DOCTORS.map((d) => d.department))].map((dep) => (
                    <option key={dep} value={dep}>
                      {dep}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Appointment Date &amp; Time</label>
                <input type="datetime-local" name="appointmentDateTime" value={form.appointmentDateTime} onChange={handleChange} />
              </div>

              <div className="checkboxField" style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center" }}>
                <input type="checkbox" id="room" name="roomRequired" checked={form.roomRequired} onChange={handleChange} />
                <label htmlFor="room">Room/Bed Required</label>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="actions" style={{ marginTop: 6 }}>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => {
                setForm(initialForm);
                setErrors({});
              }}
            >
              Cancel
            </button>

            <button type="submit" className="btn btn-save" disabled={!canSave}>
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPatient;
