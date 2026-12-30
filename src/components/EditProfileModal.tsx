import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { PortfolioProfile, ThemePalette } from '../data/kineticData';

interface EditProfileModalProps {
  profile: PortfolioProfile;
  theme: ThemePalette;
  onSave: (next: PortfolioProfile) => void;
  onClose: () => void;
}

export function EditProfileModal({
  profile,
  theme,
  onSave,
  onClose,
}: EditProfileModalProps) {
  const [form, setForm] = useState<PortfolioProfile>(profile);
  const [rolesText, setRolesText] = useState(profile.roles.join(', '));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedRoles = rolesText
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);
    onSave({
      ...form,
      name: form.name.trim() || profile.name,
      roles: parsedRoles.length > 0 ? parsedRoles : profile.roles,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-7 space-y-4 shadow-2xl"
        style={{ backgroundColor: theme.surfaceSolid, borderColor: theme.borderStrong }}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold" style={{ color: theme.text }}>
            Edit Profile & Social Links
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg"
            style={{ color: theme.muted }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              Full Name
            </span>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              Location
            </span>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-medium" style={{ color: theme.muted }}>
            Animated Roles (comma separated)
          </span>
          <input
            value={rolesText}
            onChange={(e) => setRolesText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
            style={{ borderColor: theme.border, color: theme.text }}
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium" style={{ color: theme.muted }}>
            Hero Summary
          </span>
          <textarea
            rows={2}
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent resize-none"
            style={{ borderColor: theme.border, color: theme.text }}
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              Degree
            </span>
            <input
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              College
            </span>
            <input
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              CGPA / Class Year
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={form.cgpa}
                onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                placeholder="8.7 / 10"
                className="w-full px-2.5 py-2 rounded-lg border text-sm bg-transparent"
                style={{ borderColor: theme.border, color: theme.text }}
              />
              <input
                value={form.graduationYear}
                onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                placeholder="2026"
                className="w-full px-2.5 py-2 rounded-lg border text-sm bg-transparent tabular-nums"
                style={{ borderColor: theme.border, color: theme.text }}
              />
            </div>
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-medium" style={{ color: theme.muted }}>
            Introduction Statement
          </span>
          <input
            value={form.introLead}
            onChange={(e) => setForm({ ...form, introLead: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
            style={{ borderColor: theme.border, color: theme.text }}
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium" style={{ color: theme.muted }}>
            About Bio
          </span>
          <textarea
            rows={3}
            value={form.introBody}
            onChange={(e) => setForm({ ...form, introBody: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent resize-none"
            style={{ borderColor: theme.border, color: theme.text }}
          />
        </label>

        <div
          className="pt-3 border-t grid grid-cols-1 sm:grid-cols-3 gap-3.5"
          style={{ borderColor: theme.border }}
        >
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              Gmail Address
            </span>
            <input
              type="email"
              value={form.gmail}
              onChange={(e) => setForm({ ...form, gmail: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              LinkedIn URL
            </span>
            <input
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium" style={{ color: theme.muted }}>
              GitHub URL
            </span>
            <input
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border text-sm bg-transparent"
              style={{ borderColor: theme.border, color: theme.text }}
            />
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium"
            style={{ color: theme.muted }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg text-xs font-semibold"
            style={{ backgroundColor: theme.accent, color: theme.accentContrast }}
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
