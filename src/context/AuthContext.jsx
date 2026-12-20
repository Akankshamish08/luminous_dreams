import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  sendResetPassword,
  updateUserProfileData,
  ADMIN_EMAILS
} from '../firebase/authService';
import toast from 'react-hot-toast';
import { useGlobalLoader } from './LoadingContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('luminous_dreams_current_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const { startLoading, stopLoading } = useGlobalLoader();

  const isAdmin = Boolean(
    user && (
      user.role === 'admin' || 
      ADMIN_EMAILS.includes(user.email?.toLowerCase())
    )
  );

  const login = async (email, password) => {
    setLoading(true);
    startLoading('Signing in...');
    try {
      const loggedUser = await loginUser(email, password);
      setUser(loggedUser);
      toast.success(`Welcome back, ${loggedUser.displayName || 'valued member'}!`);
      return loggedUser;
    } catch (err) {
      toast.error(err.message || 'Login failed. Please check your credentials.');
      throw err;
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const register = async (email, password, displayName, phone) => {
    setLoading(true);
    startLoading('Creating your account...');
    try {
      const newUser = await registerUser(email, password, displayName, phone);
      setUser(newUser);
      toast.success(`Welcome to Luminous Dreams, ${displayName}!`);
      return newUser;
    } catch (err) {
      toast.error(err.message || 'Registration failed.');
      throw err;
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const logout = async () => {
    startLoading('Signing out...');
    try {
      await logoutUser();
      setUser(null);
      toast.success('Successfully logged out.');
    } catch (err) {
      toast.error('Logout error.');
    } finally {
      stopLoading();
    }
  };

  const resetPassword = async (email) => {
    startLoading('Sending reset link...');
    try {
      await sendResetPassword(email);
      toast.success('Password reset instructions sent to your email.');
    } catch (err) {
      toast.error(err.message || 'Unable to send password reset email.');
      throw err;
    } finally {
      stopLoading();
    }
  };

  const updateProfile = async (updatedFields) => {
    if (!user) return;
    startLoading('Updating profile...');
    try {
      const updated = await updateUserProfileData(user.uid, updatedFields);
      setUser(prev => ({ ...prev, ...updated }));
      toast.success('Profile updated successfully.');
      return updated;
    } catch (err) {
      toast.error('Failed to update profile.');
      throw err;
    } finally {
      stopLoading();
    }
  };

  const addAddress = async (newAddress) => {
    if (!user) return;
    const addressObj = {
      id: `addr_${Date.now()}`,
      ...newAddress,
      isDefault: user.addresses?.length === 0 ? true : Boolean(newAddress.isDefault)
    };

    let updatedAddresses = [...(user.addresses || [])];
    if (addressObj.isDefault) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(addressObj);

    return updateProfile({ addresses: updatedAddresses });
  };

  const deleteAddress = async (addressId) => {
    if (!user) return;
    const updated = (user.addresses || []).filter(a => a.id !== addressId);
    return updateProfile({ addresses: updated });
  };

  // Demo Switcher for fast testing between Admin and Customer roles
  const switchRole = (newRole) => {
    if (!user) return;
    const updated = { ...user, role: newRole };
    setUser(updated);
    localStorage.setItem('luminous_dreams_current_user', JSON.stringify(updated));
    toast.success(`Switched role to ${newRole.toUpperCase()}`);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAdmin,
      loading,
      login,
      register,
      logout,
      resetPassword,
      updateProfile,
      addAddress,
      deleteAddress,
      switchRole
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

