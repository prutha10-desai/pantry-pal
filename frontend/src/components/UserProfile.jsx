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
import { Button, Input, Select, Popover, Notice, Sticker } from './ui';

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

// ─── Shared styles ───────────────────────────────────────────────────────────
const MENU_ITEM =
  'flex min-h-[44px] w-full items-center gap-3 px-4 text-sm font-semibold text-ink transition-colors hover:bg-butter';

// Radio-card group used by Theme and Notification mode
function RadioCards({ label, options, value, onChange }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-2">
      {options.map(({ value: v, label: l, icon: Icon }) => {
        const selected = value === v;
        return (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(v)}
            className={`flex min-h-[64px] flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-ink text-xs font-semibold transition-[transform,box-shadow,background-color] duration-150 ${
              selected ? 'bg-ink text-cream shadow-hard-saffron' : 'bg-white text-ink hover:bg-cream'
            }`}
          >
            <Icon strokeWidth={1.75} className={`h-5 w-5 ${selected ? 'text-saffron' : ''}`} />
            {l}
          </button>
        );
      })}
    </div>
  );
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Sticker icon={Icon} tone="bg-butter" size="xs" />
      <p className="mono-label">{children}</p>
    </div>
  );
}

// ─── Initials Avatar ─────────────────────────────────────────────────────────
function InitialsAvatar({ name, className }) {
  const initials = getInitials(name);
  return (
    <div
      className={`flex select-none items-center justify-center bg-saffron font-display font-black text-ink ${className}`}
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
      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-ink shadow-sticker">
        {profilePic ? (
          <img src={profilePic} alt="Profile" className="h-full w-full object-cover" />
        ) : (
          <InitialsAvatar name={user?.username} className="h-full w-full text-xl" />
        )}
      </div>

      {/* Edit button */}
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Change profile photo"
        aria-expanded={menuOpen}
        className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-paper transition-colors hover:bg-butter"
      >
        <Camera strokeWidth={1.75} className="h-4 w-4" />
      </button>

      {/* Action sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-[20px] border-2 border-ink bg-paper py-1.5 shadow-hard"
          >
            <button type="button" onClick={() => fileRef.current?.click()} className={MENU_ITEM}>
              <Upload strokeWidth={1.75} className="h-4 w-4" />
              Upload Photo
            </button>
            <button type="button" onClick={handleUseInitials} className={MENU_ITEM}>
              <User strokeWidth={1.75} className="h-4 w-4" />
              Use Initials
            </button>
            {profilePic && (
              <button type="button" onClick={handleUseInitials} className={`${MENU_ITEM} text-tomato`}>
                <Trash2 strokeWidth={1.75} className="h-4 w-4" />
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
    <Popover title="My Profile" onClose={onClose} className="w-full sm:w-[340px]">
      {/* Avatar row */}
      <div className="flex items-center gap-4 px-5 pb-4 pt-5">
        <AvatarWithActions user={user} profilePic={profilePic} onPicChange={onPicChange} />
        <div className="min-w-0">
          <p className="truncate font-semibold leading-tight">{form.username}</p>
          <p className="truncate text-xs text-muted">{form.email}</p>
        </div>
      </div>

      {/* Fields */}
      <div className="space-y-3 border-t-2 border-ink px-5 py-4">
        {[
          { key: 'username', label: 'Name', icon: User, placeholder: 'Your name' },
          { key: 'email', label: 'Email account', icon: Mail, placeholder: 'your@email.com' },
          { key: 'phone', label: 'Mobile number', icon: Phone, placeholder: 'Add number' },
          { key: 'location', label: 'Location', icon: MapPin, placeholder: 'Your city' },
        ].map(({ key, label, icon: Icon, placeholder }) => (
          <Input
            key={key}
            label={label}
            labelClassName="text-ink !mb-1 text-xs"
            type={key === 'email' ? 'email' : 'text'}
            value={form[key]}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
            placeholder={placeholder}
            leading={<Icon strokeWidth={1.75} className="h-4 w-4" />}
            inputClassName="min-h-[44px] text-sm"
          />
        ))}
      </div>

      {/* Error / Success */}
      <AnimatePresence>
        {(error || success) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-5 pb-3"
          >
            <Notice tone={error ? 'error' : 'success'} icon={error ? AlertCircle : Check} className="text-xs">
              {error || 'Profile saved successfully!'}
            </Notice>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Save Button */}
      <div className="px-5 pb-5">
        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? 'Saving…' : 'Save Changes'}
        </Button>
      </div>
    </Popover>
  );
}

