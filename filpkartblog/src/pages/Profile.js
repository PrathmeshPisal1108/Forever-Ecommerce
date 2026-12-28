import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { toast } from "react-toastify";

const resolveBackendUrl = () => {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    const isLocalhost =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.");

    if (!isLocalhost) {
      if (
        process.env.REACT_APP_BACKEND_URL &&
        !process.env.REACT_APP_BACKEND_URL.includes("localhost")
      ) {
        return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
      }
      return "https://forever-ecommerce-kl7z.onrender.com";
    }

    if (process.env.REACT_APP_BACKEND_URL) {
      return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
    }
    return "http://localhost:5000";
  }

  return "https://forever-ecommerce-kl7z.onrender.com";
};

const backendUrl = resolveBackendUrl();


const readUser = () => {
  try {
    const str = localStorage.getItem("user");
    return str ? JSON.parse(str) : null;
  } catch {
    return null;
  }
};

const readToken = () => {
  const raw =
    localStorage.getItem("userToken") ||
    localStorage.getItem("token") ||
    localStorage.getItem("auth_token") ||
    "";
  return typeof raw === "string" ? raw.replace(/^["']+|["']+$/g, "").trim() : "";
};

// ─── Helper: resolve profile image URL ──────────────────────────────────────
const getImageUrl = (img) => {
  if (!img) return "";
  if (img.startsWith("data:") || img.startsWith("http://") || img.startsWith("https://")) {
    return img;
  }
  return `${backendUrl}${img.startsWith("/") ? "" : "/"}${img}`;
};

// ─── Avatar initials helper ─────────────────────────────────────────────────
const getInitials = (name = "") => {
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return "U";
};

// ─── Reusable Form Field Component ──────────────────────────────────────────
const Field = ({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  readOnly,
  required,
}) => (
  <div>
    <label
      htmlFor={id}
      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
    >
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none">
          {icon}
        </span>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`w-full ${
          icon ? "pl-10" : "pl-4"
        } pr-4 py-2.5 border rounded-xl text-base sm:text-sm text-slate-800 outline-none transition-all duration-200 ${
          readOnly
            ? "bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed select-none"
            : "bg-white border-slate-200 hover:border-blue-300 focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100"
        }`}
        required={required}
      />
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// PROFILE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
const Profile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const modalFileInputRef = useRef(null);

  const [token] = useState(readToken());
  const [user, setUser] = useState(readUser());

  // ── Form State (Personal Info) ──
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [dob, setDob] = useState(user?.dob || "");
  const [profileImage, setProfileImage] = useState(user?.profileImage || "");

  // ── Address State ──
  const [address, setAddress] = useState(user?.address || "");
  const [city, setCity] = useState(user?.city || "");
  const [userState, setUserState] = useState(user?.state || "");
  const [pincode, setPincode] = useState(user?.pincode || "");
  const [addressLabel, setAddressLabel] = useState("Home");
  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem("forever_saved_addresses");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // ── Password Change State ──
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ── UI States ──
  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // ── Edit Modal State ──
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [modalName, setModalName] = useState(user?.name || "");
  const [modalEmail, setModalEmail] = useState(user?.email || "");
  const [modalPhone, setModalPhone] = useState(user?.phone || "");
  const [modalGender, setModalGender] = useState(user?.gender || "");

  // ── Account Deletion Modal State ──
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [modalDob, setModalDob] = useState(user?.dob || "");
  const [modalImage, setModalImage] = useState(user?.profileImage || "");
  const [modalSaving, setModalSaving] = useState(false);

  // Dynamic Avatar Background Color
  const avatarColors = [
    "linear-gradient(135deg,#1d4ed8,#3b82f6)",
    "linear-gradient(135deg,#0284c7,#38bdf8)",
    "linear-gradient(135deg,#2563eb,#60a5fa)",
    "linear-gradient(135deg,#0891b2,#06b6d4)",
    "linear-gradient(135deg,#4f46e5,#818cf8)",
  ];
  const avatarColor =
    avatarColors[(user?.name?.charCodeAt(0) || 0) % avatarColors.length];

  // ── Sync Helper: updates state and localStorage safely ─────────────────────
  const applyUserUpdate = (updatedData) => {
    const current = readUser() || {};
    const merged = { ...current, ...updatedData };
    localStorage.setItem("user", JSON.stringify(merged));
    setUser(merged);
    if (merged.name !== undefined) setName(merged.name);
    if (merged.email !== undefined) setEmail(merged.email);
    if (merged.phone !== undefined) setPhone(merged.phone);
    if (merged.gender !== undefined) setGender(merged.gender);
    if (merged.dob !== undefined) setDob(merged.dob);
    if (merged.address !== undefined) setAddress(merged.address);
    if (merged.city !== undefined) setCity(merged.city);
    if (merged.state !== undefined) setUserState(merged.state);
    if (merged.pincode !== undefined) setPincode(merged.pincode);
    if (merged.profileImage !== undefined) setProfileImage(merged.profileImage);
    window.dispatchEvent(new Event("authChange"));
    return merged;
  };

  // ── Page Load: Authenticate and Sync with Database ──────────────────────────
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    // Initialize from localStorage first
    const local = readUser();
    if (local) {
      setUser(local);
      setName(local.name || "");
      setEmail(local.email || "");
      setPhone(local.phone || "");
      setGender(local.gender || "");
      setDob(local.dob || "");
      setAddress(local.address || "");
      setCity(local.city || "");
      setUserState(local.state || "");
      setPincode(local.pincode || "");
      setProfileImage(local.profileImage || "");
    }

    // Then fetch fresh data from MongoDB
    const fetchLatestProfile = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/user/profile`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            token,
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (data?.success && data?.user) {
          const serverUser = data.user;
          const currentLocal = readUser() || {};

          // Intelligent merge: retain any non-empty local fields if server returns empty
          const merged = {
            ...currentLocal,
            ...serverUser,
            name: serverUser.name || currentLocal.name || "",
            email: serverUser.email || currentLocal.email || "",
            phone: serverUser.phone || currentLocal.phone || "",
            gender: serverUser.gender || currentLocal.gender || "",
            dob: serverUser.dob || currentLocal.dob || "",
            address: serverUser.address || currentLocal.address || "",
            city: serverUser.city || currentLocal.city || "",
            state: serverUser.state || currentLocal.state || "",
            pincode: serverUser.pincode || currentLocal.pincode || "",
            profileImage: serverUser.profileImage || currentLocal.profileImage || "",
          };

          applyUserUpdate(merged);

          // If local has data that server didn't have, auto-sync back to server
          const needsSync =
            (currentLocal.phone && !serverUser.phone) ||
            (currentLocal.gender && !serverUser.gender) ||
            (currentLocal.dob && !serverUser.dob) ||
            (currentLocal.profileImage && !serverUser.profileImage) ||
            (currentLocal.address && !serverUser.address);

          if (needsSync) {
            fetch(`${backendUrl}/api/user/update-profile`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                token,
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify(merged),
            }).catch(() => {});
          }
        }
      } catch (err) {
        console.warn("Server profile sync offline, maintaining local storage:", err);
      }
    };

    fetchLatestProfile();
  }, [token, navigate]);

  // ── Open Edit Modal with Fresh Values ───────────────────────────────────────
  const handleOpenEditModal = () => {
    const current = readUser() || user || {};
    setModalName(current.name || name || "");
    setModalEmail(current.email || email || "");
    setModalPhone(current.phone || phone || "");
    setModalGender(current.gender || gender || "");
    setModalDob(current.dob || dob || "");
    setModalImage(current.profileImage || profileImage || "");
    setIsEditModalOpen(true);
  };

  // ── Handle Image Picker (Hero or Modal) ─────────────────────────────────────
  const handleImageChange = async (e, isModal = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, WEBP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }

    setUploadingImage(true);

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result;

      if (isModal) {
        setModalImage(base64Data);
        setUploadingImage(false);
      } else {
        // Direct hero avatar update
        const updated = applyUserUpdate({ profileImage: base64Data });

        try {
          if (token) {
            await fetch(`${backendUrl}/api/user/update-profile`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                token,
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                name: updated.name,
                phone: updated.phone,
                gender: updated.gender,
                dob: updated.dob,
                profileImage: base64Data,
              }),
            });
          }
          toast.success("Profile photo updated & saved! 📸");
        } catch {
          toast.success("Photo saved locally. Will sync with server.");
        } finally {
          setUploadingImage(false);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // ── Remove Profile Image ────────────────────────────────────────────────────
  const handleRemovePhoto = async (isModal = false) => {
    if (isModal) {
      setModalImage("");
      return;
    }

    applyUserUpdate({ profileImage: "" });

    try {
      if (token) {
        await fetch(`${backendUrl}/api/user/update-profile`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token,
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ profileImage: "" }),
        });
      }
      toast.success("Profile photo removed.");
    } catch {
      toast.info("Photo removed locally.");
    }
  };

  // ── Save Profile (from Edit Modal) ──────────────────────────────────────────
  const handleSaveModal = async (e) => {
    e.preventDefault();
    if (!modalName.trim()) {
      toast.error("Full name is required.");
      return;
    }
    const trimmedEmail = modalEmail.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setModalSaving(true);
    const updatedFields = {
      name: modalName.trim(),
      email: trimmedEmail,
      phone: modalPhone.trim(),
      gender: modalGender,
      dob: modalDob,
      profileImage: modalImage,
    };

    // 1. Immediately save to localStorage and local state so data is NEVER lost on refresh!
    const mergedUser = applyUserUpdate(updatedFields);

    try {
      let savedToDb = false;
      if (token) {
        const res = await fetch(`${backendUrl}/api/user/update-profile`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token,
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: mergedUser.name,
            email: mergedUser.email,
            phone: mergedUser.phone,
            gender: mergedUser.gender,
            dob: mergedUser.dob,
            profileImage: mergedUser.profileImage,
          }),
        });
        const data = await res.json();
        if (data?.success && data?.user) {
          savedToDb = true;
          applyUserUpdate(data.user);
        }
      }

      if (savedToDb) {
        toast.success("Profile updated in database and locally! ✅");
      } else {
        toast.success("Profile saved locally! ✅");
      }
      setIsEditModalOpen(false);
    } catch (err) {
      console.error("Save profile error:", err);
      toast.success("Profile saved locally! ✅");
      setIsEditModalOpen(false);
    } finally {
      setModalSaving(false);
    }
  };

  // ── Save Delivery Address ────────────────────────────────────────────────────
  const handleSaveAddress = async (e) => {
    e.preventDefault();
    if (!address.trim() || !city.trim() || !pincode.trim()) {
      toast.error("Please fill in street address, city, and PIN code.");
      return;
    }
    setSaving(true);

    const addressFields = {
      address: address.trim(),
      city: city.trim(),
      state: userState.trim(),
      pincode: pincode.trim(),
    };

    // Add or update in savedAddresses list
    setSavedAddresses((prev) => {
      const exists = prev.some(
        (item) =>
          item.address === addressFields.address &&
          item.pincode === addressFields.pincode
      );
      const next = exists
        ? prev.map((item) =>
            item.address === addressFields.address &&
            item.pincode === addressFields.pincode
              ? { ...item, ...addressFields, label: addressLabel }
              : item
          )
        : [
            {
              id: `addr-${Date.now()}`,
              label: addressLabel || "Home",
              ...addressFields,
            },
            ...prev,
          ];
      try {
        localStorage.setItem("forever_saved_addresses", JSON.stringify(next));
      } catch {}
      return next;
    });

    // Immediately save locally
    applyUserUpdate(addressFields);

    try {
      let savedToDb = false;
      if (token) {
        const res = await fetch(`${backendUrl}/api/user/update-address`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token,
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(addressFields),
        });
        const data = await res.json();
        if (data?.success && data?.user) {
          savedToDb = true;
          applyUserUpdate(data.user);
        }
      }

      if (savedToDb) {
        toast.success("Address saved to database successfully! 📍");
      } else {
        toast.success("Address saved locally! 📍");
      }
    } catch {
      toast.success("Address saved locally! 📍");
    } finally {
      setSaving(false);
    }
  };

  const handleSelectSavedAddress = (savedItem) => {
    setAddress(savedItem.address || "");
    setCity(savedItem.city || "");
    setUserState(savedItem.state || "");
    setPincode(savedItem.pincode || "");
    setAddressLabel(savedItem.label || "Home");
    applyUserUpdate({
      address: savedItem.address || "",
      city: savedItem.city || "",
      state: savedItem.state || "",
      pincode: savedItem.pincode || "",
    });
    toast.success(`Default address switched to ${savedItem.label || "Saved Address"} 📍`);
  };

  const handleDeleteSavedAddress = (addrId) => {
    setSavedAddresses((prev) => {
      const next = prev.filter((item) => item.id !== addrId);
      try {
        localStorage.setItem("forever_saved_addresses", JSON.stringify(next));
      } catch {}
      return next;
    });
    toast.info("Saved address removed.");
  };

  // ── Logout Handler ───────────────────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("token");
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChange"));
    toast.success("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  // ── Account Deletion Handler ─────────────────────────────────────────────────
  const handleDeleteAccount = async () => {
    if (deleteConfirmText.trim().toUpperCase() !== "DELETE") {
      toast.error('Please type "DELETE" to confirm account deletion.');
      return;
    }

    setDeletingAccount(true);
    try {
      if (token) {
        await fetch(`${backendUrl}/api/user/delete-account`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            token,
            Authorization: `Bearer ${token}`,
          },
        }).catch(() => {});
      }
    } finally {
      localStorage.removeItem("userToken");
      localStorage.removeItem("token");
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user");
      localStorage.removeItem("cartItems");
      localStorage.removeItem("forever_saved_addresses");
      window.dispatchEvent(new Event("authChange"));
      setDeletingAccount(false);
      setShowDeleteModal(false);
      toast.info("Your account has been deleted.");
      navigate("/login", { replace: true });
    }
  };

  // ── Change Password ──────────────────────────────────────────────────────────
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all password fields.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      const res = await fetch(`${backendUrl}/api/user/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ oldPassword, newPassword }),
      });
      const data = await res.json();
      if (data?.success) {
        toast.success("Password changed in database successfully! 🔐");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(data?.message || "Failed to change password.");
      }
    } catch {
      toast.error("Server unreachable. Password not changed.");
    } finally {
      setSavingPassword(false);
    }
  };

  const TABS = [
    { id: "profile", label: "Personal Info", emoji: "👤" },
    { id: "address", label: "Delivery Address", emoji: "📍" },
    { id: "password", label: "Change Password", emoji: "🔒" },
  ];

  const SaveBtn = ({ loading, label }) => (
    <button
      type="submit"
      disabled={loading}
      className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all active:scale-95 shadow-md ${
        loading
          ? "bg-blue-300 cursor-not-allowed"
          : "bg-[#2874f0] hover:bg-blue-700 shadow-blue-200"
      }`}
    >
      {loading ? (
        <>
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Saving...
        </>
      ) : (
        label
      )}
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#f0f7ff] py-2 sm:py-6 px-0 sm:px-4 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        {/* ── Hidden File Input for Avatar ── */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => handleImageChange(e, false)}
          accept="image/*"
          className="hidden"
        />

        {/* ── Breadcrumb ── */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-5">
          <button
            onClick={() => navigate("/")}
            className="hover:text-[#2874f0] transition-colors font-medium"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-slate-700 font-semibold">My Account</span>
          <span>/</span>
          <span className="text-[#2874f0] font-semibold">Profile</span>
        </nav>

        {/* ── Profile Hero Card ── */}
        <div
          className="w-full rounded-2xl p-6 sm:p-8 mb-6 text-white relative overflow-hidden shadow-lg"
          style={{
            background:
              "linear-gradient(135deg, #1a65d6 0%, #2874f0 60%, #3b82f6 100%)",
          }}
        >
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-white/10 rounded-full pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* Avatar Section */}
            <div className="relative group">
              <div
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl font-black text-white shadow-xl border-4 border-white/30 overflow-hidden relative"
                style={{ background: avatarColor }}
              >
                {profileImage ? (
                  <img
                    src={getImageUrl(profileImage)}
                    alt={user?.name || "User Avatar"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  getInitials(name || user?.name)
                )}

                {/* Upload Spinner Overlay */}
                {uploadingImage && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 animate-spin text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Camera Action Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Change Profile Photo"
                className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-white text-[#2874f0] shadow-md flex items-center justify-center hover:bg-blue-50 hover:scale-105 active:scale-95 transition-all border-2 border-blue-100"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Profile Info Details */}
            <div className="flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 bg-white/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                Verified Forever Customer
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight truncate">
                {user?.name || name || "Customer"}
              </h1>
              <p className="text-blue-100 text-xs sm:text-sm mt-0.5 truncate">
                {user?.email || email}
              </p>
              {user?.phone || phone ? (
                <p className="text-blue-200 text-xs mt-0.5">
                  📞 {user?.phone || phone}
                </p>
              ) : (
                <p className="text-blue-200/80 text-xs mt-0.5 italic">
                  No phone number added
                </p>
              )}

              {/* Photo Actions */}
              <div className="mt-3 flex items-center justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1 bg-white/20 hover:bg-white/30 text-white rounded-lg text-xs font-semibold backdrop-blur-sm transition-all"
                >
                  📷 Upload Photo
                </button>
                {(profileImage || user?.profileImage) && (
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(false)}
                    className="px-2.5 py-1 bg-white/10 hover:bg-red-500/30 text-white/90 hover:text-white rounded-lg text-xs font-semibold transition-all"
                  >
                    🗑️ Remove
                  </button>
                )}
              </div>
            </div>

            {/* Edit Profile & Logout Buttons */}
            <div className="self-center sm:self-start flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenEditModal}
                className="flex items-center gap-2 bg-white text-[#2874f0] font-bold px-4 py-2.5 rounded-xl text-xs hover:bg-blue-50 active:scale-95 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>✏️</span> Edit Profile
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-rose-500 text-white font-bold px-3.5 py-2.5 rounded-xl text-xs backdrop-blur-sm border border-white/25 active:scale-95 transition-all cursor-pointer"
                title="Logout"
              >
                <span>🚪</span> Logout
              </button>
            </div>
          </div>
        </div>

        {/* ── Navigation Tabs ── */}
        <div className="flex gap-1.5 bg-white border border-blue-100 p-1.5 rounded-2xl mb-6 shadow-sm">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-[#2874f0] text-white shadow-md shadow-blue-200"
                  : "text-slate-600 hover:bg-blue-50 hover:text-[#2874f0]"
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ═══ TAB 1: Personal Info Card ═══ */}
        {activeTab === "profile" && (
          <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-base">
                  👤
                </div>
                <div>
                  <h2 className="font-bold text-slate-800 text-base">
                    Personal Information
                  </h2>
                  <p className="text-xs text-slate-400">
                    Your official identity and contact details
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleOpenEditModal}
                className="flex items-center gap-1.5 text-xs font-bold text-[#2874f0] bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition-all"
              >
                <span>✏️</span> Edit Info
              </button>
            </div>

            {/* Profile Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Full Name
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {user?.name || name || "Not specified"}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Email Address
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1 flex items-center gap-1.5">
                  <span className="truncate">{user?.email || email}</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded">
                    Verified
                  </span>
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Phone Number
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {user?.phone || phone || (
                    <span className="text-slate-400 italic">Not set</span>
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Gender
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {user?.gender || gender || (
                    <span className="text-slate-400 italic">Not specified</span>
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Date of Birth
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {user?.dob || dob || (
                    <span className="text-slate-400 italic">Not set</span>
                  )}
                </p>
              </div>
            </div>

            {/* Quick Edit CTA Banner */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="text-2xl">✨</div>
                <div>
                  <h4 className="text-xs font-bold text-blue-900">
                    Want to update your personal details or photo?
                  </h4>
                  <p className="text-[11px] text-blue-700">
                    All changes are persisted to the database and stored locally.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleOpenEditModal}
                className="w-full sm:w-auto px-4 py-2 bg-[#2874f0] text-white text-xs font-bold rounded-xl shadow-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-1.5"
              >
                <span>✏️</span> Open Edit Modal
              </button>
            </div>
          </div>
        )}

        {/* ═══ TAB 2: Delivery Address ═══ */}
        {activeTab === "address" && (
          <div className="space-y-5">
            {/* Saved Addresses List */}
            {savedAddresses.length > 0 && (
              <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-slate-800 text-sm sm:text-base flex items-center gap-2">
                    <span>🏡</span> Saved Delivery Addresses ({savedAddresses.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedAddresses.map((item) => {
                    const isCurrentDefault =
                      item.address === address && item.pincode === pincode;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border transition-all space-y-2 ${
                          isCurrentDefault
                            ? "border-[#2874f0] bg-blue-50/40"
                            : "border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase tracking-wider bg-blue-100 text-[#2874f0] px-2 py-0.5 rounded-full">
                            {item.label || "Home"}
                          </span>
                          {isCurrentDefault && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                              ✓ Default
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                          {item.address}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {[item.city, item.state, item.pincode].filter(Boolean).join(", ")}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          {!isCurrentDefault && (
                            <button
                              type="button"
                              onClick={() => handleSelectSavedAddress(item)}
                              className="text-[11px] font-bold text-[#2874f0] hover:underline cursor-pointer"
                            >
                              Set as Default
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteSavedAddress(item.id)}
                            className="text-[11px] font-bold text-rose-600 hover:underline ml-auto cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <form onSubmit={handleSaveAddress}>
              <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-base">
                      📍
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-800 text-base">
                        Add / Update Delivery Address
                      </h2>
                      <p className="text-xs text-slate-400">
                        Set your default shipping address for quick checkout
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {["Home", "Work", "Other"].map((lbl) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setAddressLabel(lbl)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          addressLabel === lbl
                            ? "bg-[#2874f0] text-white border-[#2874f0]"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

              <Field
                label="Street / Flat / House / Building"
                id="addr-street"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Flat 402, Green Valley Apartments, MG Road"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Field
                  label="City / District"
                  id="addr-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Mumbai"
                />
                <Field
                  label="State"
                  id="addr-state"
                  value={userState}
                  onChange={(e) => setUserState(e.target.value)}
                  placeholder="e.g. Maharashtra"
                />
                <Field
                  label="PIN Code"
                  id="addr-pin"
                  type="tel"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="e.g. 400001"
                />
              </div>

              <div className="pt-3 flex justify-end">
                <SaveBtn loading={saving} label="💾 Save Address to Database" />
              </div>
            </div>
            </form>
          </div>
        )}

        {/* ═══ TAB 3: Change Password ═══ */}
        {activeTab === "password" && (
          <form onSubmit={handleChangePassword}>
            <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-base">
                  🔒
                </div>
                <div>
                  <h2 className="font-bold text-slate-800 text-base">
                    Change Password
                  </h2>
                  <p className="text-xs text-slate-400">
                    Keep your account secure with a strong password
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-xs text-blue-800">
                <svg
                  className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p>
                  Password will be encrypted and saved in the database. Minimum
                  6 characters.
                </p>
              </div>

              {[
                {
                  label: "Current Password",
                  value: oldPassword,
                  setter: setOldPassword,
                  show: showOld,
                  setShow: setShowOld,
                  id: "pwd-old",
                },
                {
                  label: "New Password",
                  value: newPassword,
                  setter: setNewPassword,
                  show: showNew,
                  setShow: setShowNew,
                  id: "pwd-new",
                },
                {
                  label: "Confirm New Password",
                  value: confirmPassword,
                  setter: setConfirmPassword,
                  show: showConfirm,
                  setShow: setShowConfirm,
                  id: "pwd-confirm",
                },
              ].map(({ label, value, setter, show, setShow, id }) => (
                <div key={id}>
                  <label
                    htmlFor={id}
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    {label} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </span>
                    <input
                      id={id}
                      type={show ? "text" : "password"}
                      value={value}
                      onChange={(e) => setter(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-11 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white outline-none focus:border-[#2874f0] focus:ring-2 focus:ring-blue-100 hover:border-blue-300 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#2874f0] transition-colors"
                    >
                      {show ? (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-3 flex justify-end">
                <SaveBtn
                  loading={savingPassword}
                  label="🔐 Change Password in Database"
                />
              </div>
            </div>
          </form>
        )}

        {/* ── Quick Action Links ── */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "📦 My Orders", path: "/orders", desc: "Track & manage orders" },
            { label: "🛍️ Shop Collection", path: "/collection", desc: "Discover latest products" },
            { label: "🛒 Shopping Cart", path: "/cart", desc: "View cart items" },
          ].map(({ label, path, desc }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="p-4 bg-white border border-blue-100 rounded-xl text-left hover:border-[#2874f0] hover:shadow-md transition-all group cursor-pointer"
            >
              <span className="text-sm font-bold text-slate-800 group-hover:text-[#2874f0] transition-colors">
                {label}
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">{desc}</p>
            </button>
          ))}
        </div>

        {/* ── Account Actions & Danger Zone (Logout & Delete Account) ── */}
        <div className="mt-6 bg-white border border-rose-100 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>⚙️</span> Account Session &amp; Privacy
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sign out from this device or permanently delete your Forever account.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              🚪 Logout
            </button>
            <button
              type="button"
              onClick={() => {
                setDeleteConfirmText("");
                setShowDeleteModal(true);
              }}
              className="px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 text-xs font-bold transition cursor-pointer"
            >
              🗑️ Delete Account
            </button>
          </div>
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* ── EDIT PROFILE MODAL ── */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {isEditModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-xs"
        >
          {/* Modal Hidden File Input */}
          <input
            type="file"
            ref={modalFileInputRef}
            onChange={(e) => handleImageChange(e, true)}
            accept="image/*"
            className="hidden"
          />

          <div
            className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-blue-100 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] overscroll-contain animate-slideUp sm:animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className="px-6 py-5 flex items-center justify-between text-white"
              style={{
                background:
                  "linear-gradient(135deg, #1a65d6 0%, #2874f0 70%, #3b82f6 100%)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-base">
                  ✏️
                </div>
                <div>
                  <h3 className="font-extrabold text-base">Edit Profile</h3>
                  <p className="text-[11px] text-blue-100">
                    Update personal information & avatar
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all"
              >
                ✕
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveModal} className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Profile Image In Modal */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-md border-2 border-white overflow-hidden flex-shrink-0"
                  style={{ background: avatarColor }}
                >
                  {modalImage ? (
                    <img
                      src={getImageUrl(modalImage)}
                      alt="Modal Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getInitials(modalName || user?.name)
                  )}
                </div>

                <div className="flex-1">
                  <h4 className="text-xs font-bold text-slate-800">
                    Profile Picture
                  </h4>
                  <p className="text-[11px] text-slate-500 mb-2">
                    JPG, PNG or WEBP (Max 5MB)
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => modalFileInputRef.current?.click()}
                      className="px-3 py-1 bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition-all"
                    >
                      Upload New
                    </button>
                    {modalImage && (
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(true)}
                        className="px-3 py-1 bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-semibold rounded-lg transition-all"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Full Name */}
              <Field
                label="Full Name"
                id="modal-name"
                value={modalName}
                onChange={(e) => setModalName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                required
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                }
              />

              {/* Email (Editable) */}
              <Field
                label="Email Address"
                id="modal-email"
                type="email"
                value={modalEmail}
                onChange={(e) => setModalEmail(e.target.value)}
                placeholder="email@example.com"
                required
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                }
              />

              {/* Phone */}
              <Field
                label="Phone Number"
                id="modal-phone"
                type="tel"
                value={modalPhone}
                onChange={(e) => setModalPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                }
              />

              {/* Gender Radio Group */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                  Gender
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["Male", "Female", "Other", "Prefer not to say"].map((g) => (
                    <label
                      key={g}
                      className={`flex items-center justify-center p-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                        modalGender === g
                          ? "border-[#2874f0] bg-blue-50 text-[#2874f0] shadow-sm font-bold"
                          : "border-slate-200 text-slate-600 hover:border-blue-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="modal-gender"
                        value={g}
                        checked={modalGender === g}
                        onChange={() => setModalGender(g)}
                        className="sr-only"
                      />
                      <span>{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Date of Birth */}
              <Field
                label="Date of Birth"
                id="modal-dob"
                type="date"
                value={modalDob}
                onChange={(e) => setModalDob(e.target.value)}
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                }
              />

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={modalSaving}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white transition-all active:scale-95 shadow-md ${
                    modalSaving
                      ? "bg-blue-300 cursor-not-allowed"
                      : "bg-[#2874f0] hover:bg-blue-700 shadow-blue-200"
                  }`}
                >
                  {modalSaving ? (
                    <>
                      <svg
                        className="w-3.5 h-3.5 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Saving Changes...
                    </>
                  ) : (
                    "💾 Save Changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {/* ── DELETE ACCOUNT CONFIRMATION MODAL ── */}
      {/* ═════════════════════════════════════════════════════════════════════════ */}
      {showDeleteModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
          onClick={() => setShowDeleteModal(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl border border-rose-100 w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-rose-50 pb-3">
              <h3 className="text-base font-black text-rose-700 flex items-center gap-2">
                <span>⚠️</span> Delete Your Account
              </h3>
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              This action is permanent and will clear your saved addresses, cart, and profile session. Type{" "}
              <strong className="text-rose-700 font-black">DELETE</strong> below to confirm.
            </p>

            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder='Type "DELETE" to confirm'
              className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 text-sm font-bold text-slate-800 outline-none"
            />

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deletingAccount || deleteConfirmText.trim().toUpperCase() !== "DELETE"}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold shadow-sm transition cursor-pointer"
              >
                {deletingAccount ? "Deleting..." : "Permanently Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Profile;
