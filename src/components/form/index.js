import React, { useRef, useState } from "react";
import "./index.css";

const courses = ['BCA', 'BBA', 'MBA', 'MCA'];
const branches = ['CSE', 'IT', 'ECE', 'Civil'];
const empty = () => ({ studentName: '', mobileNum: '', email: '', fatherName: '', motherName: '', course: '', dob: '', gender: '', branches: [], photo: null, address: '' });

export function validate(data) {
  if (data.studentName.trim().length < 2) return 'Enter a fictional student name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return 'Enter a valid fictional email address.';
  if (data.mobileNum && !/^\+?[\d\s()-]{7,20}$/.test(data.mobileNum)) return 'Enter a valid fictional mobile number or leave it blank.';
  if (!courses.includes(data.course)) return 'Choose a course.';
  if (!data.branches.length || data.branches.some(branch => !branches.includes(branch))) return 'Choose at least one branch.';
  if (data.dob && new Date(data.dob + 'T00:00:00') > new Date()) return 'Date of birth cannot be in the future.';
  if (data.photo && (!['image/jpeg','image/png','image/webp'].includes(data.photo.type) || data.photo.size > 2 * 1024 * 1024)) return 'Select a JPEG, PNG or WebP image under 2 MB, or leave the photo blank.';
  return '';
}

function Form() {
  const [data, setData] = useState(empty);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);
  const fileRef = useRef(null);
  const today = new Date();
  const currentDate = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');

  function handleChange(event) {
    const { name, value, type, files } = event.target;
    setReceipt(null);setError('');
    setData(previous => ({...previous, [name]: type === 'file' ? files?.[0] || null : value}));
  }
  function handleBranchChange(event) {
    const { value, checked } = event.target;
    setReceipt(null);setError('');
    setData(previous => ({...previous, branches: checked ? [...new Set([...previous.branches, value])] : previous.branches.filter(branch => branch !== value)}));
  }
  function handleSubmit(event) {
    event.preventDefault();
    const message = validate(data);
    if (message) {setError(message);return;}
    setReceipt({course: data.course, branches: data.branches.join(', '), examplePhoto: Boolean(data.photo)});
    setError('');
  }
  function reset() {
    setData(empty());setReceipt(null);setError('');
    if (fileRef.current) fileRef.current.value = '';
  }
  const textField = (name, label, attributes = {}) => <div className="field"><label htmlFor={name}>{label}</label><input id={name} name={name} value={data[name]} onChange={handleChange} {...attributes}/></div>;

  return <div className="form-container">
    <aside className="form-intro"><span className="eyebrow">REACT FORM ASSIGNMENT</span><h1>Student registration demo</h1><p>Practice a controlled form with text inputs, course selection, radio buttons, checkboxes and file validation.</p><div className="privacy-note"><strong>For learning only.</strong><p>Use fictional details and sample images. This is not an actual admission portal. Nothing is sent, logged or saved to persistent storage.</p></div><ol><li>Enter fictional details.</li><li>Choose course and branch.</li><li>Review the local result.</li></ol></aside>
    <form className="form-box" onSubmit={handleSubmit} noValidate>
      <div className="form-heading"><span className="eyebrow">01 / DEMO DETAILS</span><h2>Registration form</h2><p>Fields marked * are required. All other details are optional.</p></div>
      {textField('studentName', 'Student alias *', {type:'text', required:true, minLength:2,maxLength:60,placeholder:'Demo Student',autoComplete:'off'})}
      <div className="row">{textField('mobileNum','Fictional mobile number',{type:'tel',placeholder:'+00 123456789',maxLength:20,autoComplete:'off'})}{textField('email','Fictional email *',{type:'email',required:true,placeholder:'student@example.test',maxLength:120,autoComplete:'off'})}</div>
      <div className="row">{textField('fatherName','Fictional father name',{type:'text',maxLength:60,autoComplete:'off'})}{textField('motherName','Fictional mother name',{type:'text',maxLength:60,autoComplete:'off'})}</div>
      <div className="row">
        <div className="field"><label htmlFor="course">Course *</label><select id="course" name="course" value={data.course} onChange={handleChange} required><option value="">Select course</option>{courses.map(course => <option key={course}>{course}</option>)}</select></div>
        {textField('dob','Sample date of birth',{type:'date',max:currentDate})}
      </div>
      <fieldset><legend>Gender (optional)</legend><div className="choice-group">{['Male','Female'].map(gender => <label key={gender}><input type="radio" name="gender" value={gender} checked={data.gender === gender} onChange={handleChange}/>{gender}</label>)}</div></fieldset>
      <fieldset><legend>Select branch *</legend><div className="choice-group">{branches.map(branch => <label key={branch}><input type="checkbox" checked={data.branches.includes(branch)} value={branch} onChange={handleBranchChange}/>{branch}</label>)}</div></fieldset>
      <div className="field"><label htmlFor="photo">Sample image (optional)</label><input id="photo" type="file" name="photo" accept="image/jpeg,image/png,image/webp" ref={fileRef} onChange={handleChange}/><small>JPEG, PNG or WebP, up to 2 MB. Selected files stay on this device.</small></div>
      <div className="field"><label htmlFor="address">Fictional address (optional)</label><textarea id="address" name="address" rows={3} maxLength={300} value={data.address} onChange={handleChange} autoComplete="off"/></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="actions"><button type="submit" className="submit-btn">Review demo registration</button><button type="button" className="reset-btn" onClick={reset}>Reset form</button></div>
      {receipt && <section role="status" className="receipt"><h3>Demo registration reviewed</h3><p><strong>Course:</strong> {receipt.course} · <strong>Branches:</strong> {receipt.branches}</p><p>{receipt.examplePhoto ? 'A valid sample image was selected. ' : ''}The result is local; no application was submitted.</p></section>}
    </form>
  </div>;
}
export default Form;