// ─── Settings Panel ───────────────────────────────────────────────────────────
export function SettingsPanel({ onClose }) {
  const [theme, setTheme] = useState('Light');
  const [language, setLanguage] = useState('English');

  const themes = [
    { value: 'Light', label: 'Light', icon: Sun },
    { value: 'Dark', label: 'Dark', icon: Moon },
    { value: 'System', label: 'System', icon: Monitor },
  ];
  const langs = ['English', 'Spanish', 'French', 'German', 'Hindi'];

  return (
    <Popover title="Settings" onClose={onClose}>
      <div className="space-y-5 p-5">
        {/* Theme */}
        <div>
          <SectionTitle icon={Sun}>Theme</SectionTitle>
          <RadioCards label="Theme" options={themes} value={theme} onChange={setTheme} />
        </div>

        <div className="h-0.5 bg-ink/15" />

        {/* Language */}
        <div>
          <SectionTitle icon={Globe}>Language</SectionTitle>
          <Select
            label="Language"
            hideLabel
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            selectClassName="min-h-[44px] text-sm"
          >
            {langs.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </Select>
        </div>
      </div>
    </Popover>
  );
}

// ─── Notification Panel (standalone) ─────────────────────────────────────────
export function NotificationPanel({ onClose }) {
  const [mode, setMode] = useState('allow');
  return (
    <Popover title="Notifications" onClose={onClose}>
      <div className="p-5">
        <SectionTitle icon={Bell}>Notification Mode</SectionTitle>
        <RadioCards
          label="Notification mode"
          options={[
            { value: 'allow', label: 'Allow', icon: BellRing },
            { value: 'mute', label: 'Mute', icon: BellOff },
          ]}
          value={mode}
          onChange={setMode}
        />
      </div>
    </Popover>
  );
}

// ─── Notification Sub-menu ────────────────────────────────────────────────────
function NotificationMenu({ onClose }) {
  const [mode, setMode] = useState('allow');
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -6 }}
      transition={{ duration: 0.15 }}
      className="absolute right-full top-0 mr-2 w-40 overflow-hidden rounded-[20px] border-2 border-ink bg-paper py-1.5 shadow-hard"
    >
      {[
        { value: 'allow', label: 'Allow', icon: BellRing },
        { value: 'mute', label: 'Mute', icon: BellOff },
      ].map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => { setMode(value); onClose(); }}
          aria-pressed={mode === value}
          className={`${MENU_ITEM} ${mode === value ? 'bg-pistachio' : ''}`}
        >
          <Icon strokeWidth={1.75} className="h-4 w-4" />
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
    <Popover className="w-full overflow-visible py-2 sm:w-64" aria-label="Profile menu">
      {/* User info row */}
      <div className="flex items-center gap-3 px-4 pb-3 pt-2">
        {profilePic ? (
          <img src={profilePic} alt={user?.username} className="h-11 w-11 rounded-full border-2 border-ink object-cover" />
        ) : (
          <InitialsAvatar name={user?.username} className="h-11 w-11 rounded-full border-2 border-ink text-sm" />
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{user?.username}</p>
          <p className="max-w-[160px] truncate text-xs text-muted">{user?.email}</p>
        </div>
      </div>

      <div className="mx-3 mb-1 h-0.5 bg-ink/15" />

      {/* Menu items */}
      {[
        { icon: User, label: 'My Profile', onClick: onProfile },
        { icon: Settings, label: 'Settings', onClick: onSettings },
      ].map(({ icon: Icon, label, onClick }) => (
        <button key={label} type="button" onClick={onClick} className={MENU_ITEM}>
          <Icon strokeWidth={1.75} className="h-4 w-4" />
          <span className="flex-1 text-left">{label}</span>
          <ChevronRight strokeWidth={1.75} className="h-4 w-4 opacity-50" />
        </button>
      ))}

      {/* Notification with sub-menu */}
      <div className="relative">
        <button
          type="button"
          onMouseEnter={() => setNotifOpen(true)}
          onMouseLeave={() => setNotifOpen(false)}
          className={MENU_ITEM}
        >
          <Bell strokeWidth={1.75} className="h-4 w-4" />
          <span className="flex-1 text-left">Notification</span>
          <ChevronRight strokeWidth={1.75} className="h-4 w-4 opacity-50" />
        </button>
        <AnimatePresence>
          {notifOpen && (
            <div
              onMouseEnter={() => setNotifOpen(true)}
              onMouseLeave={() => setNotifOpen(false)}
              className="absolute right-0 top-0"
            >
              <NotificationMenu onClose={() => setNotifOpen(false)} />
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="mx-3 my-1 h-0.5 bg-ink/15" />

      {/* Logout */}
      <button type="button" onClick={onLogout} className={`${MENU_ITEM} text-tomato hover:bg-blush`}>
        <LogOut strokeWidth={1.75} className="h-4 w-4" />
        <span>Log Out</span>
      </button>
    </Popover>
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
    <div ref={containerRef} className="flex items-center sm:relative sm:ml-1 sm:border-l-2 sm:border-ink/15 sm:pl-4">
      {/* Trigger — avatar + name */}
      <button
        type="button"
        onClick={() => { setOpen((v) => !v); setPanel(null); }}
        className="flex min-h-[44px] items-center gap-3 rounded-full text-left"
        aria-label="Open profile menu"
        aria-expanded={open || !!panel}
      >
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-ink">
          {profilePic ? (
            <img src={profilePic} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <InitialsAvatar name={user?.username} className="h-full w-full text-sm" />
          )}
        </div>
        <div className="hidden md:block">
          <p className="max-w-[120px] truncate text-sm font-bold">
            {user?.username || 'Chef'}
          </p>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Free Plan</p>
        </div>
      </button>

      {/* Floating panels — full width on phones, anchored below the trigger from 640px */}
      <div className="fixed inset-x-4 top-[84px] z-50 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+10px)]">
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
