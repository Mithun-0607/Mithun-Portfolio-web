import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const projectInitialForm = {
  title: '',
  description: '',
  technologies: 'Java, Python, C, Node.js, Express',
  github: '',
  demo: '',
  image: '',
};

const certificateInitialForm = {
  title: '',
  organization: '',
  issueDate: '',
  description: '',
  skills: '',
  image: '',
  pdf: '',
  certificateLink: '',
};

function Admin() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(projectInitialForm);
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [profile, setProfile] = useState(null);
  const [profileForm, setProfileForm] = useState({
    name: '',
    role: '',
    about: '',
    phone: '',
    email: '',
    github: '',
    linkedin: '',
    resume: '',
  });
  const [profileStatus, setProfileStatus] = useState('');
  const [profileSubmitting, setProfileSubmitting] = useState(false);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const [profileResumeFile, setProfileResumeFile] = useState(null);
  const [resumeUploading, setResumeUploading] = useState(false);
  const [resumeStatus, setResumeStatus] = useState('');

  const [certificates, setCertificates] = useState([]);
  const [certificateForm, setCertificateForm] = useState(certificateInitialForm);
  const [certificateEditId, setCertificateEditId] = useState(null);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);
  const [certificateStatus, setCertificateStatus] = useState('');
  const [certificateSubmitting, setCertificateSubmitting] = useState(false);
  const [certificateImagePreview, setCertificateImagePreview] = useState('');
  const [certificatePdfName, setCertificatePdfName] = useState('');
  const [certificateImageFile, setCertificateImageFile] = useState(null);
  const [certificatePdfFile, setCertificatePdfFile] = useState(null);

  const token = localStorage.getItem('authToken');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetchProfile();
    fetchProjects();
    fetchCertificates();
  }, [token]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/profile');
      setProfile(response.data);
      setProfileForm({
        name: response.data.name || '',
        role: response.data.role || '',
        about: response.data.about || '',
        phone: response.data.phone || '',
        email: response.data.email || '',
        github: response.data.github || '',
        linkedin: response.data.linkedin || '',
        resume: response.data.resume || '',
      });
      setProfileImagePreview(response.data.profileImage || '');
    } catch (error) {
      console.error(error);
      setProfileStatus('Unable to load profile.');
    }
  };

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/projects', { headers });
      setProjects(response.data);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) {
        localStorage.removeItem('authToken');
        navigate('/login');
      }
      setStatus('Unable to load projects.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCertificates = async () => {
    try {
      const response = await axios.get('/api/certificates');
      setCertificates(response.data);
    } catch (error) {
      console.error(error);
      setCertificateStatus('Unable to load certificates.');
    }
  };

  const resetForm = () => {
    setForm(projectInitialForm);
    setEditId(null);
    setStatus('');
  };

  const resetCertificateForm = () => {
    setCertificateForm(certificateInitialForm);
    setCertificateEditId(null);
    setCertificateImageFile(null);
    setCertificatePdfFile(null);
    setCertificateImagePreview('');
    setCertificatePdfName('');
    setCertificateStatus('');
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus('');

    const projectPayload = {
      ...form,
      technologies: form.technologies.split(',').map((technology) => technology.trim()).filter(Boolean),
    };

    try {
      if (editId) {
        await axios.put(`/api/projects/${editId}`, projectPayload, { headers });
        setStatus('Project updated successfully.');
      } else {
        await axios.post('/api/projects', projectPayload, { headers });
        setStatus('Project added successfully.');
      }
      resetForm();
      fetchProjects();
    } catch (error) {
      console.error(error);
      setStatus(error.response?.data?.error || 'Unable to save project.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditProject = (project) => {
    setEditId(project._id);
    setForm({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(', '),
      github: project.github,
      demo: project.demo,
      image: project.image,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await axios.delete(`/api/projects/${projectId}`, { headers });
      setStatus('Project deleted successfully.');
      fetchProjects();
    } catch (error) {
      console.error(error);
      setStatus('Unable to delete project.');
    }
  };

  const openCertificateModal = (certificate) => {
    if (certificate) {
      setCertificateEditId(certificate._id);
      setCertificateForm({
        title: certificate.title,
        organization: certificate.organization,
        issueDate: certificate.issueDate ? new Date(certificate.issueDate).toISOString().slice(0, 10) : '',
        description: certificate.description,
        skills: certificate.skills.join(', '),
        image: certificate.image,
        pdf: certificate.pdf,
        certificateLink: certificate.certificateLink || '',
      });
      setCertificateImagePreview(certificate.image);
      setCertificatePdfName(certificate.pdf?.split('/').pop() || 'Current PDF');
    } else {
      resetCertificateForm();
    }
    setCertificateModalOpen(true);
  };

  const closeCertificateModal = () => {
    setCertificateModalOpen(false);
    resetCertificateForm();
  };

  const handleCertificateImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setCertificateImageFile(file);
      setCertificateImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCertificatePdfChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setCertificatePdfFile(file);
      setCertificatePdfName(file.name);
    }
  };

  const handleCertificateSubmit = async (event) => {
    event.preventDefault();
    setCertificateSubmitting(true);
    setCertificateStatus('');

    const formData = new FormData();
    formData.append('title', certificateForm.title);
    formData.append('organization', certificateForm.organization);
    formData.append('issueDate', certificateForm.issueDate);
    formData.append('description', certificateForm.description);
    formData.append('skills', certificateForm.skills);
    formData.append('certificateLink', certificateForm.certificateLink);

    if (certificateImageFile) {
      formData.append('image', certificateImageFile);
    } else if (certificateForm.image) {
      formData.append('image', certificateForm.image);
    }

    if (certificatePdfFile) {
      formData.append('pdf', certificatePdfFile);
    } else if (certificateForm.pdf) {
      formData.append('pdf', certificateForm.pdf);
    }

    try {
      if (certificateEditId) {
        await axios.put(`/api/certificates/${certificateEditId}`, formData, {
          headers,
        });
        setCertificateStatus('Certificate updated successfully.');
      } else {
        await axios.post('/api/certificates', formData, {
          headers,
        });
        setCertificateStatus('Certificate added successfully.');
      }
      fetchCertificates();
      closeCertificateModal();
    } catch (error) {
      console.error(error);
      setCertificateStatus(error.response?.data?.error || 'Unable to save certificate.');
    } finally {
      setCertificateSubmitting(false);
    }
  };

  const handleEditCertificate = (certificate) => {
    openCertificateModal(certificate);
  };

  const handleDeleteCertificate = async (certificateId) => {
    if (!window.confirm('Delete this certificate permanently?')) return;
    try {
      await axios.delete(`/api/certificates/${certificateId}`, { headers });
      setCertificateStatus('Certificate deleted successfully.');
      fetchCertificates();
    } catch (error) {
      console.error(error);
      setCertificateStatus('Unable to delete certificate.');
    }
  };

  const handlePreviewCertificate = (certificate) => {
    if (certificate.pdf) {
      window.open(certificate.pdf, '_blank');
    }
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setProfileSubmitting(true);
    setProfileStatus('');

    try {
      const response = await axios.put('/api/profile', profileForm, { headers });
      setProfile(response.data);
      setProfileStatus('Profile updated successfully.');
      setProfileImagePreview(response.data.profileImage || profileImagePreview);
    } catch (error) {
      console.error(error);
      setProfileStatus(error.response?.data?.error || 'Unable to save profile.');
    } finally {
      setProfileSubmitting(false);
    }
  };

  const handleProfileImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileImageFile(file);
      setProfileImagePreview(URL.createObjectURL(file));
    }
  };

  const handleProfileImageUpload = async () => {
    if (!profileImageFile) {
      setProfileStatus('Please choose an image before uploading.');
      return;
    }

    setImageUploading(true);
    setProfileStatus('');
    setResumeStatus('');

    try {
      const formData = new FormData();
      formData.append('profileImage', profileImageFile);
      const response = await axios.post('/api/profile/upload-image', formData, {
        headers,
      });
      setProfile(response.data);
      setProfileImagePreview(response.data.profileImage || '');
      setProfileImageFile(null);
      setProfileStatus('Profile image uploaded successfully.');
    } catch (error) {
      console.error(error);
      setProfileStatus(error.response?.data?.error || 'Unable to upload profile image.');
    } finally {
      setImageUploading(false);
    }
  };

  const handleProfileResumeChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileResumeFile(file);
    }
  };

  const handleProfileResumeUpload = async () => {
    if (!profileResumeFile) {
      setResumeStatus('Please choose a resume file before uploading.');
      return;
    }

    setResumeUploading(true);
    setResumeStatus('');
    setProfileStatus('');

    try {
      const formData = new FormData();
      formData.append('resume', profileResumeFile);
      const response = await axios.post('/api/profile/upload-resume', formData, {
        headers,
      });
      setProfile(response.data);
      setProfileForm((prev) => ({ ...prev, resume: response.data.resume }));
      setProfileResumeFile(null);
      setResumeStatus('Resume uploaded successfully.');
    } catch (error) {
      console.error(error);
      setResumeStatus(error.response?.data?.error || 'Unable to upload resume.');
    } finally {
      setResumeUploading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-cyan-300">Admin Dashboard</h1>
            <p className="text-sm text-slate-400">Manage profile, upload your picture, update about info, add skills, and CRUD projects and certificates from a secure admin dashboard.</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="self-start rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500/20 md:self-center"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 space-y-10">
        <section className="rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Profile Management</h2>
              <p className="mt-2 text-slate-400">Update your bio, contact links, resume link, and upload the profile image for the homepage.</p>
            </div>
            <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">{profile ? 'Profile loaded' : 'Loading...'}</span>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
            <form onSubmit={handleProfileSubmit} className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Name
                  <input
                    value={profileForm.name}
                    onChange={(event) => setProfileForm({ ...profileForm, name: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Role / Title
                  <input
                    value={profileForm.role}
                    onChange={(event) => setProfileForm({ ...profileForm, role: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm text-slate-300">
                About
                <textarea
                  value={profileForm.about}
                  onChange={(event) => setProfileForm({ ...profileForm, about: event.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400 resize-none"
                  rows={5}
                  required
                />
              </label>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Email
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(event) => setProfileForm({ ...profileForm, email: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Phone
                  <input
                    value={profileForm.phone}
                    onChange={(event) => setProfileForm({ ...profileForm, phone: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  GitHub URL
                  <input
                    value={profileForm.github}
                    onChange={(event) => setProfileForm({ ...profileForm, github: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  LinkedIn URL
                  <input
                    value={profileForm.linkedin}
                    onChange={(event) => setProfileForm({ ...profileForm, linkedin: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm text-slate-300">
                Resume Link
                <input
                  value={profileForm.resume}
                  onChange={(event) => setProfileForm({ ...profileForm, resume: event.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  placeholder="/resume.pdf or https://..."
                />
              </label>

              <label className="block text-sm text-slate-300">
                Resume Upload (PDF)
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleProfileResumeChange}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </label>

              <div className="flex flex-wrap gap-4 items-center">
                <button
                  type="button"
                  onClick={handleProfileResumeUpload}
                  disabled={resumeUploading}
                  className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
                >
                  {resumeUploading ? 'Uploading resume...' : 'Upload Resume'}
                </button>
                {resumeStatus && <p className="text-sm text-cyan-200">{resumeStatus}</p>}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="submit"
                  disabled={profileSubmitting}
                  className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
                >
                  Save Profile
                </button>
                <button
                  type="button"
                  onClick={fetchProfile}
                  className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-cyan-400"
                >
                  Reset
                </button>
              </div>

              {profileStatus && <p className="text-sm text-cyan-200">{profileStatus}</p>}
            </form>

            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Profile Image</p>
              <div className="mt-6 flex flex-col gap-4">
                <div className="overflow-hidden rounded-full border border-white/10 bg-slate-900 p-1 shadow-lg">
                  <img
                    src={profileImagePreview || '/profile.jpg'}
                    alt="Profile preview"
                    className="h-52 w-52 rounded-full object-cover"
                  />
                </div>
                <label className="block text-sm text-slate-300">
                  Choose a new image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleProfileImageUpload}
                  disabled={imageUploading}
                  className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
                >
                  {imageUploading ? 'Uploading...' : 'Upload Profile Image'}
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
            <h2 className="text-3xl font-semibold text-white">{editId ? 'Edit Project' : 'Add New Project'}</h2>
            <p className="mt-3 text-slate-400">Add or update your portfolio projects with GitHub and demo links.</p>

            <form onSubmit={handleProjectSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Title
                  <input
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Image URL
                  <input
                    value={form.image}
                    onChange={(event) => setForm({ ...form, image: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    placeholder="https://..."
                    required
                  />
                </label>
              </div>

              <label className="block text-sm text-slate-300">
                Description
                <textarea
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  className="mt-3 h-28 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 resize-none"
                  required
                />
              </label>

              <label className="block text-sm text-slate-300">
                Technology Stack
                <input
                  value={form.technologies}
                  onChange={(event) => setForm({ ...form, technologies: event.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  placeholder="Comma-separated technologies"
                  required
                />
              </label>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  GitHub URL
                  <input
                    value={form.github}
                    onChange={(event) => setForm({ ...form, github: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    placeholder="https://github.com/..."
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Live Demo
                  <input
                    value={form.demo}
                    onChange={(event) => setForm({ ...form, demo: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    placeholder="https://..."
                    required
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
                >
                  {editId ? 'Update Project' : 'Add Project'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-cyan-400"
                >
                  Reset
                </button>
              </div>

              {status && <p className="text-sm text-cyan-200">{status}</p>}
            </form>
          </section>

          <section className="rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-white">Project Library</h2>
                <p className="mt-2 text-slate-400">Edit or remove projects visible on the homepage.</p>
              </div>
              <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">{projects.length} projects</span>
            </div>

            <div className="mt-8 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-300">Loading projects...</div>
              ) : projects.length ? (
                projects.map((project) => (
                  <div key={project._id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-white">{project.title}</p>
                        <p className="mt-2 text-slate-400 line-clamp-2">{project.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditProject(project)}
                          className="rounded-full bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-cyan-500/20"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project._id)}
                          className="rounded-full bg-red-600/20 px-4 py-2 text-sm text-red-200 transition hover:bg-red-600/30"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-300">
                  No projects have been added yet.
                </div>
              )}
            </div>
          </section>
        </div>

        <section className="rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Manage Certificates</h2>
              <p className="mt-2 text-slate-400">Add, edit, preview, and delete certificates shown on the portfolio.</p>
            </div>
            <button
              type="button"
              onClick={() => openCertificateModal()}
              className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Add Certificate
            </button>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {certificates.length ? (
              certificates.map((certificate) => (
                <div key={certificate._id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <img
                      src={certificate.image}
                      alt={certificate.title}
                      className="h-28 w-28 flex-none rounded-3xl object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">{certificate.organization}</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{certificate.title}</h3>
                      <p className="mt-2 text-slate-400">Issued {new Date(certificate.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                      <p className="mt-3 text-slate-300 line-clamp-3">{certificate.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {certificate.skills.map((skill) => (
                          <span key={skill} className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-100">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handlePreviewCertificate(certificate)}
                      className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-cyan-500/20"
                    >
                      Preview PDF
                    </button>
                    <a
                      href={certificate.pdf}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-3xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      Download PDF
                    </a>
                    <button
                      type="button"
                      onClick={() => handleEditCertificate(certificate)}
                      className="rounded-3xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan-400"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCertificate(certificate._id)}
                      className="rounded-3xl border border-red-500/20 bg-red-600/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-600/20"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-300">
                No certificates have been added yet.
              </div>
            )}
          </div>
        </section>
      </main>

      {certificateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-10">
          <div className="w-full max-w-3xl overflow-hidden rounded-4xl border border-white/10 bg-slate-900/95 p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-white">{certificateEditId ? 'Edit Certificate' : 'Add Certificate'}</h2>
                <p className="mt-2 text-slate-400">Upload certificate details, image, and PDF for the portfolio.</p>
              </div>
              <button
                type="button"
                onClick={closeCertificateModal}
                className="rounded-full bg-white/5 px-4 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCertificateSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Certificate Title
                  <input
                    value={certificateForm.title}
                    onChange={(event) => setCertificateForm({ ...certificateForm, title: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Issuing Organization
                  <input
                    value={certificateForm.organization}
                    onChange={(event) => setCertificateForm({ ...certificateForm, organization: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Issue Date
                  <input
                    type="date"
                    value={certificateForm.issueDate}
                    onChange={(event) => setCertificateForm({ ...certificateForm, issueDate: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Certificate Link (optional)
                  <input
                    value={certificateForm.certificateLink}
                    onChange={(event) => setCertificateForm({ ...certificateForm, certificateLink: event.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                    placeholder="https://..."
                  />
                </label>
              </div>

              <label className="block text-sm text-slate-300">
                Description
                <textarea
                  value={certificateForm.description}
                  onChange={(event) => setCertificateForm({ ...certificateForm, description: event.target.value })}
                  className="mt-3 h-28 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 resize-none"
                  required
                />
              </label>

              <label className="block text-sm text-slate-300">
                Skills Learned
                <input
                  value={certificateForm.skills}
                  onChange={(event) => setCertificateForm({ ...certificateForm, skills: event.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  placeholder="Comma-separated skills"
                  required
                />
              </label>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Certificate Image Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCertificateImageChange}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  />
                  {certificateImagePreview && (
                    <img
                      src={certificateImagePreview}
                      alt="Certificate preview"
                      className="mt-3 h-44 w-full rounded-3xl object-cover"
                    />
                  )}
                </label>

                <label className="block text-sm text-slate-300">
                  Certificate PDF Upload
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleCertificatePdfChange}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  />
                  {certificatePdfName && (
                    <p className="mt-3 rounded-3xl bg-slate-950/70 px-4 py-3 text-sm text-slate-200">
                      Selected file: {certificatePdfName}
                    </p>
                  )}
                </label>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="submit"
                  disabled={certificateSubmitting}
                  className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
                >
                  {certificateEditId ? 'Save Certificate' : 'Save Certificate'}
                </button>
                <button
                  type="button"
                  onClick={closeCertificateModal}
                  className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-cyan-400"
                >
                  Cancel
                </button>
              </div>

              {certificateStatus && <p className="text-sm text-cyan-200">{certificateStatus}</p>}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
