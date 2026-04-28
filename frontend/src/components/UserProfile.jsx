import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Settings,
  Bell,
  LogOut,
  X,
  ChevronRight,
  Phone,
  MapPin,
  Mail,
  Check,
  AlertCircle,
  Sun,
  Moon,
  Monitor,
  Globe,
  BellOff,
  BellRing,
  Camera,
  Trash2,
  Upload,
} from 'lucide-react';
import { getApiBase } from '../apiBase';

const API_BASE = getApiBase();

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getInitials(name = '') {
  return name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2) || 'U';
}

async function compressImage(file, size = 200) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = (img.height - minDim) / 2;
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

const picKey = (id) => `pp_${id}`;
const getStoredPic = (id) => (id ? localStorage.getItem(picKey(id)) || null : null);
const saveStoredPic = (id, url) => id && localStorage.setItem(picKey(id), url);
const removeStoredPic = (id) => id && localStorage.removeItem(picKey(id));

// ─── Initials Avatar ─────────────────────────────────────────────────────────
function InitialsAvatar({ name, className }) {
  const initials = getInitials(name);
  return (
    <div
      className={`bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center text-white font-bold font-heading select-none ${className}`}
    >
      {initials}
    </div>
  );
}

// ─── Avatar With Actions ──────────────────────────────────────────────────────
function AvatarWithActions({ user, profilePic, onPicChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const fileRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImage(file);
    saveStoredPic(user?.id, compressed);
    onPicChange(compressed);
    setMenuOpen(false);
    e.target.value = '';
  };

  const handleUseInitials = () => {
    removeStoredPic(user?.id);
    onPicChange(null);
    setMenuOpen(false);
  };

  return (
    <div ref={menuRef} className="relative flex-shrink-0">
      {/* Avatar */}
      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md ring-2 ring-primary/20">
        {profilePic ? (
          <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <InitialsAvatar name={user?.username} className="w-full h-full text-lg" />
        )}
      </div>

      {/* Edit button */}
      <button
        onClick={() => setMenuOpen((v) => !v)}
        className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-colors"
      >
        <Camera className="w-3 h-3 text-white" />
      </button>

      {/* Action sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-44 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 py-1.5 z-50"
          >
            <button
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Photo
            </button>
            <button
              onClick={handleUseInitials}
              className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              Use Initials
            </button>
            {profilePic && (
              <button
                onClick={handleUseInitials}
                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove Photo
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}

// ─── Profile Edit Panel ───────────────────────────────────────────────────────
function ProfilePanel({ user, onClose, onUserUpdate, profilePic, onPicChange }) {
  const [form, setForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess(false);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save');
      onUserUpdate(data.user);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-80 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-hidden"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <h3 className="font-heading font-bold text-gray-800 text-base">My Profile</h3>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Avatar row */}
      <div className="flex items-center gap-4 px-5 pb-4">
        <AvatarWithActions user={user} profilePic={profilePic} onPicChange={onPicChange} />
        <div>
          <p className="font-semibold text-gray-800 text-sm leading-tight">{form.username}</p>
          <p className="text-xs text-gray-400 truncate max-w-[180px]">{form.email}</p>
        </div>
      </div>

      <div className="h-px bg-gray-100 mx-5" />

      {/* Fields */}
      <div className="px-5 py-4 space-y-3">
        {[
          { key: 'username', label: 'Name', icon: User, placeholder: 'Your name' },
          { key: 'email', label: 'Email account', icon: Mail, placeholder: 'your@email.com' },
          { key: 'phone', label: 'Mobile number', icon: Phone, placeholder: 'Add number' },
          { key: 'location', label: 'Location', icon: MapPin, placeholder: 'Your city' },
        ].map(({ key, label, icon: Icon, placeholder }) => (
          <div key={key} className="flex items-center justify-between group">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">{label}</p>
                <input
                  type={key === 'email' ? 'email' : 'text'}
                  value={form[key]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full text-sm text-gray-700 bg-transparent border-none outline-none placeholder-gray-300 focus:text-primary transition-colors"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Error / Success */}
      <AnimatePresence>
        {(error || success) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`mx-5 mb-3 px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2 ${
              error ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'
            }`}
          >
            {error ? <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> : <Check className="w-3.5 h-3.5 flex-shrink-0" />}
            {error || 'Profile saved successfully!'}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Save Button */}
      <div className="px-5 pb-5">
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full py-2.5 bg-primary hover:bg-primary/90 active:scale-95 text-white font-semibold text-sm rounded-xl transition-all shadow-sm shadow-green-200 disabled:opacity-60"
        >
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </motion.div>
  );
}

// ─── Settings Panel ───────────────────────────────────────────────────────────
export function SettingsPanel({ onClose }) {
  const [theme, setTheme] = useState('Light');
  const [language, setLanguage] = useState('English');

  const themes = [
    { label: 'Light', icon: Sun },
    { label: 'Dark', icon: Moon },
    { label: 'System', icon: Monitor },
  ];
  const langs = ['English', 'Spanish', 'French', 'German', 'Hindi'];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-72 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <h3 className="font-heading font-bold text-gray-800 text-base">Settings</h3>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-5 pb-5 space-y-5">
        {/* Theme */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sun className="w-4 h-4 text-primary" />
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Theme</p>
          </div>
          <div className="flex gap-2">
            {themes.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setTheme(label)}
                className={`flex-1 flex flex-col items-center gap-1.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                  theme === label
                    ? 'bg-primary/10 border-primary/40 text-primary shadow-sm'
                    : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-primary/30 hover:text-primary'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-100" />

        {/* Language */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-primary" />
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Language</p>
          </div>
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 font-medium appearance-none cursor-pointer focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
            >
              {langs.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Notification Panel (standalone) ─────────────────────────────────────────
export function NotificationPanel({ onClose }) {
  const [mode, setMode] = useState('allow');
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-72 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <h3 className="font-heading font-bold text-gray-800 text-base">Notifications</h3>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="px-5 pb-5 space-y-3">
        <div className="flex items-center gap-2 mb-3">
          <Bell className="w-4 h-4 text-primary" />
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Notification Mode</p>
        </div>
        <div className="flex gap-2">
          {[
            { value: 'allow', label: 'Allow', icon: BellRing },
            { value: 'mute', label: 'Mute', icon: BellOff },
          ].map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setMode(value)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                mode === value
                  ? 'bg-primary/10 border-primary/40 text-primary shadow-sm'
                  : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-primary/30 hover:text-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Notification Sub-menu ────────────────────────────────────────────────────
function NotificationMenu({ onClose }) {
  const [mode, setMode] = useState('allow');
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.15 }}
      className="absolute right-full top-0 mr-2 w-36 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 py-1.5 overflow-hidden"
    >
      {[
        { value: 'allow', label: 'Allow', icon: BellRing },
        { value: 'mute', label: 'Mute', icon: BellOff },
      ].map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => { setMode(value); onClose(); }}
          className={`flex items-center gap-2.5 w-full px-3.5 py-2 text-sm font-medium transition-colors ${
            mode === value ? 'text-primary bg-primary/5' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
          }`}
        >
          <Icon className="w-3.5 h-3.5" />
          {label}
        </button>
      ))}
    </motion.div>
  );
}

// ─── Dropdown Menu ────────────────────────────────────────────────────────────
function DropdownMenu({ user, onProfile, onSettings, onLogout, onClose, profilePic }) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-56 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-visible py-2"
    >
      {/* User info row */}
      <div className="flex items-center gap-3 px-4 pt-2 pb-3">
        {profilePic ? (
          <img src={profilePic} alt={user?.username} className="w-10 h-10 rounded-full border-2 border-white shadow-md object-cover" />
        ) : (
          <InitialsAvatar name={user?.username} className="w-10 h-10 rounded-full text-sm" />
        )}
        <div className="min-w-0">
          <p className="text-sm font-bold text-gray-800 truncate">{user?.username}</p>
          <p className="text-xs text-gray-400 truncate max-w-[120px]">{user?.email}</p>
        </div>
      </div>

      <div className="h-px bg-gray-100 mx-3 mb-1" />

      {/* Menu items */}
      {[
        { icon: User, label: 'My Profile', onClick: onProfile },
        { icon: Settings, label: 'Settings', onClick: onSettings },
      ].map(({ icon: Icon, label, onClick }) => (
        <button
          key={label}
          onClick={onClick}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
        >
          <Icon className="w-4 h-4" />
          <span className="flex-1 text-left">{label}</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-40" />
        </button>
      ))}

      {/* Notification with sub-menu */}
      <div className="relative">
        <button
          onMouseEnter={() => setNotifOpen(true)}
          onMouseLeave={() => setNotifOpen(false)}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span className="flex-1 text-left">Notification</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-40" />
        </button>
        <AnimatePresence>
          {notifOpen && (
            <div
              onMouseEnter={() => setNotifOpen(true)}
              onMouseLeave={() => setNotifOpen(false)}
              className="absolute top-0 right-0"
            >
              <NotificationMenu onClose={() => setNotifOpen(false)} />
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="h-px bg-gray-100 mx-3 my-1" />

      {/* Logout */}
      <button
        onClick={onLogout}
        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors rounded-b-3xl"
      >
        <LogOut className="w-4 h-4" />
        <span>Log Out</span>
      </button>
    </motion.div>
  );
}

// ─── Main Export: UserProfileDropdown ────────────────────────────────────────
export default function UserProfileDropdown({ user, onLogout, onUserUpdate }) {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState(null);
  const [profilePic, setProfilePic] = useState(() => getStoredPic(user?.id));
  const containerRef = useRef(null);

  useEffect(() => {
    setProfilePic(getStoredPic(user?.id));
  }, [user?.id]);

  // Close everything when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setPanel(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handlePicChange = (pic) => setProfilePic(pic);

  const handleProfileClick = () => {
    setOpen(false);
    setPanel('profile');
  };

  const handleSettingsClick = () => {
    setOpen(false);
    setPanel('settings');
  };

  const handleLogout = () => {
    setOpen(false);
    setPanel(null);
    onLogout();
  };

  return (
    <div ref={containerRef} className="relative flex items-center gap-3 ml-2 pl-4 border-l border-gray-200/50">
      {/* Trigger — avatar + name */}
      <button
        onClick={() => { setOpen((v) => !v); setPanel(null); }}
        className="flex items-center gap-3 group focus:outline-none"
        aria-label="Open profile menu"
      >
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-r from-green-200 to-emerald-200 p-0.5 shadow-sm group-hover:shadow-md transition-shadow">
          {profilePic ? (
            <img src={profilePic} alt="Profile" className="w-full h-full object-cover rounded-full border-2 border-white" />
          ) : (
            <InitialsAvatar name={user?.username} className="w-full h-full rounded-full text-xs" />
          )}
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors">
            {user?.username || 'Chef'}
          </p>
          <p className="text-xs text-gray-500 truncate max-w-[100px]">Free Plan</p>
        </div>
      </button>

      {/* Floating panels — positioned below the trigger */}
      <div className="absolute top-[calc(100%+10px)] right-0 z-50">
        <AnimatePresence mode="wait">
          {open && !panel && (
            <DropdownMenu
              key="dropdown"
              user={user}
              onProfile={handleProfileClick}
              onSettings={handleSettingsClick}
              onLogout={handleLogout}
              onClose={() => setOpen(false)}
              profilePic={profilePic}
            />
          )}
          {panel === 'profile' && (
            <ProfilePanel
              key="profile"
              user={user}
              onClose={() => setPanel(null)}
              onUserUpdate={(updatedUser) => {
                onUserUpdate(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));
              }}
              profilePic={profilePic}
              onPicChange={handlePicChange}
            />
          )}
          {panel === 'settings' && (
            <SettingsPanel key="settings" onClose={() => setPanel(null)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
